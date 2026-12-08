// Application scopes are paraphrased from Firecomms' public application pages.
export const applications = [
 {slug:'industrial',zh:'工业自动化',en:'Industrial automation',source:'industrial-automation',models:['FT50MHNR','FB2M5KRR'],scenes:[
  ['sensors-actuators','传感器、执行器与阀门','Sensors, actuators and valves','设备层现场总线需要将传感器状态和执行命令跨干扰源传输。','Device-layer fieldbuses carry sensor status and actuator commands across electrically noisy equipment.','核对现场总线速率、发送与接收极性、光纤类型及最远节点。','Check fieldbus rate, transmitter and receiver polarity, fiber type and furthest node.'],
  ['power-stage-control','功率级控制链路','Power-stage control links','变频器与功率半导体控制级之间可用光链路分隔高压与低压控制部分。','Optical links can separate high-voltage power stages from low-voltage control electronics.','核对控制脉冲时序、器件响应、隔离设计及板级测试。','Check pulse timing, device response, isolation design and board-level tests.'],
  ['industrial-ethernet','工业以太网控制网络','Industrial Ethernet control networks','控制层使用工业以太网连接控制器与设备，光链路可减少电磁干扰与地环路影响。','Industrial Ethernet connects controllers and equipment; optical links can reduce EMI and ground-loop effects.','确认协议、实际吞吐量、接口及收发器两端配对。','Confirm protocol, throughput, interface and transceiver pairing.'],
  ['factory-backbone','工厂网络骨干','Factory network backbone','企业与产线之间的数据汇聚可按带宽和距离选择 POF 或大芯径玻璃光纤。','Data aggregation between production and enterprise networks may use POF or large-core glass fiber depending on bandwidth and reach.','核对链路预算、光纤介质和交换设备接口。','Check the link budget, fiber medium and switch interfaces.']]},
 {slug:'medical',zh:'医疗影像',en:'Medical imaging',source:'medical-imaging',models:['FB2M5LVR','FT50MHNR'],scenes:[
  ['imaging-control','MRI、CT 与 X 光控制信号','MRI, CT and X-ray control signals','高电压与电磁噪声环境中的控制信号可通过光链路传输。','Optical links can carry control signals around high voltages and electromagnetic noise.','MRI 应核对器件磁性、设备认证和实际布局。','For MRI, verify device magnetism, equipment certification and actual placement.'],
  ['rf-coil-data','射频线圈数据汇聚','RF coil data aggregation','线圈附近的信号数字化后，可由高速光链路汇聚到控制室。','Digitized signals near RF coils can be aggregated over optical links to the control room.','核对总数据率、收发器材料和端到端延迟。','Check aggregate data rate, transceiver materials and end-to-end latency.'],
  ['patient-monitoring','患者监测与影像机器人','Patient monitoring and imaging robots','监测设备和移动影像部件需要兼顾电气隔离与运动布线。','Monitoring devices and moving imaging equipment need electrical isolation and motion-tolerant wiring.','核对弯折寿命、布线路径和系统安全要求。','Check bend life, cable routing and system safety requirements.']]},
 {slug:'renewable',zh:'新能源',en:'Renewable energy',source:'renewable-energy',models:['FT50MHNR','FB2M5KRR'],scenes:[
  ['solar-inverters','光伏逆变器功率控制','Solar inverter power control','功率变换级与控制板之间的光链路有助于隔离电位差和开关噪声。','Optical links between power conversion and control electronics help separate potentials and switching noise.','核对门极控制时序、线缆长度和整机隔离设计。','Check gate-control timing, cable length and system isolation design.'],
  ['wind-turbines','风机传感与变流器','Wind turbine sensing and converters','风机的传感器和功率变换模块可使用光链路连接控制系统。','Sensors and power conversion modules in wind turbines can use optical links to reach controls.','核对温度、振动、光纤保护与链路预算。','Check temperature, vibration, fiber protection and link budget.'],
  ['farm-network','场站设备通信','Generation-site equipment networks','风光场站设备可按协议和距离选择工业网络的光链路。','Wind and solar sites can select optical links according to industrial protocol and distance.','核对网络拓扑、接口和户外布线条件。','Check topology, interfaces and outdoor cable conditions.']]},
 {slug:'smartgrid',zh:'智能电网',en:'Smart grid automation',source:'smart-grid-automation-',models:['FT50MHNR','FB2M5LVR'],scenes:[
  ['substation-monitoring','变电站监测与保护','Substation monitoring and protection','原厂将变电站测量、保护和控制列为光纤通信场景。','Firecomms identifies substation sensing, protection and control as optical communication uses.','核对协议、隔离边界、距离及系统级测试。','Check protocol, isolation boundaries, reach and system tests.'],
  ['distribution-control','配电控制链路','Distribution control links','配电设备的控制与状态信息可借助光链路跨电磁噪声环境。','Optical links can carry control and status information through noisy distribution equipment.','核对速率、接口及对端器件。','Check rate, interface and far-end device.'],
  ['grid-sensing','电网传感数据采集','Grid sensing and data acquisition','分布式测量点与控制设备之间需处理地电位差与干扰。','Distributed measurement points and controls must account for ground potential and interference.','核对传感器输出、采样需求和链路条件。','Check sensor output, sampling needs and link conditions.']]},
 {slug:'home',zh:'家庭网络',en:'Home networks',source:'home-networking-solutions',models:['FB2M5KRR'],scenes:[
  ['home-backbone','家庭光纤骨干','Home optical backbone','家庭网络可用光纤连接房间间的交换设备。','Optical fiber can connect switching equipment between rooms.','核对以太网接口、配线长度与供电。','Check Ethernet interfaces, cable length and power.'],
  ['media-conversion','铜缆到 POF 转换','Copper-to-POF conversion','媒体转换器可连接传统 RJ-45 网络与 POF 线缆。','Media converters can bridge conventional RJ-45 networks and POF cabling.','核对转换器速率、连接器与两端设备。','Check converter rate, connectors and equipment at both ends.'],
  ['room-installation','室内布线与端接','In-room cabling and termination','OptoLock 裸纤端接适用于需要简化现场安装的 POF 网络。','OptoLock bare-fiber termination can simplify on-site POF installation.','核对弯曲半径、端接方式与链路损耗。','Check bend radius, termination and link loss.']]},
 {slug:'robotic',zh:'机器人与协作机器人',en:'Robotic and cobotic systems',source:'robotic-and-cobotic-solutions',models:['FB2M5KRR','FT50MHNR'],scenes:[
  ['joint-sensors','关节传感器与控制','Joint sensing and control','运动关节内的传感器与控制器之间需要可靠且灵活的布线。','Moving joints need reliable, flexible connections between sensors and controls.','核对反复弯折、扭转与连接器固定。','Check repeated bending, torsion and connector retention.'],
  ['cobot-safety','协作机器人安全信号','Cobots and safety signals','协作机器人近人作业，通信链路应按整机安全设计验证。','Cobots operate near people, so communication links require system-level safety validation.','核对安全协议、故障检测和端到端延迟。','Check safety protocol, fault detection and end-to-end latency.'],
  ['robot-vision','机器人视觉与数据链路','Robot vision and data links','视觉或多传感数据链路需要按吞吐量与运动线缆条件选型。','Vision and multi-sensor links require selection by throughput and moving-cable conditions.','核对带宽、光纤介质和寿命试验。','Check bandwidth, fiber medium and lifetime tests.']]},
 {slug:'trains',zh:'电力及柴油机车',en:'Electric and diesel trains',source:'electric-and-diesel-trains-',models:['FT50MHNR','FB2M5LVR'],scenes:[
  ['traction-control','牵引与变流控制','Traction and converter control','牵引电机与功率电子设备周边的控制链路需考虑强干扰。','Control links near traction motors and power electronics must account for strong interference.','核对车辆标准、温度、振动与系统隔离。','Check railway standards, temperature, vibration and system isolation.'],
  ['onboard-networks','车载设备网络','Onboard equipment networks','车载控制与监测设备可按协议和距离考虑光纤连接。','Onboard control and monitoring equipment can consider fiber according to protocol and reach.','核对车厢连接、接口和布线维护。','Check inter-car connections, interfaces and cabling maintenance.'],
  ['condition-monitoring','车辆状态监测','Rolling-stock condition monitoring','状态传感器与诊断设备的通信需要匹配实际车辆环境。','Condition sensors and diagnostic devices need links matched to the real vehicle environment.','核对采样率、供电及器件适用条件。','Check sampling rate, power and device operating conditions.']]},
 {slug:'power',zh:'电力系统管理',en:'Power system management',source:'power-system-management',models:['FB2M5KRR','FT50MHNR'],scenes:[
  ['ev-charging','充电站控制板隔离','EV charging control-board isolation','原厂介绍用 POF 分隔充电驱动板与主控数字电路。','Firecomms describes POF separation between charging driver boards and main digital controls.','核对开关噪声、板级接口及隔离边界。','Check switching noise, board interfaces and isolation boundary.'],
  ['ups-battery','UPS 与电池管理计量','UPS and battery-management metering','原厂列出 UPS、电池管理与充电站的功率计量通信。','Firecomms lists power metering links for UPS, battery management and EV stations.','核对 CAN、RS-232/485 等协议及转换设备。','Check CAN, RS-232/485 and conversion equipment.'],
  ['power-ethernet','电力设施 Ethernet 与 EtherCAT','Ethernet and EtherCAT in power facilities','原厂列出电力设施监测、运维和设备控制的光纤网络。','Firecomms lists optical networking for equipment monitoring, maintenance and controls.','核对速率、拓扑、网络设备及现场距离。','Check rate, topology, network equipment and site distances.']]}
];
export function renderApplications({write,page,escape,base}) {
 const urls=[];
 for(const english of [false,true]) {
  const prefix=english?'/en/applications/':'/applications/';
  const alternate=english?'/applications/':'/en/applications/';
  const label=(z,e)=>english?e:z;
  const link=(u,t)=>'<a href="'+u+'">'+escape(t)+'</a>';
  const cards=applications.map(a=>'<li>'+link(prefix+a.slug+'/',label(a.zh,a.en))+' · '+a.scenes.map(s=>link(prefix+a.slug+'/'+s[0]+'/',label(s[1],s[2]))).join('、')+'</li>').join('');
  write(prefix.slice(1)+'index.html',page(label('应用场景','Applications'),label('按行业查看 Firecomms 光链路的具体应用及选型条件。','Explore Firecomms optical-link applications and selection conditions by industry.'),prefix,'<div class="wrap detail"><article class="paper"><h1>'+label('应用场景','Applications')+'</h1><p>'+label('选择行业，再查看具体链路与待核对条件。','Choose an industry, then review specific links and conditions to verify.')+'</p><ul>'+cards+'</ul></article></div>','',english,alternate));urls.push(prefix);
  for(const a of applications) {
   const url=prefix+a.slug+'/';const source='https://www.firecomms.com/'+a.source+'/';
   const sceneList=a.scenes.map(s=>'<li>'+link(url+s[0]+'/',label(s[1],s[2]))+' — '+escape(label(s[3],s[4]))+'</li>').join('');
   const common='<p>'+label('Firecomms 是产品品牌，上海芯聚电子（SIMACITY）可协助核对链路条件、原厂规格书、样品和询价。','Firecomms is the product brand. Shanghai SIMACITY Electronics can help verify link conditions, manufacturer datasheets, samples and quotes.')+'</p><p>'+link(source,label('Firecomms 原厂应用资料','Firecomms manufacturer application page'))+'</p>';
   write(url.slice(1)+'index.html',page(label(a.zh,a.en)+' | '+label('应用场景','Applications'),label('查看具体应用链路与选型条件。','Review application links and selection conditions.'),url,'<div class="wrap detail"><article class="paper"><p>'+link(prefix,label('应用场景','Applications'))+'</p><h1>'+escape(label(a.zh,a.en))+'</h1><h2>'+label('细分应用','Specific applications')+'</h2><ul>'+sceneList+'</ul>'+common+'</article></div>','',english,alternate+a.slug+'/'));urls.push(url);
   for(const s of a.scenes) {
    const leaf=url+s[0]+'/';const title=label(s[1],s[2]);const issue=label(s[3],s[4]);const check=label(s[5],s[6]);
    const models=a.models.map(m=>link((english?'/en':'')+'/models/'+m.toLowerCase()+'/',m)).join(' · ');
    const contact=(english?'/en/contact.html':'/contact.html')+'?model='+encodeURIComponent(a.models.join(' / '))+'&topic='+encodeURIComponent(title);
    const body='<div class="wrap detail"><article class="paper"><p>'+link(url,label(a.zh,a.en))+'</p><h1>'+escape(title)+'</h1><h2>'+label('应用与链路','Application and link')+'</h2><p>'+escape(issue)+'</p><h2>'+label('选型时核对','Selection checks')+'</h2><p>'+escape(check)+'</p><h2>'+label('相关型号','Related part numbers')+'</h2><p>'+models+'</p><p>'+label('型号仅供比较；请按完整料号、规格书和目标设备验证。','Part numbers are for comparison; verify full ordering codes, datasheets and target equipment.')+'</p><h2>'+label('资料来源','Source')+'</h2><p>'+link(source,label('Firecomms 原厂应用资料','Firecomms manufacturer application page'))+'</p><h2>'+label('芯聚服务与联系','SIMACITY support and contact')+'</h2><p>'+label('请提供速率、光纤类型、链路长度、对端器件及样品需求。','Share rate, fiber type, link length, far-end device and sample needs.')+'</p><p>'+link(contact.replaceAll('&','&amp;'),label('咨询此应用的选型','Ask SIMACITY about this application'))+'</p></article></div>';
    write(leaf.slice(1)+'index.html',page(title+' | '+label(a.zh,a.en),issue,leaf,body,'',english,alternate+a.slug+'/'+s[0]+'/'));urls.push(leaf);
   }
  }
 }
 return urls;
}
