#!/usr/bin/python3
"""Install on the Nginx host with sudo python3 wecom-tls.py install."""
import fcntl
import getpass
import http.client
import json
import os
from pathlib import Path
import re
import socket
import ssl
import subprocess
import sys
import time

HOST = 'firecomms-cn.com'
ROOT = Path('/var/lib/firecomms-wecom')
LIVE = Path('/etc/letsencrypt/live') / HOST / 'cert.pem'
UNIT = 'firecomms-renew.service'
SCRIPT = ROOT / 'notify.py'


def save(path, data):
    temp = path.with_suffix('.tmp')
    temp.write_text(data)
    temp.chmod(0o600)
    temp.replace(path)


def send(url, message):
    prefix = 'https://qyapi.weixin.qq.com'
    if not re.fullmatch(re.escape(prefix) + r'/cgi-bin/webhook/send\?key=[a-zA-Z0-9_-]+', url):
        raise SystemExit('请检查企业微信群机器人的 Webhook 格式')
    conn = http.client.HTTPSConnection('qyapi.weixin.qq.com', timeout=8)
    try:
        body = json.dumps({'msgtype': 'text', 'text': {'content': message}},
                          ensure_ascii=False).encode()
        conn.request('POST', url[len(prefix):], body, {'Content-Type': 'application/json'})
        response = conn.getresponse()
        return response.status == 200 and json.loads(response.read()).get('errcode') == 0
    except Exception:
        return False
    finally:
        conn.close()


def check():
    if os.environ.get('SERVICE_RESULT') != 'success':
        return 'Certbot 自动续签任务失败'
    try:
        expected = ssl.PEM_cert_to_DER_cert(LIVE.read_text())
        with socket.create_connection(('127.0.0.1', 443), timeout=5) as sock:
            with ssl.create_default_context().wrap_socket(sock, server_hostname=HOST) as tls:
                if tls.getpeercert(True) != expected:
                    return 'Nginx 加载的证书与 Certbot 不一致'
    except Exception:
        return '本机 HTTPS 证书验证失败'
    return ''


def update(state, reason):
    if reason is None or state['error'] == reason:
        return
    if reason:
        msg = '【证书告警】' + reason + '，请检查 firecomms-renew.service 日志。'
    else:
        msg = '【证书恢复】Certbot 任务正常，Nginx 证书验证通过。'
    state['queue'].append(HOST + ' ' + time.strftime('%F %T %Z') + '\n' + msg)
    state['error'] = reason


def notify(reason):
    path = ROOT / 'state.json'
    with (ROOT / 'lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        state = json.loads(path.read_text()) if path.exists() else {'error': '', 'queue': []}
        update(state, reason)
        save(path, json.dumps(state))
        for _ in range(min(3, len(state['queue']))):
            if not send((ROOT / 'url').read_text(), state['queue'][0]):
                raise SystemExit('企业微信发送失败，已保留待重试消息')
            state['queue'].pop(0)
            save(path, json.dumps(state))


def install():
    def ctl(*args):
        subprocess.run(['systemctl', *args], check=True)
    ctl('is-active', 'firecomms-renew.timer')
    if not LIVE.is_file() or not sys.stdin.isatty():
        raise SystemExit('请在网站服务器交互终端执行')
    url = getpass.getpass('粘贴企业微信机器人 Webhook 后回车（隐藏输入）：').strip()
    if not send(url, '【测试】' + HOST + ' 证书告警通道测试，请核对接收群。'):
        raise SystemExit('测试未通过，请检查机器人地址及服务器网络')
    ROOT.mkdir(mode=0o700, exist_ok=True)
    ROOT.chmod(0o700)
    save(ROOT / 'url', url)
    save(SCRIPT, Path(__file__).read_text())
    units = Path('/etc/systemd/system')
    drop = units / (UNIT + '.d')
    drop.mkdir(exist_ok=True, mode=0o755)
    files = {
        drop / 'wecom.conf': f'[Service]\nExecStopPost=-/usr/bin/python3 {SCRIPT} result\n',
        units / 'firecomms-wecom.service': f'[Service]\nType=oneshot\nExecStart=/usr/bin/python3 {SCRIPT} retry\n',
        units / 'firecomms-wecom.timer': '[Timer]\nOnBootSec=2min\nOnUnitActiveSec=10min\n[Install]\nWantedBy=timers.target\n'
    }
    for path, content in files.items():
        save(path, content)
        path.chmod(0o644)
    ctl('daemon-reload')
    ctl('enable', '--now', 'firecomms-wecom.timer')
    ctl('is-active', 'firecomms-wecom.timer')
    ctl('start', UNIT)
    if not (ROOT / 'state.json').exists():
        raise SystemExit('请检查服务日志，未检测到通知状态')
    state = json.loads((ROOT / 'state.json').read_text())
    if state['error'] or state['queue']:
        raise SystemExit('已安装，请检查证书或消息投递状态')
    print('企业微信测试成功，续签任务和本机证书检查通过')


if __name__ == '__main__':
    os.umask(0o077)
    mode = sys.argv[1]
    if mode == 'install':
        install()
    elif mode in ('result', 'retry'):
        notify(check() if mode == 'result' else None)
