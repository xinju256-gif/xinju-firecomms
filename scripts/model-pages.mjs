import { readFileSync } from 'node:fs';
import catalog from '../assets/js/main.js';
import manufacturers from '../assets/js/firecomms-manufacturer-catalog.js';

const records = new Map(manufacturers.map(record => [record.id, record]));
const notes = JSON.parse(readFileSync(new URL('../content/firecomms-model-notes.json', import.meta.url), 'utf8'));
const collections = new Set(['FD-XXX-XXX', 'SMI-PASSIVES']);
const legacyFamilies = {
  'FT-01MH':'FT01MxNR', 'FT-05MHI':'FT05MxNR', 'FT-10MHI':'FT10MxNR', 'FT-50MHI':'FT50MxxR',
  FR01MH:'FR01DxDR', FR05MH:'FR05DxDR', FR10MH:'FR10DxxR', FR50MH:'FR50MxxR'
};
const modelNames = new Map(catalog.modelIds.map(id => [id.toUpperCase(), id]));
const categoryLabels = {
  optolock:['OptoLock®', 'OptoLock®'],
  lc:['LC', 'LC'],
  redlink:['RedLink®', 'RedLink®'],
  pof:['SMI、转换器和交换机', 'SMI, converters and switches'],
  accessory:['光缆、连接器和配件', 'Cables, connectors and accessories'],
  kit:['评估板', 'Evaluation boards'],
  obsolete:['原厂停产型号', 'Discontinued products']
};
const directories = Object.keys(categoryLabels);
const orientations = { Horizontal:'水平', Vertical:'垂直', Tilted:'倾斜', '30° Tilted':'30° 倾斜' };
const polarities = { 'Non-Inverting':'非反相', 'Inverting':'反相', 'Inverting Rx':'接收端反相', 'Non-inverting Rx':'接收端非反相' };

export function renderModelPages({ write, page, escape, base, articles, enArticles, brandRelationship }) {
  const allUrls = [];
  for (const english of [false, true]) {
    const say = (zh, en) => english ? en : zh;
    const locale = english ? '/en' : '';
    const directory = locale + '/models/';
    const opposite = english ? '/models/' : '/en/models/';
    const title = say('Firecomms 型号目录', 'Firecomms Model Directory');
    const summary = say('按产品类别浏览 Firecomms 完整料号和原厂资料。', 'Browse Firecomms part numbers and manufacturer documents by product category.');
    const labels = new Map();
    for (const id of catalog.modelIds) {
      const record = records.get(id);
      const product = catalog.findProduct(id);
      const note = notes[id] || {};
      const ordering = product.ordering?.find(option => option.sku === id);
      const sameProduct = id === product.id;
      const verifiedLocal = /^FR50D(?:xxR|[HVW][NI]R)$/.test(id);
      const verifiedFamily = !record && /x/.test(id) && Boolean(catalog.datasheetPath(product, id));
      const supported = Boolean(record || verifiedLocal || verifiedFamily);
      const category = collections.has(id) ? say('产品系列', 'Product family')
        : /^FB1M2[KL]PR$/.test(id) ? say('百兆光收发器', 'Fast Ethernet Fiber Optic Transceiver')
        : catalog.modelCategory(product, !english);
      const heading = 'Firecomms ' + id + ' ' + category;
      const archived = record?.status === 'Obsolete';
      const pdf = record?.pdf || (record && !record.pdf ? '' : catalog.datasheetPath(product, id));
      const rawOrientation = note.orientation || record?.datasheetFacts?.orientation || ordering?.orientationEn;
      const rawPolarity = note.polarity || record?.datasheetFacts?.polarity || (ordering ? ordering.inverting ? 'Inverting' : 'Non-Inverting' : '');
      const orientation = english ? rawOrientation : ordering?.orientation || orientations[rawOrientation] || rawOrientation;
      const polarity = rawPolarity === 'Transceiver' ? '' : english ? rawPolarity : polarities[rawPolarity] || rawPolarity;
      const confirmedRate = note.rate || record?.datasheetFacts?.rate || ((verifiedLocal || verifiedFamily) && product.rateText);
      const rate = confirmedRate || record?.rate || '';
      const supportedSpecs = note.reach || (verifiedLocal || verifiedFamily ? product.distance : '');
      const reach = english ? note.reachEn || supportedSpecs : supportedSpecs;
      const electrical = note.voltage || (verifiedLocal ? product.supply : '');
      const optical = note.optical || (record && !archived ? product.interface : '');
      const differences = [orientation && say('封装方向为' + orientation, orientation + ' package'),
        polarity && say('逻辑为' + polarity, polarity + ' logic'),
        rate && say('标注速率为 ' + rate, 'listed rate ' + rate)].filter(Boolean);
      const evaluationTarget = id.startsWith('EVAL-') && modelNames.get(id.slice(5));
      const collectionDescription = id === 'FD-XXX-XXX'
        ? say('Firecomms 成品光纤组件的系列检索名。实际订购时要确认接头组合、长度和完整料号。','Catalog family for Firecomms fiber cable assemblies. Confirm connector configuration, length and the full ordering code.')
        : id === 'SMI-PASSIVES' ? say('Firecomms 的 SMI 无源配件系列，适用于匹配 SMI 端接的塑料光纤链路。','The Firecomms family of passive accessories for POF links with SMI termination.') : '';
      const kitDescription = evaluationTarget
        ? say('用于评估 ' + evaluationTarget + ' 的 Firecomms 评估板。请查看评估板指南并核对板上接口及配套器件。',
          'Firecomms evaluation board for ' + evaluationTarget + '. Check the board guide for the board interface and required parts.')
        : '';
      const generic = supported && differences.length
        ? (english ? category + ' with ' + differences.join(', ') + '.'
          : '此型号为' + category + '，' + differences.join('，') + '。')
        : supported ? say('此页面对应原厂公开目录中列出的 ' + id + '。', 'This page corresponds to ' + id + ' in the manufacturer’s public catalog.')
          : say('这是本站历史检索中使用的料号。请向上海芯聚电子（SIMACITY）核对完整订购号、产品类别和对应资料。', 'This identifier appears in the site’s historical search. Ask SIMACITY to verify its full ordering code, product category, and documentation.');
      const verifiedDescription = english ? product.descEn : product.desc;
      const description = (english ? note.introEn : note.intro) || collectionDescription || kitDescription ||
        (verifiedLocal || verifiedFamily || (record && !archived && sameProduct && verifiedDescription && !verifiedDescription.includes(say('原厂目录', 'Firecomms catalog')))
          ? verifiedDescription : generic);
      const url = catalog.modelPageHref(!english, id);
      const alternate = catalog.modelPageHref(english, id);
      const specs = [
        [say('原厂目录状态', 'Manufacturer lifecycle'), record?.status ? (english ? record.status : product.statusText) : ''],
        [confirmedRate ? say('速率或信号类型（规格书）', 'Data rate or signal type (datasheet)')
          : say('速率或信号类型（原厂目录）', 'Data rate or signal type (catalog)'), rate],
        [say('光口或介质', 'Optical interface or medium'), optical],
        [say('封装方向', 'Package orientation'), orientation],
        [say('逻辑极性', 'Signal polarity'), polarity],
        [say('接收诊断', 'Receive diagnostics'), note.diagnostic],
        [say('参考距离及条件', 'Reference reach and conditions'), reach],
        [say('供电电压', 'Supply voltage'), electrical],
        [say('原厂目录描述', 'Catalog description'), record?.desc]
      ].filter(([, value]) => value);
      const details = specs.length ? '<dl>' + specs.map(([name, value]) =>
        '<div><dt>' + escape(name) + '</dt><dd>' + escape(value) + '</dd></div>').join('') + '</dl>'
        : '<p>' + say('请按完整料号索取资料并核对实际使用条件。','Request documentation for the full part number and verify the intended operating conditions.') + '</p>';
      const notesOnConditions = reach || rate
        ? '<p>' + say('速率和距离须结合所用光纤、对端器件和原厂测试条件核对。', 'Confirm the rate and reach against the fiber, far-end device and manufacturer test conditions.') + '</p>'
        : '';
      const sameDocument = record?.pdf && manufacturers.filter(other => other.id !== id && other.pdf === record.pdf);
      const relatedIds = (note.compare || (legacyFamilies[id] ? [legacyFamilies[id]] : null) ||
        (evaluationTarget ? [evaluationTarget] : null) || (sameDocument && sameDocument.map(other => other.id)) || [])
        .filter(part => modelNames.has(part.toUpperCase()) && part !== id).slice(0, 3);
      const grid = relatedIds.map(part => {
        const other = records.get(part);
        const otherNote = notes[part];
        const clues = [otherNote?.optical, otherNote?.diagnostic, otherNote?.polarity || other?.datasheetFacts?.polarity, otherNote?.orientation || other?.datasheetFacts?.orientation]
          .filter(value => value && value !== 'Transceiver')
          .map(value => english ? value : (polarities[value] || orientations[value] || value));
        return '<li><a href="' + catalog.modelPageHref(!english, part) + '">' + escape(part) + '</a>' +
          (clues.length ? ' · ' + escape(clues.join(' · ')) : '') + '</li>';
      }).join('');
      const re = new RegExp('(?<![A-Z0-9-])' + id + '(?![A-Z0-9-])', 'i');
      const relatedArticles = (english ? enArticles : articles).filter(article => re.test(article.title)).slice(0, 3);
      const articleLinks = relatedArticles.length ? '<ul>' + relatedArticles.map(article =>
        '<li><a href="' + article.url + '">' + escape(article.title) + '</a></li>').join('') + '</ul>' : '';
      const compare = (grid ? '<ul>' + grid + '</ul>' : '') + '<p>' +
        (archived ? say('替代选型要逐项核对光口、引脚和逻辑电平，以及实际光纤和链路长度。', 'For a replacement, verify the optical port, pinout, logic levels, fiber and link length.')
          : say('对照相近型号时核对接口、封装、信号极性和链路条件。', 'Compare the interface, package, signal polarity and link conditions when choosing between related parts.')) + '</p>' + articleLinks;
      const sources = [
        pdf && '<a href="' + escape(pdf) + '">' + (legacyFamilies[id]
          ? say('原厂系列参考规格书（PDF）', 'Manufacturer family datasheet (PDF)')
          : record?.guide ? say('原厂评估板指南（PDF）', 'Manufacturer evaluation board guide (PDF)')
            : say('原厂规格书（PDF）', 'Manufacturer datasheet (PDF)')) + '</a>',
        record?.source && '<a href="' + escape(record.source) + '">' + say('Firecomms 原厂目录', 'Firecomms manufacturer catalog') + '</a>'
      ].filter(Boolean);
      const sourceHtml = '<div class="model-sources">' + sources.join('') + '</div>' +
        (!pdf ? '<p>' + say('匹配该条目的规格书可向上海芯聚电子（SIMACITY）核对。','Ask SIMACITY for documentation matching this catalog entry.') + '</p>' : '') +
        (verifiedLocal ? '<p>' + say('此文件为原厂预发布版 Rev P1。','The document is the manufacturer’s preliminary Rev P1.') + '</p>' : '');
      const contact = escape(catalog.contactHref(!english, [id], say('选型、规格书与询价', 'Selection, datasheet and quote')));
      const section = (name, body) => '<section><h2>' + name + '</h2>' + body + '</section>';
      const service = '<p>' + brandRelationship(english) + '</p><p>' + say('咨询时请附上完整料号、对端型号、光纤类型和链路长度。','Include the full part number, far-end device, fiber type and link length.') +
        '</p><div class="model-sources"><a class="button" href="' + contact + '">' + say('咨询 ' + escape(id), 'Ask SIMACITY about ' + escape(id)) +
        '</a><a href="tel:+862162271972">+86 21 6227 1972</a><a href="mailto:firecomms@simacity.com.cn">firecomms@simacity.com.cn</a></div>';
      const structured = !supported || collections.has(id) || verifiedFamily ? '' : '<script type="application/ld+json">' + JSON.stringify({
        '@context':'https://schema.org', '@type':'Product', name:heading, mpn:id,
        brand:{'@type':'Brand',name:'Firecomms'}, description, url:base+url,
        additionalProperty:specs.map(([name,value])=>({'@type':'PropertyValue',name,value}))
      }).replace(/</g,'\\u003c') + '</script>';
      const body = '<div class="wrap detail model-page"><a class="back" href="' + directory + '">' + say('返回型号目录','Back to the model directory') + '</a>' +
        '<article class="paper"><h1>' + escape(heading) + '</h1>' +
        section(say('产品说明','Product overview'), '<p>' + escape(description) + '</p>') +
        section(say('关键参数','Key specifications'), details + notesOnConditions) +
        section(say('选型差异','Selection and differences'), compare) +
        section(say('资料来源','Sources'), sourceHtml) +
        section(say('芯聚服务与联系','SIMACITY support and contact'), service) + '</article></div>';
      const meta = supported ? '' : '<meta name="robots" content="noindex,follow">';
      write(url.slice(1) + 'index.html', page(heading, description, url, body, meta + structured + '<link rel="stylesheet" href="/model-pages.css">', english, alternate));
      if (supported) {
        allUrls.push(url);
        const group = product.series;
        if (!labels.has(group)) labels.set(group, []);
        labels.get(group).push({id, url, category});
      }
    }
    const sections = directories.map(group => {
      const entries = labels.get(group) || [];
      if (!entries.length) return '';
      const label = categoryLabels[group][english ? 1 : 0];
      return '<section><h2>' + escape(label) + '</h2><ul>' + entries.sort((a,b)=>a.id.localeCompare(b.id)).map(entry =>
        '<li><a href="' + entry.url + '">' + escape(entry.id) + '</a> <span>' + escape(entry.category) + '</span></li>').join('') + '</ul></section>';
    }).join('');
    const content = '<section class="article-hero"><div class="wrap"><h1>' + title + '</h1><p>' + summary + '</p></div></section>' +
      '<div class="wrap model-directory"><a href="' + locale + '/product-index.html">' + say('按速率、接口或料号筛选','Filter by rate, interface or part number') + '</a>' + sections + '</div>';
    write(directory.slice(1) + 'index.html', page(title, summary, directory, content, '<link rel="stylesheet" href="/model-pages.css">', english, opposite));
    allUrls.push(directory);
  }
  return allUrls;
}
