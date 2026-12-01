/* =============================================================
   Firecomms China — main.js v4.0
   Includes: Product Data (23 models), Mobile Nav, Dropdown,
   Lang Switch, Tab Switch, Product Search, Product Detail,
   Contact Form, Floating Contact, Back-to-Top, Footer Year
   ============================================================= */
(function () {
  'use strict';

  /* =============================================================
     1. PRODUCT DATA — All 23 models
     ============================================================= */
  const PRODUCT_DATA = [
    // ---- OptoLock® Series (4 models) ----
    {
      id: 'FB1M2KPR',
      series: 'optolock',
      seriesName: 'OptoLock® 光纤收发器',
      seriesNameEn: 'OptoLock® Fiber Optic Transceivers',
      rate: 0,
      rateText: "",
      distance: "",
      wavelength: "",
      interface: "",
      fiber: "",
      temp: "",
      status: "demand",
      statusText: "请核对料号",
      statusTextEn: "Verify part number",
      desc: "请向上海芯聚核对 FB1M2KPR 的完整订购料号，并索取对应原厂规格书以确认接口、速率和链路条件。",
      descEn: "Confirm the full ordering number for FB1M2KPR with SIMACITY and request the corresponding manufacturer datasheet for interface, rate and link conditions.",
      features: [],
      featuresEn: [],
      applications: [],
      applicationsEn: [],
    },
    {
      id: "FB01GKAR",
      series: "optolock",
      seriesName: "OptoLock® 光纤收发器",
      seriesNameEn: "OptoLock® Fiber Optic Transceivers",
      rate: 1000,
      rateText: "1 Gbps / 100 Mbps",
      distance: "40 m (1 Gbps) / 100 m (100 Mbps)",
      wavelength: "650 nm",
      interface: "Snap-lock",
      temp: "-20~60°C",
      fiber: "2.2 mm jacketed SI POF",
      status: "demand",
      statusText: "请询价",
      statusTextEn: "Ask for availability",
      datasheet: "assets/pdf/fb01gkar.pdf",
      desc: "FB01GKAR 是 Firecomms 的 OptoLock® 光纤收发器，与 KDPOF KD1053 PHY IC 配合用于 POF 点对点以太网。原厂表 2 分别列出 1 Gbps 和 100 Mbps 下的参考距离，实际距离取决于安装条件。",
      descEn: "The Firecomms FB01GKAR OptoLock® transceiver works with the KDPOF KD1053 PHY IC for point-to-point Ethernet over POF. Table 2 lists separate reference distances for 1 Gbps and 100 Mbps. Actual reach depends on installation conditions.",
      features: ["免插头 OptoLock® 连接", "配合 KD1053 使用"],
      featuresEn: ["Plugless OptoLock® termination", "Works with the KD1053 PHY IC"],
    },
    {
      id: 'FB2M5KVR',
      series: 'optolock',
      seriesName: 'OptoLock® 光纤收发器',
      seriesNameEn: 'OptoLock® Fiber Optic Transceivers',
      rate: 250,
      rateText: '250 Mbps',
      wavelength: '650 nm',
      distance: '50 m',
      interface: 'Snap-lock',
      temp: '-40~85°C',
      fiber: '1mm POF',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/fb2m5kvr.pdf',
      desc: 'FB2M5KVR 是一款高性能 OptoLock® 250 Mbps 光纤收发器，采用 Snap-lock 接口简化安装流程，支持工业以太网协议。Versatile Rate 型号兼容多种数据速率，适用于高速工业网络升级。',
      descEn: 'The FB2M5KVR is a high-performance OptoLock® 250 Mbps fiber optic transceiver with Snap-lock interface for simplified installation, supporting industrial Ethernet protocols. Versatile Rate model compatible with multiple data rates for high-speed industrial network upgrades.',
      features: [
        '250 Mbps 全双工高速传输',
        'Snap-lock 即插即用，兼容 Versatile Rate',
        '650nm 可见红光，安装即检即测',
        '传输距离最远 50m',
        '工作温度 -40~85°C',
        '符合工业 EMC 标准',
        '支持 Ethernet/IP、PROFINET 等协议'
      ],
      featuresEn: [
        '250 Mbps full-duplex high-speed transmission',
        'Snap-lock plug-and-play, Versatile Rate compatible',
        '650nm visible red light for instant installation check',
        'Up to 50m transmission distance',
        'Operating temperature -40~85°C',
        'Compliant with industrial EMC standards',
        'Supports Ethernet/IP, PROFINET protocols'
      ],
      applications: ['高速工业以太网', '自动化生产线控制', '机器视觉数据传输', '工厂能源管理系统'],
      applicationsEn: ['High-speed industrial Ethernet', 'Automated production line control', 'Machine vision data transfer', 'Factory energy management systems']
    },
    {
      id: 'FB2M5KPR',
      series: 'optolock',
      seriesName: 'OptoLock® 光纤收发器',
      seriesNameEn: 'OptoLock® Fiber Optic Transceivers',
      rate: 0,
      rateText: "",
      distance: "",
      wavelength: "",
      interface: "",
      fiber: "",
      temp: "",
      status: "demand",
      statusText: "请核对料号",
      statusTextEn: "Verify part number",
      desc: "请向上海芯聚核对 FB2M5KPR 的完整订购料号，并索取对应原厂规格书以确认接口、速率和链路条件。",
      descEn: "Confirm the full ordering number for FB2M5KPR with SIMACITY and request the corresponding manufacturer datasheet for interface, rate and link conditions.",
      features: [],
      featuresEn: [],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'FB00AKAR',
      series: 'optolock',
      seriesName: 'OptoLock® 光纤收发器',
      seriesNameEn: 'OptoLock® Fiber Optic Transceivers',
      wavelength: '650 nm',
      interface: 'Snap-lock',
      status: 'demand',
      statusText: '◐ 按需求',
      statusTextEn: '◐ On Demand',
      datasheet: 'assets/pdf/fb00akar.pdf',
      rate: 125,
      rateText: "DC–125 MBd",
      distance: "",
      fiber: "1 mm POF / 2.2 mm jacket",
      temp: "",
      desc: "FB00AKAR 是 OptoLock® 模拟光收发器，原厂表 2 的信号速率为 DC 至 125 MBd。发射端使用 650 nm RCLED，接收端是独立的低电容光电二极管。",
      descEn: "FB00AKAR is an analog OptoLock® transceiver. Table 2 lists DC to 125 MBd. It combines a 650 nm RCLED transmitter with a separate low-capacitance photodiode receiver.",
      features: ["模拟可见光检测", "光电二极管接收信号带宽 DC 至 125 MHz"],
      featuresEn: ["Analog visible-light sensing", "Photodiode receiver bandwidth from DC to 125 MHz"],
      applications: ["可见红光传感", "光遮断和远程传感"],
      applicationsEn: ["Visible red-light sensing", "Interrupter and remote sensing"],
    },

    // ---- LC Fiber Transceivers (3 models) ----
    {
      id: 'FB1M2LPR',
      series: 'lc',
      seriesName: 'LC 光纤收发器',
      seriesNameEn: 'LC Fiber Optic Transceivers',
      rate: 0,
      rateText: "",
      distance: "",
      wavelength: "",
      interface: "",
      fiber: "",
      temp: "",
      status: "demand",
      statusText: "请核对料号",
      statusTextEn: "Verify part number",
      desc: "请向上海芯聚核对 FB1M2LPR 的完整订购料号，并索取对应原厂规格书以确认接口、速率和链路条件。",
      descEn: "Confirm the full ordering number for FB1M2LPR with SIMACITY and request the corresponding manufacturer datasheet for interface, rate and link conditions.",
      features: [],
      featuresEn: [],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'FB2M5LVR',
      series: 'lc',
      seriesName: 'LC 光纤收发器',
      seriesNameEn: 'LC Fiber Optic Transceivers',
      rate: 250,
      rateText: '250 Mbps',
      wavelength: '650 nm',
      distance: '50 m',
      interface: 'LC Duplex',
      temp: '-40~85°C',
      fiber: '1mm POF',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/fb2m5lvr.pdf',
      desc: 'FB2M5LVR 是 LC 系列 250 Mbps Versatile Rate 型号，兼容多种速率配置，适用于需要灵活速率的工业应用。标准 LC 接口便于与现有 LC 光纤布线系统集成。',
      descEn: 'The FB2M5LVR is the LC series 250 Mbps Versatile Rate model, compatible with multiple rate configurations for industrial applications requiring flexible data rates. Standard LC interface facilitates integration with existing LC fiber cabling systems.',
      features: [
        '250 Mbps Versatile Rate 配置',
        '标准 LC Duplex 接口',
        '650nm 红光辅助诊断',
        '50m POF 传输',
        '-40~85°C 宽温',
        '支持速率自适应',
        '兼容 Ethernet/IP、PROFINET'
      ],
      featuresEn: [
        '250 Mbps Versatile Rate configuration',
        'Standard LC Duplex interface',
        '650nm red light for diagnostic assistance',
        '50m POF transmission',
        '-40~85°C wide temperature',
        'Auto-rate adaptation support',
        'Compatible with Ethernet/IP, PROFINET'
      ],
      applications: ['工业以太网交换机互联', '高速工业控制器通讯', '工厂自动化网络', '智能制造产线'],
      applicationsEn: ['Industrial Ethernet switch interconnection', 'High-speed industrial controller communication', 'Factory automation networks', 'Smart manufacturing production lines']
    },
    {
      id: 'FB2M5LPR',
      series: 'lc',
      seriesName: 'LC 光纤收发器',
      seriesNameEn: 'LC Fiber Optic Transceivers',
      rate: 0,
      rateText: "",
      distance: "",
      wavelength: "",
      interface: "",
      fiber: "",
      temp: "",
      status: "demand",
      statusText: "请核对料号",
      statusTextEn: "Verify part number",
      desc: "请向上海芯聚核对 FB2M5LPR 的完整订购料号，并索取对应原厂规格书以确认接口、速率和链路条件。",
      descEn: "Confirm the full ordering number for FB2M5LPR with SIMACITY and request the corresponding manufacturer datasheet for interface, rate and link conditions.",
      features: [],
      featuresEn: [],
      applications: [],
      applicationsEn: [],
    },

    // ---- RedLink® Series (7 models) ----
    {
      id: "FB2M5PVR",
      series: "redlink",
      seriesName: "RedLink® 光纤器件",
      seriesNameEn: "RedLink® Fiber Optic Components",
      rate: 250,
      rateText: "10/100/250 Mbps",
      distance: "50 m (250 Mbps) / 80 m (100 Mbps)",
      wavelength: "650 nm",
      interface: "Duplex RedLink / LVDS, LVPECL, CML",
      temp: "-40~85°C",
      fiber: "0.5 NA SI POF",
      status: "demand",
      statusText: "请询价",
      statusTextEn: "Ask for availability",
      datasheet: "assets/pdf/fb2m5pvr.pdf",
      desc: "FB2M5PVR 是 Firecomms 双工 RedLink® POF 光收发器，接收端提供 Signal Detect。原厂按速率给出不同链路距离。",
      descEn: "The Firecomms FB2M5PVR is a duplex RedLink® POF transceiver with a receiver Signal Detect output. The manufacturer lists different link distances by rate.",
      features: ["双工 RedLink® 光口", "接收端 Signal Detect", "支持 LVDS、LVPECL 和 CML"],
      featuresEn: ["Duplex RedLink® optical port", "Receiver Signal Detect", "LVDS, LVPECL and CML interfaces"],
    },
    {
      id: 'FT-01MH',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/ft-01mh.pdf',
      datasheetModels: ['FT01MxNR', 'FT01MHNR', 'FT01MVNR', 'FT01MWNR'],
      series: "redlink",
      seriesName: "RedLink® 光纤器件",
      seriesNameEn: "RedLink® Fiber Optic Components",
      rate: 1,
      rateText: "DC–1 MBd",
      distance: "50 m (typical) / 30 m (worst case)",
      interface: "TTL / RedLink",
      fiber: "1 mm SI POF",
      temp: "-40~85°C",
      wavelength: "650 nm",
      supply: "",
      desc: "FT01MxNR 是 Firecomms RedLink® 650 nm 光发射器系列。",
      descEn: "FT01MxNR is a Firecomms RedLink® 650 nm fiber optic transmitter family.",
      features: ["非反相发射器", "水平、垂直或 30° 倾斜封装"],
      featuresEn: ["Non-inverting transmitter", "Horizontal, vertical or 30° tilted packages"],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'FR01MH',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/fr01mh.pdf',
      datasheetModels: ['FR01DxDR', 'FR01DHDR', 'FR01DVDR', 'FR01DWDR'],
      datasheetNote: { zh: '此规格书适用于 FR01DxDR / FR01MH 同系列接收器（详见联系工程师）', en: 'Datasheet covers FR01DxDR / FR01MH series receivers (contact engineer for details)' },
      series: "redlink",
      seriesName: "RedLink® 光纤器件",
      seriesNameEn: "RedLink® Fiber Optic Components",
      rate: 1,
      rateText: "DC–1 MBd",
      distance: "50 m (typical) / 30 m (worst case)",
      interface: "TTL / RedLink",
      fiber: "1 mm SI POF",
      temp: "-40~85°C",
      wavelength: "",
      supply: "5 V",
      desc: "FR01DxDR 系列是反相 RedLink® 接收器，可选水平、垂直和倾斜封装。",
      descEn: "The FR01DxDR family is an inverting RedLink® receiver available in horizontal, vertical and tilted packages.",
      features: ["5 V TTL/CMOS 兼容", "速率取决于串联电阻和负载电容"],
      featuresEn: ["5 V TTL/CMOS compatible", "Rate depends on series resistance and load capacitance"],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'FR05MH',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/fr05mh.pdf',
      datasheetModels: [],
      datasheetNote: { zh: '此规格书适用于 FR05DxDR / FR05MH 同系列接收器（详见联系工程师）', en: 'Datasheet covers FR05DxDR / FR05MH series receivers (contact engineer for details)' },
      series: "redlink",
      seriesName: "RedLink® 光纤器件",
      seriesNameEn: "RedLink® Fiber Optic Components",
      rate: 5,
      rateText: "DC–5 MBd",
      distance: "50 m (typical) / 30 m (worst case)",
      interface: "RedLink",
      fiber: "1 mm SI POF",
      temp: "-40~85°C",
      wavelength: "",
      supply: "",
      desc: "参考 FR05DxDR 系列接收器。具体订购型号见原厂表 1。",
      descEn: "See the FR05DxDR receiver family. Refer to Table 1 for orderable part numbers.",
      features: ["步进型 POF 链路规格见原厂表 2"],
      featuresEn: ["See Table 2 for step-index POF link conditions"],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'FR10MH',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/fr10mh.pdf',
      datasheetModels: ['FR10DxxR', 'FR10DHIR', 'FR10DHNR', 'FR10DVIR', 'FR10DVNR', 'FR10DWIR', 'FR10DWNR'],
      series: "redlink",
      seriesName: "RedLink® 光纤器件",
      seriesNameEn: "RedLink® Fiber Optic Components",
      rate: 10,
      rateText: "DC–10 MBd",
      distance: "50 m (SI POF) / 300 m (200 µm PCS)",
      interface: "TTL / RedLink",
      fiber: "SI POF / 200 µm PCS",
      temp: "-40~85°C",
      wavelength: "",
      supply: "3.3 V / 5 V",
      desc: "参考 FR10DxxR 系列，须按完整料号核对输出极性与封装。",
      descEn: "See the FR10DxxR family. Verify the output polarity and package for the full part number.",
      features: ["推挽 TTL 兼容 CMOS 输出", "有反相和非反相选项"],
      featuresEn: ["Push-pull TTL-compatible CMOS output", "Inverting and non-inverting options"],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'FR50MH',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/fr50mh.pdf',
      datasheetModels: [],
      datasheetNote: { zh: '此规格书适用于 FR50MxxR / FR50MH 同系列接收器（详见联系工程师）', en: 'Datasheet covers FR50MxxR / FR50MH series receivers (contact engineer for details)' },
      series: "redlink",
      seriesName: "RedLink® 光纤器件",
      seriesNameEn: "RedLink® Fiber Optic Components",
      rate: 50,
      rateText: "DC–50 MBd",
      distance: "50 m (SI POF) / 300 m (200 µm PCS)",
      interface: "TTL / RedLink",
      fiber: "SI POF / 200 µm PCS",
      temp: "-40~85°C",
      wavelength: "",
      supply: "3.3 V / 5 V",
      desc: "参考 FR50MxxR 系列，须按完整料号核对输出极性与封装。",
      descEn: "See the FR50MxxR family. Verify the output polarity and package for the full part number.",
      features: ["推挽 TTL 兼容 CMOS 输出", "有反相和非反相选项"],
      featuresEn: ["Push-pull TTL-compatible CMOS output", "Inverting and non-inverting options"],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'FR05DxDR',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/fr05dxdr.pdf',
      datasheetModels: ['FR05DHDR', 'FR05DVDR', 'FR05DWDR'],
      series: "redlink",
      seriesName: "RedLink® 光纤器件",
      seriesNameEn: "RedLink® Fiber Optic Components",
      rate: 5,
      rateText: "DC–5 MBd",
      distance: "50 m (typical) / 30 m (worst case)",
      interface: "RedLink",
      fiber: "1 mm SI POF",
      temp: "-40~85°C",
      wavelength: "",
      supply: "",
      desc: "FR05DxDR 是 RedLink® 接收器系列，适用于原厂规格书所列的开关应用。",
      descEn: "FR05DxDR is a family of RedLink® receivers for the switching applications listed in the datasheet.",
      features: ["水平、垂直、倾斜封装", "速率受串联电阻和负载电容影响"],
      featuresEn: ["Horizontal, vertical and tilted packages", "Rate depends on series resistance and load capacitance"],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'FR50MxxR',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/fr50mxxr.pdf',
      datasheetModels: ['FR50MHIR', 'FR50MHNR', 'FR50MVIR', 'FR50MVNR', 'FR50MWIR', 'FR50MWNR'],
      series: "redlink",
      seriesName: "RedLink® 光纤器件",
      seriesNameEn: "RedLink® Fiber Optic Components",
      rate: 50,
      rateText: "DC–50 MBd",
      distance: "50 m (SI POF) / 300 m (200 µm PCS)",
      interface: "TTL / RedLink",
      fiber: "SI POF / 200 µm PCS",
      temp: "-40~85°C",
      wavelength: "",
      supply: "3.3 V / 5 V",
      desc: "FR50MxxR 是 RedLink® 光接收器系列，提供三种封装方向和反相、非反相选项。",
      descEn: "FR50MxxR is a RedLink® fiber optic receiver family with three package orientations and inverting or non-inverting options.",
      features: ["推挽 TTL 兼容 CMOS 输出"],
      featuresEn: ["Push-pull TTL-compatible CMOS output"],
      applications: [],
      applicationsEn: [],
    },

    {
  "id": "FR50DxxR",
  "series": "redlink",
  "seriesName": "RedLink® 接收器",
  "seriesNameEn": "RedLink® Receivers",
  "rate": 50,
  "rateText": "DC–50 MBd",
  "wavelength": "400–900 nm",
  "distance": "POF ≤50 m / PCS ≤120 m (50 MBd)",
  "interface": "TTL / RedLink",
  "temp": "-40~85°C",
  "fiber": "1 mm POF / 200 µm PCS",
  "supply": "3.3 V ±5% / 5 V ±5%",
  "status": "demand",
  "statusText": "供货请咨询",
  "statusTextEn": "Contact for availability",
  "skus": [
    "FR50DHNR",
    "FR50DHIR",
    "FR50DVNR",
    "FR50DVIR",
    "FR50DWNR",
    "FR50DWIR"
  ],
  "datasheet": "/assets/pdf/fr50dxxr-rev-p1.pdf",
  "datasheetNote": {
    "zh": "预发布规格书 Revision P1。性能测试采用635–680 nm光源；距离取决于匹配发射器、光纤、速率及安装条件。",
    "en": "Preliminary Datasheet, Revision P1. Performance is characterized with 635–680 nm sources. Reach depends on the matched transmitter, fiber, data rate and installation."
  },
  "desc": "FR50DxxR 是集成PIN光电二极管和数字化接收IC的RedLink®光接收器，支持DC–50 MBd信号速率、3.3 V或5 V供电和TTL兼容推挽CMOS输出。提供水平、垂直和30°倾斜封装，以及反相、非反相选项。",
  "descEn": "FR50DxxR is a RedLink® optical receiver with an integrated PIN photodiode and digitizing IC. It supports DC–50 MBd, 3.3 V or 5 V supplies and a TTL-compatible push-pull CMOS output. Horizontal, vertical and 30° tilted packages are offered in inverting and non-inverting versions.",
  "features": [
    "信号速率DC–50 MBd（规格书第1、6页）",
    "3.3 V或5 V供电，允许±5%变化（第6页）",
    "TTL兼容推挽CMOS输出（第1页）",
    "1 mm POF参考链路距离最高50 m（第1页）",
    "200 µm PCS/HCS：50 MBd下最高120 m；10 MBd下最高200 m（第1页）",
    "光谱响应400–900 nm；表6性能采用635–680 nm光源表征（第6页）",
    "工作温度−40°C至+85°C（第1、5页）",
    "预发布规格书Revision P1；链路需与合适的发射器配对验证"
  ],
  "featuresEn": [
    "DC–50 MBd signal rate (pages 1 and 6)",
    "3.3 V or 5 V supply, ±5% tolerance (page 6)",
    "TTL-compatible push-pull CMOS output (page 1)",
    "Up to 50 m reference reach with 1 mm POF (page 1)",
    "200 µm PCS/HCS: up to 120 m at 50 MBd or 200 m at 10 MBd (page 1)",
    "400–900 nm spectral response; Table 6 characterized at 635–680 nm (page 6)",
    "−40°C to +85°C operating temperature (pages 1 and 5)",
    "Preliminary Revision P1; validate the link with a suitable transmitter"
  ],
  "applications": [
    "自动化与工业控制",
    "串行通信光纤链路",
    "RS232、RS485、CAN-Bus、Modbus、PROFIBUS相关光纤应用（需配套电路）",
    "电压隔离应用"
  ],
  "applicationsEn": [
    "Automation and industrial control",
    "Serial communication optical links",
    "Optical links for RS232, RS485, CAN-Bus, Modbus and PROFIBUS with suitable interface circuitry",
    "Voltage isolation applications"
  ],
  "ordering": [
    {
      "sku": "FR50DHNR",
      "orientation": "水平",
      "orientationEn": "Horizontal",
      "inverting": false
    },
    {
      "sku": "FR50DHIR",
      "orientation": "水平",
      "orientationEn": "Horizontal",
      "inverting": true
    },
    {
      "sku": "FR50DVNR",
      "orientation": "垂直",
      "orientationEn": "Vertical",
      "inverting": false
    },
    {
      "sku": "FR50DVIR",
      "orientation": "垂直",
      "orientationEn": "Vertical",
      "inverting": true
    },
    {
      "sku": "FR50DWNR",
      "orientation": "30°倾斜",
      "orientationEn": "30° tilted",
      "inverting": false
    },
    {
      "sku": "FR50DWIR",
      "orientation": "30°倾斜",
      "orientationEn": "30° tilted",
      "inverting": true
    }
  ]
},

    // ---- SMI / Media Converters (6 models) ----
    {
      id: 'FT-05MHI',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/ft-05mhi.pdf',
      datasheetModels: ['FT05MxNR', 'FT05MHNR', 'FT05MVNR', 'FT05MWNR'],
      series: "redlink",
      seriesName: "RedLink® 光纤器件",
      seriesNameEn: "RedLink® Fiber Optic Components",
      rate: 5,
      rateText: "DC–5 MBd",
      distance: "50 m (typical) / 30 m (worst case)",
      interface: "TTL / RedLink",
      fiber: "1 mm SI POF",
      temp: "-40~85°C",
      wavelength: "650 nm",
      supply: "",
      desc: "FT05MxNR 是 Firecomms RedLink® 650 nm 光发射器系列。",
      descEn: "FT05MxNR is a Firecomms RedLink® 650 nm fiber optic transmitter family.",
      features: ["非反相发射器", "水平、垂直或 30° 倾斜封装"],
      featuresEn: ["Non-inverting transmitter", "Horizontal, vertical or 30° tilted packages"],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'FT-10MHI',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/ft-10mhi.pdf',
      datasheetModels: ['FT10MxNR', 'FT10MHNR', 'FT10MVNR', 'FT10MWNR'],
      series: "redlink",
      seriesName: "RedLink® 光纤器件",
      seriesNameEn: "RedLink® Fiber Optic Components",
      rate: 10,
      rateText: "DC–10 MBd",
      distance: "50 m (SI POF) / 300 m (200 µm PCS)",
      interface: "TTL / RedLink",
      fiber: "SI POF / 200 µm PCS",
      temp: "-40~85°C",
      wavelength: "650 nm",
      supply: "",
      desc: "FT10MxNR 是 Firecomms RedLink® 650 nm 光发射器系列。",
      descEn: "FT10MxNR is a Firecomms RedLink® 650 nm fiber optic transmitter family.",
      features: ["非反相发射器", "水平、垂直或 30° 倾斜封装"],
      featuresEn: ["Non-inverting transmitter", "Horizontal, vertical or 30° tilted packages"],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'FT-50MHI',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/ft-50mhi.pdf',
      datasheetModels: ['FT50MxxR', 'FT50MHIR', 'FT50MHNR', 'FT50MVIR', 'FT50MVNR', 'FT50MWIR', 'FT50MWNR'],
      series: "redlink",
      seriesName: "RedLink® 光纤器件",
      seriesNameEn: "RedLink® Fiber Optic Components",
      rate: 50,
      rateText: "DC–50 MBd",
      distance: "50 m (SI POF) / 100 m (200 µm PCS)",
      interface: "TTL / RedLink",
      fiber: "SI POF / 200 µm PCS",
      temp: "-40~85°C",
      wavelength: "650 nm",
      supply: "3.3 V / 5 V",
      desc: "FT50MxxR 是 Firecomms RedLink® 650 nm 光发射器系列。",
      descEn: "FT50MxxR is a Firecomms RedLink® 650 nm fiber optic transmitter family.",
      features: ["有反相和非反相选项", "水平、垂直或 30° 倾斜封装"],
      featuresEn: ["Inverting and non-inverting options", "Horizontal, vertical or 30° tilted packages"],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'FE50MKIR',
      series: 'pof',
      seriesName: 'SMI 媒体转换器',
      seriesNameEn: 'SMI Media Converters',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/fe50mkir.pdf',
      rate: 50,
      rateText: "DC–50 MBd",
      wavelength: "650 nm",
      distance: "50 m (SI POF)",
      interface: "TTL / OptoLock®",
      supply: "3.3 V / 5 V",
      temp: "-40~85°C",
      fiber: "1 mm SI POF",
      desc: "FE50MKIR 是 Firecomms OptoLock® 双工光纤收发器，发射端非反相，接收端反相。",
      descEn: "FE50MKIR is a Firecomms OptoLock® duplex fiber optic transceiver with a non-inverting transmitter and inverting receiver.",
      features: ["650 nm RCLED", "推挽 TTL 兼容 CMOS 接收输出", "供电 3.3 V 或 5 V"],
      featuresEn: ["650 nm RCLED", "Push-pull TTL-compatible CMOS receiver output", "3.3 V or 5 V supply"],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'FE50MSIR',
      series: 'pof',
      seriesName: 'SMI 媒体转换器',
      seriesNameEn: 'SMI Media Converters',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/fe50msir.pdf',
      datasheetModels: ['FE50MSNR'],
      rate: 50,
      rateText: "DC–50 MBd",
      wavelength: "650 nm",
      distance: "50 m (SI POF)",
      interface: "TTL / SMI",
      supply: "3.3 V / 5 V",
      temp: "-40~85°C",
      fiber: "1 mm SI POF",
      desc: "FE50MSIR 是 Firecomms SMI 双工光纤收发器，发射端非反相，接收端反相。",
      descEn: "FE50MSIR is a Firecomms SMI duplex fiber optic transceiver with a non-inverting transmitter and inverting receiver.",
      features: ["650 nm RCLED", "推挽 TTL 兼容 CMOS 接收输出", "供电 3.3 V 或 5 V"],
      featuresEn: ["650 nm RCLED", "Push-pull TTL-compatible CMOS receiver output", "3.3 V or 5 V supply"],
      applications: [],
      applicationsEn: [],
      datasheetNote: {"zh": "原厂预发布规格书。设计前请确认适用版本。", "en": "Preliminary manufacturer datasheet. Confirm the applicable revision before designing."},
    },
    {
      id: 'FY-ENC-KSU',
      series: 'pof',
      seriesName: 'SMI 媒体转换器',
      seriesNameEn: 'SMI Media Converters',
      rate: 100,
      rateText: '100 Mbps',
      wavelength: '650 nm',
      distance: '80 m',
      interface: 'OptoLock® + RJ-45',
      temp: '-10~60°C',
      fiber: 'POF 2.2 mm',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: '/fy-enc-ksu.pdf',
      desc: 'FY-ENC-KSU 是 Firecomms Fast Ethernet CAT5 转 POF 媒体转换器外置盒，1 个 125 Mbps OptoLock® 光纤口 + 1 个 100 Mbps RJ-45 以太网口，即插即用无需驱动/固件，5 V USB 供电，是 IPTV、机器人、工业以太网 POF 延伸的理想桥梁设备。',
      descEn: 'The FY-ENC-KSU is a Firecomms Fast Ethernet CAT5 to POF media converter external box, featuring 1× 125 Mbps OptoLock® fiber port + 1× 100 Mbps RJ-45 Ethernet port, plug-and-play with no drivers/firmware required, 5 V USB powered, an ideal bridge device for IPTV, robotics, and industrial Ethernet POF extension.',
      features: [
        'CAT5 以太网转 POF 光纤媒体转换',
        'OptoLock® 专利免锁紧光纤接口（2.2 mm POF）',
        '100 Mbps Fast Ethernet / 125 MBd 高速传输',
        'POF 光纤 80 米传输距离',
        '650 nm RCLED 高光耦合发射器',
        'IEEE 802.3u Fast Ethernet 标准兼容',
        '5 V USB 供电 / 低功耗',
        'Auto MDIX 自动识别交叉网线',
        '即插即用，免驱动免配置',
        'Class 1 眼安全 / RoHS / CE 认证'
      ],
      featuresEn: [
        'CAT5 Ethernet to POF optical media conversion',
        'OptoLock® patented lockless fiber interface (2.2 mm POF)',
        '100 Mbps Fast Ethernet / 125 MBd high-speed transmission',
        'POF fiber 80 m transmission distance',
        '650 nm RCLED high-coupling transmitter',
        'IEEE 802.3u Fast Ethernet standard compliant',
        '5 V USB powered / low power consumption',
        'Auto MDIX automatic crossover detection',
        'Plug-and-play, no drivers or configuration required',
        'Class 1 eye-safe / RoHS / CE certified'
      ],
      applications: ['高压设备点对点 Fast Ethernet 链路', '工业环境机器人组网', '医疗设备 POF 连接', '抗 EMI 安全/防篡改网络', 'IPTV over Plastic Optical Fiber'],
      applicationsEn: ['Point-to-point Fast Ethernet links in high-voltage equipment', 'Networking of robots in industrial environment', 'Connection of medical devices', 'Secure/tamperproof network with EMI immunity', 'IPTV over Plastic Optical Fiber (POF)']
    },
    {
      id: 'FE50MKNR',
      series: 'pof',
      seriesName: 'SMI 媒体转换器',
      seriesNameEn: 'SMI Media Converters',
      status: 'available',
      statusText: '✅ 在售',
      statusTextEn: '✅ In Stock',
      datasheet: 'assets/pdf/fe50mknr.pdf',
      rate: 50,
      rateText: "DC–50 MBd",
      wavelength: "650 nm",
      distance: "50 m (SI POF)",
      interface: "TTL / OptoLock®",
      supply: "3.3 V / 5 V",
      temp: "-40~85°C",
      fiber: "1 mm SI POF",
      desc: "FE50MKNR 是 Firecomms OptoLock® 双工光纤收发器，发射端非反相，接收端非反相。",
      descEn: "FE50MKNR is a Firecomms OptoLock® duplex fiber optic transceiver with a non-inverting transmitter and non-inverting receiver.",
      features: ["650 nm RCLED", "推挽 TTL 兼容 CMOS 接收输出", "供电 3.3 V 或 5 V"],
      featuresEn: ["650 nm RCLED", "Push-pull TTL-compatible CMOS receiver output", "3.3 V or 5 V supply"],
      applications: [],
      applicationsEn: [],
    },

    // ---- Evaluation Kits (4 models) ----
    {
      id: 'EVAL-POF-01',
      series: 'kit',
      seriesName: '评估套件',
      seriesNameEn: 'Evaluation Kits',
      tempText: '—',
      datasheet: 'no-datasheet',
      rate: 0,
      rateText: "",
      distance: "",
      wavelength: "",
      interface: "",
      fiber: "",
      temp: "",
      status: "demand",
      statusText: "请确认套件配置",
      statusTextEn: "Confirm kit configuration",
      desc: "请提供待验证器件、光纤和主控接口，由上海芯聚协助核对适用的评估板和器材清单。",
      descEn: "Share the target device, fiber and host interface so SIMACITY can help identify a suitable evaluation board and bill of materials.",
      features: [],
      featuresEn: [],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'EVAL-POF-02',
      series: 'kit',
      seriesName: '评估套件',
      seriesNameEn: 'Evaluation Kits',
      tempText: '—',
      datasheet: 'no-datasheet',
      rate: 0,
      rateText: "",
      distance: "",
      wavelength: "",
      interface: "",
      fiber: "",
      temp: "",
      status: "demand",
      statusText: "请确认套件配置",
      statusTextEn: "Confirm kit configuration",
      desc: "请提供待验证器件、光纤和主控接口，由上海芯聚协助核对适用的评估板和器材清单。",
      descEn: "Share the target device, fiber and host interface so SIMACITY can help identify a suitable evaluation board and bill of materials.",
      features: [],
      featuresEn: [],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'EVAL-POF-03',
      series: 'kit',
      seriesName: '评估套件',
      seriesNameEn: 'Evaluation Kits',
      tempText: '—',
      datasheet: 'no-datasheet',
      rate: 0,
      rateText: "",
      distance: "",
      wavelength: "",
      interface: "",
      fiber: "",
      temp: "",
      status: "demand",
      statusText: "请确认套件配置",
      statusTextEn: "Confirm kit configuration",
      desc: "请提供待验证器件、光纤和主控接口，由上海芯聚协助核对适用的评估板和器材清单。",
      descEn: "Share the target device, fiber and host interface so SIMACITY can help identify a suitable evaluation board and bill of materials.",
      features: [],
      featuresEn: [],
      applications: [],
      applicationsEn: [],
    },
    {
      id: 'EVAL-POF-MED',
      series: 'kit',
      seriesName: '评估套件',
      seriesNameEn: 'Evaluation Kits',
      tempText: '—',
      datasheet: 'no-datasheet',
      rate: 0,
      rateText: "",
      distance: "",
      wavelength: "",
      interface: "",
      fiber: "",
      temp: "",
      status: "demand",
      statusText: "请确认套件配置",
      statusTextEn: "Confirm kit configuration",
      desc: "请提供待验证器件、光纤和主控接口，由上海芯聚协助核对适用的评估板和器材清单。",
      descEn: "Share the target device, fiber and host interface so SIMACITY can help identify a suitable evaluation board and bill of materials.",
      features: [],
      featuresEn: [],
      applications: [],
      applicationsEn: [],
    }
  ];

  /* =============================================================
     CROSS-REFERENCE INDEX — Avago?→?Firecomms
     Single source of truth for the part-number vocabulary.
     Shared by the Avago cross-reference page and the product search.
     Source: "Firecomms VS Avago 对照表" v6 (2026-09-15).
     ============================================================= */
  const AVAGO_XREF = {
    /* 1M */
    'HFBR-1522Z': 'FT05MHNR', 'HFBR-1522ETZ': 'FT05MHNR',
    'HFBR-1532Z': 'FT05MVNR', 'HFBR-1532ETZ': 'FT05MVNR',
    'HFBR-1542ETZ': 'FT05MWNR',
    'HFBR-2522Z': 'FR2521', 'HFBR-2522ETZ': 'FR2521',
    'HFBR-2532Z': 'FR2531', 'HFBR-2532ETZ': 'FR2531',
    'HFBR-2542ETZ': 'FR2541',
    /* 5M */
    'HFBR-1521Z': 'FT05MHNR', 'HFBR-1521ETZ': 'FT05MHNR',
    'AFBR-1521CZ': 'FT10MHNR',
    'HFBR-1531Z': 'FT05MVNR', 'HFBR-1531ETZ': 'FT05MVNR',
    'AFBR-1531CZ': 'FT10MVNR',
    'HFBR-1541ETZ': 'FT05MWNR', 'AFBR-1541CZ': 'FT10MWNR',
    'HFBR-2521Z': 'FR2521', 'HFBR-2521ETZ': 'FR2521',
    'AFBR-2521CZ': 'FR05DHIR',
    'HFBR-2531Z': 'FR2531', 'HFBR-2531ETZ': 'FR2531',
    'AFBR-2531CZ': 'FR05DVIR',
    'HFBR-2541ETZ': 'FR2541', 'AFBR-2541CZ': 'FR05DWIR',
    /* 10M */
    'HFBR-1528Z': 'FT10MHNR', 'AFBR-1529Z': 'FT10MHNR', 'AFBR-1528CZ': 'FT10MHNR',
    'AFBR-1539Z': 'FT10MVNR',
    'HFBR-2528Z': 'FR10MHIR', 'AFBR-2528CZ': 'FR10MHIR',
    /* 50M */
    'AFBR-1629Z': 'FT50MHIR', 'AFBR-1639Z': 'FT50MVIR',
    'AFBR-1624Z': 'FT50MHNR', 'AFBR-1634Z': 'FT50MVNR', 'AFBR-1644Z': 'FT50MWNR',
    'AFBR-2529Z': 'FR50MHIR', 'AFBR-2539Z': 'FR50MVIR',
    'AFBR-2624Z': 'FR50MHNR', 'AFBR-2634Z': 'FR50MVNR', 'AFBR-2644Z': 'FR50MWNR',
    /* Fiber cable */
    'HFBR-EUS500Z': 'FC-500-0SB'
  };

  /* Real orderable Firecomms SKU → product-family id used by the product index. */
  const SKU_FAMILY_RULES = [
    [/^FT05M/, 'FT-05MHI'],
    [/^FT10M/, 'FT-10MHI'],
    [/^FT50M/, 'FT-50MHI'],
    [/^FT01M/, 'FT-01MH'],
    [/^FR01D/, 'FR01MH'],
    [/^FR05D/, 'FR05DxDR'],
    [/^FR10M/, 'FR10MH'],
    [/^FR50D[HVW][NI]R$/, 'FR50DxxR'],
    [/^FR50M/, 'FR50MxxR']
  ];

  /* Avago part# → family, keyed by family (built from AVAGO_XREF). */
  const PRODUCT_XREF = (function () {
    var out = {}, a, f;
    for (a in AVAGO_XREF) {
      f = skuFamily(AVAGO_XREF[a]);
      if (!f) continue;
      if (!out[f]) out[f] = [];
      out[f].push(a);
    }
    return out;
  })();

  /* Resolve a real Firecomms SKU to its product family id (or null). */
  function skuFamily(sku) {
    if (!sku) return null;
    for (var i = 0; i < SKU_FAMILY_RULES.length; i++) {
      if (SKU_FAMILY_RULES[i][0].test(sku)) return SKU_FAMILY_RULES[i][1];
    }
    return null;
  }

  /* All real Firecomms SKUs belonging to a product family. */
  function productSkus(pid) {
    var data = PRODUCT_DATA.filter(function (p) { return p.id === pid; })[0];
    if (data && data.skus) return data.skus.slice();
    var xr = PRODUCT_XREF[pid];
    if (!xr) return [];
    var seen = {}, out = [], i, fc;
    for (i = 0; i < xr.length; i++) {
      fc = AVAGO_XREF[xr[i]];
      if (!seen[fc]) { seen[fc] = 1; out.push(fc); }
    }
    return out;
  }

  var manufacturerProducts = typeof module === 'object' && module.exports
    ? require('./firecomms-manufacturer-catalog.js') : (window.firecommsManufacturerCatalog || []);
  var manufacturerLabels = {
    'RedLink Transmitter': ['redlink', 'RedLink® 光发射器'],
    'RedLink Receiver': ['redlink', 'RedLink® 光接收器'],
    'RedLink Transceiver': ['redlink', 'RedLink® 光收发器'],
    'OptoLock Transceiver': ['optolock', 'OptoLock® 光收发器'],
    'LC Transceiver': ['lc', 'LC 光收发器'],
    'SMI': ['pof', 'SMI 光收发器', 'SMI Fiber Optic Transceiver'],
    'Evaluation board': ['kit', '评估板'],
    'Fast Ethernet media converter': ['pof', '百兆以太网光电转换器'],
    'Fast Ethernet POF switch': ['pof', '百兆 POF 光纤交换机'],
    'Obsolete product': ['obsolete', '原厂停产型号'],
    'Plastic Optical Fiber (POF)': ['accessory', '塑料光纤（POF）'],
    'Cable Assemblies': ['accessory', '成品光纤线缆'],
    'SMI Passives': ['accessory', 'SMI 无源配件']
  };
  var manufacturerLifecycle = {
    'Recommended for new designs': '原厂推荐用于新设计',
    'Not recommended for new designs': '原厂不推荐用于新设计',
    'Obsolete': '原厂已停产'
  };

  manufacturerProducts.forEach(function (record) {
    var family = manufacturerLabels[record.family] || ['accessory', '光纤配件'];
    var id = record.id;
    var existing = PRODUCT_DATA.find(function (product) { return product.id === id; });
    var rateText = record.rate || '';
    var speeds = Array.from(rateText.matchAll(/(\d+(?:\.\d+)?)/g), function (match) { return Number(match[1]); });
    if (rateText === 'GigE') speeds = [1000];
    if (existing && speeds.length) existing.rates = [...new Set([existing.rate, ...speeds])];
    var product = existing || {
      id: id,
      series: family[0],
      seriesName: family[1],
      seriesNameEn: family[2] || escHtml(record.family),
      rateText: escHtml(rateText),
      rates: speeds,
      rate: speeds.at(-1) || 0,
      distance: '',
      interface: ({optolock:'Snap-lock', lc:'LC Duplex', redlink:'RedLink', pof:record.family === 'SMI' ? 'SMI' : ''})[family[0]] || '',
      status: 'demand',
      desc: '此料号收录于 Firecomms 原厂目录。选型请核对规格书及实际链路条件。',
      descEn: 'This part is listed in the Firecomms catalog. Check the datasheet and your link conditions before selecting it.'
    };
    product.manufacturerSource = record.source;
    product.series = family[0];
    product.manufacturerCategory = family[1];
    product.manufacturerCategoryEn = family[2] || escHtml(record.family);
    product.polarity = escHtml(record.polarity);
    product.orientation = escHtml(record.orientation);
    product.guide = record.guide;
    if (record.desc) product.descEn = escHtml(record.desc);
    if (record.pdf && !datasheetPath(product, id)) product.datasheet = record.pdf;
    if (!product.statusText || record.status) {
      product.statusText = manufacturerLifecycle[record.status] || '请向芯聚确认';
      product.statusTextEn = escHtml(record.status) || 'Check with SIMACITY';
    }
    if (record.status === 'Obsolete') {
      product.status = 'demand';
      product.desc = '此料号列在 Firecomms 原厂停产目录。请向上海芯聚核对备件或可验证的替代方案。';
    }
    if (!existing) PRODUCT_DATA.push(product);
  });

  function findProduct(model) {
    var key = model.toUpperCase();
    return PRODUCT_DATA.find(function (product) { return product.id.toUpperCase() === key; }) ||
      PRODUCT_DATA.find(function (product) {
        return (product.datasheetModels || []).some(function (part) { return part.toUpperCase() === key; }) ||
          productSkus(product.id).includes(key);
      }) ||
      PRODUCT_DATA.find(function (product) { return product.id === skuFamily(key); });
  }

  function datasheetPath(product, model) {
    if (!product.datasheet || product.datasheet === 'no-datasheet') return '';
    var key = model.toUpperCase();
    var covered = product.datasheetModels || product.skus || [];
    if (product.id.toUpperCase() !== key && !covered.some(function (part) { return part.toUpperCase() === key; })) return '';
    return /^https:\/\//.test(product.datasheet) ? product.datasheet : '/' + product.datasheet.replace(/^\//, '');
  }

  function modelPageHref(isZh, model) {
    return (isZh ? '/' : '/en/') + 'product-detail.html?model=' + encodeURIComponent(model);
  }

  function contactHref(isZh, models, topic) {
    var params = new URLSearchParams({ topic: topic });
    if (models.length) params.set('model', models.join(' / '));
    return (isZh ? '/' : '/en/') + 'contact.html?' + params.toString() + '#contact-form';
  }

  function modelCategory(product, isZh) {
    if (product.manufacturerCategory) return isZh ? product.manufacturerCategory : product.manufacturerCategoryEn;
    if (product.series === 'kit') return isZh ? '评估套件' : 'Evaluation Kit';
    if (/^FT/.test(product.id)) return isZh ? 'RedLink® 光纤发射器' : 'RedLink® Fiber Optic Transmitter';
    if (/^FR/.test(product.id)) return isZh ? 'RedLink® 光纤接收器' : 'RedLink® Fiber Optic Receiver';
    if (product.id === 'FB00AKAR') return isZh ? 'OptoLock® 模拟光纤收发器' : 'OptoLock® Analog Fiber Optic Transceiver';
    if (product.id === 'FB2M5PVR') return isZh ? 'RedLink® 双工光纤收发器' : 'RedLink® Duplex Fiber Optic Transceiver';
    if (/^FE/.test(product.id)) return product.id.startsWith('FE50MK')
      ? (isZh ? 'OptoLock® 光纤收发器' : 'OptoLock® Fiber Optic Transceiver')
      : (isZh ? 'SMI 光纤收发器' : 'SMI Fiber Optic Transceiver');
    if (product.series === 'pof') return isZh ? '光纤媒体转换器' : 'Fiber Optic Media Converter';
    return isZh ? product.seriesName : product.seriesNameEn.replace(/Transceivers$/, 'Transceiver');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { products: PRODUCT_DATA, productSkus, findProduct, modelPageHref, contactHref, datasheetPath };
    return;
  }

  /* Avago part numbers matching a query (exact or partial). */
  function avagoMatches(qRaw) {
    var q = (qRaw || '').trim().toLowerCase();
    if (!q) return [];
    var out = [], a;
    for (a in AVAGO_XREF) {
      if (a.toLowerCase().indexOf(q) > -1) {
        out.push({ avago: a, fc: AVAGO_XREF[a], family: skuFamily(AVAGO_XREF[a]) });
      }
    }
    return out;
  }

  /* Series Metadata */
  const SERIES_META = {
    optolock: {
      name: 'OptoLock® 光纤收发器',
      nameEn: 'OptoLock® Fiber Optic Transceivers',
      color: '#1d3686',
      badgeClass: 'royal',
      tagClass: 'optolock'
    },
    lc: {
      name: 'LC 光纤收发器',
      nameEn: 'LC Fiber Optic Transceivers',
      color: '#003270',
      badgeClass: 'navy',
      tagClass: 'lc'
    },
    redlink: {
      name: 'RedLink® 收发器',
      nameEn: 'RedLink® Transceivers',
      color: '#c00000',
      badgeClass: 'red',
      tagClass: 'redlink'
    },
    pof: {
      name: 'SMI / 媒体转换器',
      nameEn: 'SMI / Media Converters',
      color: '#1d3686',
      badgeClass: 'royal',
      tagClass: 'pof'
    },
    kit: {
      name: '评估套件',
      nameEn: 'Evaluation Kits',
      color: '#777a7e',
      badgeClass: 'gray',
      tagClass: 'kit'
    }
  };

  /* =============================================================
     2. DOM READY — Initialize all modules
     ============================================================= */
  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initDropdown();
    initLangSwitch();
    initTabs();
    initProductSearch();
    initProductDetail();
    initContactForm();
    initBackToTop();
    initFooterYear();
    initFloatingContact();
    initActiveNav();
    initNewsModal();
    initCrossRef();
  });

  /* =============================================================
     3. MOBILE NAVIGATION
     ============================================================= */
  function initMobileNav() {
    var navToggle = document.querySelector('.nav-toggle');
    var mobileMenu = document.querySelector('.mobile-menu');

    if (!navToggle || !mobileMenu) return;

    navToggle.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.contains('open');
      navToggle.classList.toggle('active', !isOpen);
      mobileMenu.classList.toggle('open', !isOpen);
      document.body.style.overflow = isOpen ? '' : 'hidden';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    // Close button in mobile menu
    var closeBtn = mobileMenu.querySelector('.mobile-menu-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
        navToggle.setAttribute('aria-expanded', 'false');
      });
    }

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!navToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on resize to desktop
    window.addEventListener('resize', debounce(function () {
      if (window.innerWidth > 768) {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }, 100));
  }

  /* =============================================================
     4. NAVIGATION DROPDOWN (PC)
     ============================================================= */
  function initDropdown() {
    // On mobile, clicking a nav-link with a sub-nav toggles the sub
    var mobileNavLinks = document.querySelectorAll('.mobile-menu .nav-link[data-has-dropdown]');
    mobileNavLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var subNav = document.getElementById(link.getAttribute('data-sub'));
        if (!subNav) return;
        e.preventDefault();
        subNav.classList.toggle('open');
        var chevron = link.querySelector('.chevron');
        if (chevron) {
          chevron.textContent = subNav.classList.contains('open') ? '▲' : '▼';
        }
      });
    });
  }

  /* =============================================================
     5. LANGUAGE SWITCH
     ============================================================= */
  function initLangSwitch() {
    var supported = ['index.html', 'about.html', 'contact.html', 'cross-ref.html', 'products.html', 'product-index.html', 'product-detail.html', 'solutions.html'];
    document.querySelectorAll('.lang-btn, .mobile-menu a[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var targetLang = this.getAttribute('data-lang');
        if (!targetLang) {
          var href = this.getAttribute('href') || '';
          targetLang = /(^|\/)en\//.test(href) || /english/i.test(this.textContent) ? 'en' : 'zh';
        }
        if (/\/(?:articles|news)(?:\/|$)/.test(window.location.pathname)) {
          var alternate = document.querySelector('link[rel="alternate"][hreflang="' + (targetLang === 'en' ? 'en' : 'zh-CN') + '"]');
          window.location.href = alternate ? alternate.getAttribute('href').replace(/^https:\/\/firecomms-cn\.com(?=\/)/, '') : (targetLang === 'en' ? '/en/articles/' : '/articles/');
          return;
        }
        var parts = window.location.pathname.split('/').filter(Boolean);
        if (parts[0] === 'en') parts.shift();
        var requested = parts.length === 1 && parts[0].indexOf('.') === -1 ? parts[0] + '.html' : parts[0];
        var filename = parts.length === 1 && supported.indexOf(requested) !== -1 ? requested : 'index.html';
        var params = new URLSearchParams(window.location.search);
        params.set('v', '20261118-bilingual');
        if (filename === 'product-detail.html' || params.has('lang')) params.set('lang', targetLang);
        var search = params.toString();
        var hash = window.location.hash;
        window.location.href = (targetLang === 'en' ? '/en/' : '/') + filename + (search ? '?' + search : '') + hash;
      });
    });
  }

  /* =============================================================
     6. TAB SWITCHING (products.html)
     ============================================================= */
  function initTabs() {
    var tabBtns = document.querySelectorAll('.tab-btn');
    var tabPanels = document.querySelectorAll('.tab-panel');

    if (!tabBtns.length) return;

    function activateTab(id) {
      tabBtns.forEach(function (b) { b.classList.remove('active'); });
      tabPanels.forEach(function (p) { p.classList.remove('active'); });

      var targetBtn = document.querySelector('.tab-btn[data-tab="' + id + '"]');
      var targetPanel = document.getElementById('panel-' + id);

      if (targetBtn) targetBtn.classList.add('active');
      if (targetPanel) {
        targetPanel.classList.add('active');
        targetPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      // Update URL hash
      history.replaceState(null, '', location.pathname + location.search + '#' + id);
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activateTab(this.getAttribute('data-tab'));
      });
    });

    // Read hash on load
    var hash = location.hash.replace('#', '');
    if (hash) {
      activateTab(hash);
    } else {
      // Activate first tab
      var params = new URLSearchParams(location.search);
      var tabParam = params.get('tab');
      if (tabParam) {
        activateTab(tabParam);
      } else if (tabBtns.length > 0) {
        var firstId = tabBtns[0].getAttribute('data-tab');
        activateTab(firstId);
      }
    }
  }

  /* =============================================================
     7. PRODUCT SEARCH (product-index.html)
     ============================================================= */
  function initProductSearch() {
    // 用真实存在的元素作为 guard（之前用 product-search-page 是个不存在的 ID，导致函数立刻 return）
    if (!document.getElementById('search-input') || !document.getElementById('filter-sidebar')) return;

    /* ---- 移动端筛选面板开关 ---- */
    (function initFilterToggle() {
      var sidebar = document.getElementById('filter-sidebar');
      var overlay = document.getElementById('filter-overlay');
      var openBtn = document.getElementById('filter-toggle-mobile');
      var closeBtn = document.getElementById('filter-close-mobile');

      function openFilter() {
        if (sidebar) sidebar.classList.add('open');
        if (overlay) overlay.classList.add('show');
        document.body.style.overflow = 'hidden';
      }
      function closeFilter() {
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('show');
        document.body.style.overflow = '';
      }

      if (openBtn) openBtn.addEventListener('click', openFilter);
      if (closeBtn) closeBtn.addEventListener('click', closeFilter);
      if (overlay) overlay.addEventListener('click', closeFilter);

      // 窗口大于 768px 时自动关闭
      window.addEventListener('resize', function() {
        if (window.innerWidth > 768) closeFilter();
      });
    })();

    var params = new URLSearchParams(window.location.search);
    var searchInput = document.getElementById('search-input');
    var searchBtn = document.getElementById('search-btn');
    // 支持 result-count（首选）或 result-meta（兼容）
    var resultMeta = document.getElementById('result-count') || document.getElementById('result-meta');
    if (!resultMeta) {
      // 兜底：找 .result-meta 下的第一个 span
      var rm = document.querySelector('.result-meta');
      if (rm) resultMeta = rm.querySelector('span') || rm;
    }
    var productList = document.getElementById('product-list');
    var paginationEl = document.getElementById('pagination');
    var emptyState = document.getElementById('empty-state');

    var currentPage = parseInt(params.get('page')) || 1;
    var selectedSeries = (params.get('series') || '').split(',').filter(Boolean);
    var selectedRates = (params.get('rate') || '').split(',').filter(Boolean).map(function (r) { return parseInt(r); });
    var selectedIface = (params.get('iface') || '').split(',').filter(Boolean);
    var distanceFilter = document.getElementById('filter-distance');
    var minimumDistance = params.get('distance') || '';
    if (!Number.isFinite(Number(minimumDistance)) || Number(minimumDistance) <= 0) minimumDistance = '';
    if (distanceFilter) distanceFilter.value = minimumDistance;
    var selectedTemp = params.get('temp') || '';
    var selectedStatus = params.get('status') || '';
    var query = params.get('q') || '';
    var perPage = 20;

    // Initialize from URL params
    if (searchInput) searchInput.value = query;

    // Initialize checkboxes from URL
    if (selectedSeries.length) {
      selectedSeries.forEach(function (s) {
        var cb = document.querySelector('input[name="series"][value="' + s + '"]');
        if (cb) cb.checked = true;
      });
    }
    if (selectedRates.length) {
      selectedRates.forEach(function (r) {
        var cb = document.querySelector('input[name="rate"][value="' + r + '"]');
        if (cb) cb.checked = true;
      });
    }
    if (selectedIface.length) {
      selectedIface.forEach(function (v) {
        var cb = document.querySelector('input[name="iface"][value="' + v + '"]');
        if (cb) cb.checked = true;
      });
    }
    if (selectedTemp) {
      var r = document.querySelector('input[name="temp"][value="' + selectedTemp + '"]');
      if (r) r.checked = true;
    }
    if (selectedStatus) {
      var r = document.querySelector('input[name="status"][value="' + selectedStatus + '"]');
      if (r) r.checked = true;
    }

    // Interface normalization map
    var IFACE_MAP = {
      'snaplock': ['Snap-lock'],
      'lc': ['LC Duplex'],
      'rms': ['RMS'],
      'dil': ['DIL'],
      'ttl': ['TTL'],
      'mii': ['MII / RMII'],
      'ethernet': ['10/100 Ethernet', 'RJ-45']
    };

    function filterProducts() {
      var filtered = PRODUCT_DATA.filter(function (p) {
        // Series filter
        if (selectedSeries.length && selectedSeries.indexOf(p.series) === -1) return false;
        // Rate filter
        if (selectedRates.length && !selectedRates.some(function (rate) { return (p.rates || [p.rate]).includes(rate); })) return false;
        // Interface filter
        if (selectedIface.length) {
          var match = false;
          for (var i = 0; i < selectedIface.length; i++) {
            var keywords = IFACE_MAP[selectedIface[i]] || [selectedIface[i]];
            for (var k = 0; k < keywords.length; k++) {
              if (p.interface && p.interface.toLowerCase().indexOf(keywords[k].toLowerCase()) > -1) {
                match = true;
                break;
              }
            }
            if (match) break;
          }
          if (!match) return false;
        }
        if (minimumDistance && !(parseFloat(p.distance) >= Number(minimumDistance))) return false;
        // Temperature filter
        if (selectedTemp && p.temp !== selectedTemp) return false;
        // Status filter
        if (selectedStatus && p.status !== selectedStatus) return false;
        // Query filter
        if (query) {
          var q = query.toLowerCase();
          var match = (
            p.id.toLowerCase().indexOf(q) > -1 ||
            (p.datasheetModels || []).some(function (model) { return model.toLowerCase().includes(q); }) ||
            p.seriesName.toLowerCase().indexOf(q) > -1 ||
            p.seriesNameEn.toLowerCase().indexOf(q) > -1 ||
            p.rateText.toLowerCase().indexOf(q) > -1 ||
            p.interface.toLowerCase().indexOf(q) > -1 ||
            p.series.toLowerCase().indexOf(q) > -1
          );
          // 真实 Firecomms 订购型号（与对照表同一套编号）
          if (!match) {
            var mSkus = productSkus(p.id);
            for (var si = 0; si < mSkus.length; si++) {
              if (mSkus[si].toLowerCase().indexOf(q) > -1) { match = true; break; }
            }
          }
          // Avago / HP 型号 → 反查本产品家族
          if (!match) {
            var mAvago = PRODUCT_XREF[p.id] || [];
            for (var ai = 0; ai < mAvago.length; ai++) {
              if (mAvago[ai].toLowerCase().indexOf(q) > -1) { match = true; break; }
            }
          }
          if (!match) return false;
        }
        return true;
      });
      return filtered;
    }

    function renderList(page) {
      var all = filterProducts();

      // 语言判定（空态分支也要用，故提到开头）
      var isZh = true;
      var langParam = new URLSearchParams(window.location.search).get('lang');
      if (/\/en\//.test(window.location.pathname)) isZh = false;
      if (langParam === 'en') isZh = false;

      // Sort
      var sortBy = (document.getElementById('sort-select') || {}).value || 'default';
      if (sortBy === 'rate-asc') {
        all.sort(function (a, b) { return (a.rate || 0) - (b.rate || 0); });
      } else if (sortBy === 'rate-desc') {
        all.sort(function (a, b) { return (b.rate || 0) - (a.rate || 0); });
      } else if (sortBy === 'name') {
        all.sort(function (a, b) { return a.id.localeCompare(b.id); });
      }

      var totalPages = Math.max(1, Math.ceil(all.length / perPage));
      if (page > totalPages) page = totalPages;
      var start = (page - 1) * perPage;
      var pageItems = all.slice(start, start + perPage);

      // 搜 Avago 型号时：即使无 Firecomms 产品，直接内嵌对照结果（合并体验）
      var avHits = query ? avagoMatches(query) : [];
      var avagoResultHtml = '';
      if (avHits.length) {
        var seenPair = {}, uniqHits = [];
        for (var hi = 0; hi < avHits.length; hi++) {
          var pairKey = avHits[hi].avago + '|' + avHits[hi].fc;
          if (!seenPair[pairKey]) { seenPair[pairKey] = 1; uniqHits.push(avHits[hi]); }
        }
        avagoResultHtml = '<div class="avago-inline-result">' +
          '<div class="avago-inline-header">' +
            '<span class="avago-inline-icon">&#128260;</span>' +
            '<span class="avago-inline-title">' + (isZh ? 'Avago / HP 替代型号对照' : 'Avago / HP Cross Reference') + '</span>' +
            '<span class="avago-inline-query">&nbsp;<code>' + escHtml(query) + '</code></span>' +
          '</div>' +
          '<div class="avago-inline-pairs">' +
            uniqHits.map(function (h) {
              var fcLink = findProduct(h.fc)
                ? '<a href="' + modelPageHref(isZh, h.fc) + '"><code class="fc-code">' + h.fc + '</code></a>'
                : '<code class="fc-code">' + h.fc + '</code>';
              return '<div class="avago-inline-pair">' +
                '<code class="avago-code">' + h.avago + '</code>' +
                '<span class="avago-arrow">&#8594;</span>' +
                fcLink +
                '<a href="' + escHtml(contactHref(isZh, [h.avago, h.fc], isZh ? '替代核对：引脚、极性与链路条件' : 'Replacement review: pinout, polarity and link conditions')) + '" class="btn btn-outline btn-xs">' +
                  (isZh ? '请芯聚核对这组型号' : 'Ask SIMACITY to check this pair') + '</a>' +
              '</div>';
            }).join('')
          + '</div>' +
          '<div class="avago-inline-foot">' +
            '<span>' + (isZh ? '共 ' + uniqHits.length + ' 组对照（' + (uniqHits.filter(function (h) { return !!findProduct(h.fc); }).length) + ' 个可点产品）' : uniqHits.length + ' match' + (uniqHits.length > 1 ? 'es' : '') + ' (' + uniqHits.filter(function (h) { return !!findProduct(h.fc); }).length + ' clickable)') + '</span>' +
            '<a href="cross-ref.html?q=' + encodeURIComponent((query || '').trim()) + '" class="btn btn-outline btn-sm">' + (isZh ? '查看完整对照表 &#8594;' : 'Full cross-reference &#8594;') + '</a>' +
          '</div>' +
        '</div>';
      }

      if (all.length === 0) {
        var isEmptyEn = /\/en\//.test(window.location.pathname) || new URLSearchParams(window.location.search).get('lang') === 'en';
        var emptyContent = '<div style="text-align:center;padding:40px 20px;">' +
          '<div style="font-size:2.8rem;margin-bottom:12px;">&#128269;</div>' +
          '<h3 style="color:var(--navy);margin-bottom:10px;">' + (isEmptyEn ? 'No products found' : '未找到匹配产品') + '</h3>' +
          '<p style="color:var(--text-light);font-size:.9rem;">' +
          (isEmptyEn ? 'Try different keywords or contact SIMACITY technical support.' : '请尝试其他关键词，或联系上海芯聚技术支持。') + '</p></div>';
        productList.innerHTML = '<div class="product-list-inner">' + avagoResultHtml + emptyContent + '</div>';
        if (paginationEl) paginationEl.innerHTML = '';
        if (resultMeta) resultMeta.innerHTML = (isEmptyEn ? 'Found <strong>0</strong> products' : '找到 <strong>0</strong> 个产品');
        return;
      }

      if (emptyState) emptyState.style.display = 'none';

      var html = pageItems.map(function (p) {
        var meta = SERIES_META[p.series] || SERIES_META.redlink;
        var statusClass = p.status === 'available' ? 'available' : 'demand';
        var statusText = isZh ? p.statusText : p.statusTextEn;
        var seriesName = isZh ? p.seriesName : p.seriesNameEn;
        var specHtml = '';
        if (p.rate) {
          specHtml += '<span class="model-spec"><span class="model-spec-label">' + (isZh ? '速率' : 'Rate') + '</span><span class="model-spec-value">' + p.rateText + '</span></span>';
        }
        if (p.interface) {
          specHtml += '<span class="model-spec"><span class="model-spec-label">' + (isZh ? '接口' : 'Interface') + '</span><span class="model-spec-value">' + p.interface + '</span></span>';
        }
        if (p.temp) {
          specHtml += '<span class="model-spec"><span class="model-spec-label">' + (isZh ? '温度' : 'Temperature') + '</span><span class="model-spec-value">' + p.temp + '</span></span>';
        }

        var matchingSku = productSkus(p.id).concat(p.datasheetModels || []).find(function (sku) { return sku.toLowerCase() === query.toLowerCase(); });
        var model = matchingSku || p.id;
        if (p.distance) {
          specHtml += '<span class="model-spec"><span class="model-spec-label">' + (isZh ? '距离' : 'Distance') + '</span><span class="model-spec-value">' + p.distance + '</span></span>';
        }
        return '<a href="' + modelPageHref(isZh, model) + '" class="product-list-item" data-id="' + p.id + '">' +
          '<span class="series-tag ' + meta.tagClass + '">' + seriesName + '</span>' +
          '<span class="model-info">' +
          '<span class="model-name">' + model + '</span>' +
          '<span class="model-series">' + seriesName + '</span>' +
          (function () {
            var sk = productSkus(p.id);
            if (!sk.length) return '';
            return '<span class="model-skus">' + (isZh ? '可订购：' : 'SKUs: ') + sk.join(' · ') + '</span>';
          })() +
          '</span>' +
          '<span class="model-specs">' + specHtml + '</span>' +
          '<span class="model-status ' + statusClass + '">' + statusText + '</span>' +
          '</a>';
      }).join('');

      productList.innerHTML = avagoResultHtml + '<div class="product-list-inner">' + html + '</div>';

      if (resultMeta) {
        var pageRange = (start + 1) + '–' + Math.min(start + perPage, all.length);
        resultMeta.innerHTML = isZh
          ? '共找到 <strong>' + all.length + '</strong> 个产品' + (all.length > perPage ? '，显示 ' + pageRange : '')
          : '<strong>' + all.length + '</strong> products found' + (all.length > perPage ? ', showing ' + pageRange : '');
      }

      // Pagination
      if (paginationEl) {
        if (totalPages <= 1) {
          paginationEl.innerHTML = '';
        } else {
          var pg = '<button ' + (page === 1 ? 'disabled' : '') + ' data-page="' + (page - 1) + '">‹</button>';
          var startP = Math.max(1, page - 2);
          var endP = Math.min(totalPages, page + 2);
          if (startP > 1) { pg += '<button data-page="1">1</button>'; if (startP > 2) pg += '<span style="padding:0 4px;color:var(--mid-gray)">…</span>'; }
          for (var i = startP; i <= endP; i++) {
            pg += '<button class="' + (i === page ? 'active' : '') + '" data-page="' + i + '">' + i + '</button>';
          }
          if (endP < totalPages) { if (endP < totalPages - 1) pg += '<span style="padding:0 4px;color:var(--mid-gray)">…</span>'; pg += '<button data-page="' + totalPages + '">' + totalPages + '</button>'; }
          pg += '<button ' + (page === totalPages ? 'disabled' : '') + ' data-page="' + (page + 1) + '">›</button>';
          paginationEl.innerHTML = pg;
        }
      }
    }

    // Search handler with debounce
    var debounceTimer;
    function handleSearch() {
      query = searchInput ? searchInput.value.trim() : '';
      currentPage = 1;
      updateURL();
      renderList(currentPage);
    }

    searchInput && searchInput.addEventListener('input', function () {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(handleSearch, 300);
    });

    searchBtn && searchBtn.addEventListener('click', function () {
      clearTimeout(debounceTimer);
      handleSearch();
    });

    // Sort select
    var sortSelect = document.getElementById('sort-select');
    sortSelect && sortSelect.addEventListener('change', function () {
      currentPage = 1;
      renderList(currentPage);
    });

    // Checkbox filters
    var checkboxes = document.querySelectorAll('#filter-sidebar input[type="checkbox"]');
    checkboxes.forEach(function (cb) {
      cb.addEventListener('change', function () {
        selectedSeries = [];
        document.querySelectorAll('input[name="series"]:checked').forEach(function (c) {
          selectedSeries.push(c.value);
        });
        selectedRates = [];
        document.querySelectorAll('input[name="rate"]:checked').forEach(function (c) {
          selectedRates.push(parseInt(c.value));
        });
        selectedIface = [];
        document.querySelectorAll('input[name="iface"]:checked').forEach(function (c) {
          selectedIface.push(c.value);
        });
        currentPage = 1;
        updateURL();
        renderList(currentPage);
      });
    });

    // Radio filters (temp + status)
    var radios = document.querySelectorAll('#filter-sidebar input[type="radio"]');
    radios.forEach(function (r) {
      r.addEventListener('change', function () {
        selectedTemp = document.querySelector('input[name="temp"]:checked') ? document.querySelector('input[name="temp"]:checked').value : '';
        selectedStatus = document.querySelector('input[name="status"]:checked') ? document.querySelector('input[name="status"]:checked').value : '';
        currentPage = 1;
        updateURL();
        renderList(currentPage);
      });
    });

    if (distanceFilter) distanceFilter.addEventListener('change', function () {
      minimumDistance = distanceFilter.validity.valid ? distanceFilter.value : '';
      currentPage = 1;
      updateURL();
      renderList(currentPage);
    });

    // Filter reset button
    var resetBtn = document.getElementById('filter-reset');
    resetBtn && resetBtn.addEventListener('click', function () {
      selectedSeries = [];
      selectedRates = [];
      selectedIface = [];
      minimumDistance = '';
      if (distanceFilter) distanceFilter.value = '';
      selectedTemp = '';
      selectedStatus = '';
      query = '';
      currentPage = 1;
      if (searchInput) searchInput.value = '';
      document.querySelectorAll('#filter-sidebar input[type="checkbox"]').forEach(function (c) { c.checked = false; });
      document.querySelectorAll('#filter-sidebar input[type="radio"]').forEach(function (r) {
        if (r.value === '') r.checked = true;
        else r.checked = false;
      });
      updateURL();
      renderList(currentPage);
    });

    // Pagination click
    paginationEl && paginationEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-page]');
      if (!btn || btn.disabled) return;
      currentPage = parseInt(btn.getAttribute('data-page'));
      updateURL();
      renderList(currentPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    function updateURL() {
      var p = new URLSearchParams();
      if (selectedSeries.length) p.set('series', selectedSeries.join(','));
      if (selectedRates.length) p.set('rate', selectedRates.join(','));
      if (selectedIface.length) p.set('iface', selectedIface.join(','));
      if (minimumDistance) p.set('distance', minimumDistance);
      if (selectedTemp) p.set('temp', selectedTemp);
      if (selectedStatus) p.set('status', selectedStatus);
      if (query) p.set('q', query);
      if (currentPage > 1) p.set('page', currentPage);
      var newSearch = p.toString();
      var newUrl = location.pathname + (newSearch ? '?' + newSearch : '');
      history.replaceState(null, '', newUrl);
    }

    // Initial render
    renderList(currentPage);
  }

  /* =============================================================
     8. PRODUCT DETAIL (product-detail.html)
     ============================================================= */
  function initProductDetail() {
    var detailPage = document.getElementById('product-detail-page');
    if (!detailPage) return;

    var params = new URLSearchParams(window.location.search);
    var modelId = (params.get('model') || '').trim();
    var lang = params.get('lang') || (/^\/en(?:\/|$)/.test(window.location.pathname) ? 'en' : 'zh');

    var product = /^[A-Za-z0-9-]+$/.test(modelId) && findProduct(modelId);
    if (!product) {
      showNotFound(lang);
      return;
    }

    var isZh = lang !== 'en';
    var modelKey = modelId.toUpperCase();
    var model = [product.id].concat(product.datasheetModels || []).find(function (part) {
      return part.toUpperCase() === modelKey;
    }) || modelKey;
    var heading = 'Firecomms ' + model + ' ' + modelCategory(product, isZh);
    var selectionLink = contactHref(isZh, [model], isZh ? '选型与链路核对' : 'Part selection and link review');
    var datasheetLink = escHtml(contactHref(isZh, [model], isZh ? '索取原厂规格书' : 'Manufacturer datasheet request'));
    var replacementChecks = {
      FB1M2KPR: ['FB1M2LPR', '核对 Snap-lock 与 LC Duplex 光口、板端引脚和 PHY 电平，并按实际光纤与对端型号核对链路。', 'Compare the Snap-lock and LC Duplex optical ports, PCB pinout and PHY levels, then check the fiber and far-end part.'],
      FB1M2LPR: ['FB1M2KPR', '核对 LC Duplex 与 Snap-lock 光口、板端引脚和 PHY 电平，并按实际光纤与对端型号核对链路。', 'Compare the LC Duplex and Snap-lock optical ports, PCB pinout and PHY levels, then check the fiber and far-end part.'],
      FB2M5KVR: ['FB2M5LVR', '核对光口、与之匹配的光纤端接方式以及对端收发器。', 'Check the optical port, matching fiber termination and far-end transceiver.'],
      FB2M5LVR: ['FB2M5KVR', '核对光口、与之匹配的光纤端接方式以及对端收发器。', 'Check the optical port, matching fiber termination and far-end transceiver.'],
      FE50MKIR: ['FE50MKNR', '核对接收输出是否反相、输出电平以及主控的接收逻辑。', 'Verify receive-output polarity, output levels and the host’s expected logic.'],
      FE50MKNR: ['FE50MKIR', '核对接收输出是否反相、输出电平以及主控的接收逻辑。', 'Verify receive-output polarity, output levels and the host’s expected logic.']
    };
    var comparison = replacementChecks[product.id];
    var comparisonHtml = comparison
      ? '<p>' + (isZh ? '对比 ' : 'Comparing with ') + '<a href="' + modelPageHref(isZh, comparison[0]) + '">' + comparison[0] + '</a>？ '
        + comparison[isZh ? 1 : 2] + '</p>'
      : '<p>' + (isZh ? '如需比较相近型号，请提供两个完整料号，并核对光口、板端引脚和信号电平；有极性选项时还需核对输出逻辑。'
        : 'For a comparison, share both full part numbers and verify the optical port, board pinout and signal levels. Check output logic if polarity options are available.') + '</p>';
    if (model === 'FE50MSNR') {
      product = Object.assign({}, product, {
        desc: 'FE50MSNR 是 Firecomms SMI 双工光纤收发器，发射端和接收端均为非反相。',
        descEn: 'FE50MSNR is a Firecomms SMI duplex fiber optic transceiver with non-inverting transmit and receive channels.'
      });
    }
    var meta = SERIES_META[product.series] || SERIES_META.redlink;
    var statusClass = product.status === 'available' ? 'available' : 'demand';

    // Keep local PDFs on the same path in both languages.
    var pdfPath = datasheetPath(product, model);
    var unconfirmedVariant = !pdfPath && product.id !== model;
    if (unconfirmedVariant) {
      product = {
        id: product.id,
        series: product.series,
        seriesName: product.seriesName,
        seriesNameEn: product.seriesNameEn,
        status: 'demand',
        statusText: '请核对料号',
        statusTextEn: 'Verify part number',
        desc: '此候选订购号缺少匹配的原厂规格书。请核对完整料号、封装和极性。',
        descEn: 'Request a matching manufacturer datasheet to verify this candidate part number, package and polarity.'
      };
      comparisonHtml = '';
      statusClass = 'demand';
    }
    var familyReference = product.datasheetModels && model === product.id && /^(FR(?:01|05|10|50)MH|FT-(?:01|05|10|50)MH[I]?)$/.test(model);
    var pdfLabel = familyReference
      ? (isZh ? '下载原厂系列参考规格书（PDF）' : 'Download Manufacturer Family Datasheet (PDF)')
      : (isZh ? '下载原厂规格书（PDF）' : 'Download Manufacturer Datasheet (PDF)');

    // Build spec rows
    var specItems = [];
    if (product.polarity && product.polarity !== 'Transceiver') specItems.push({ label: '极性或类型（原厂）', labelEn: 'Polarity / type (manufacturer)', value: product.polarity });
    if (product.orientation) specItems.push({ label: '封装方向（原厂）', labelEn: 'Orientation (manufacturer)', value: product.orientation });
    if (product.rateText)   specItems.push({ label: '数据速率', labelEn: 'Data Rate', value: product.rateText });
    if (product.wavelength) specItems.push({ label: '波长', labelEn: 'Wavelength', value: product.wavelength });
    if (product.distance)   specItems.push({ label: '传输距离', labelEn: 'Distance', value: product.distance });
    if (product.interface)  specItems.push({ label: '接口类型', labelEn: 'Interface', value: product.interface });
    if (product.temp)      specItems.push({ label: '工作温度', labelEn: 'Temp Range', value: product.temp });
    if (product.supply) specItems.push({ label: '供电电压', labelEn: 'Supply Voltage', value: product.supply });
    if (product.fiber)     specItems.push({ label: '光纤类型', labelEn: 'Fiber Type', value: product.fiber });

    var specsHtml = specItems.map(function(s) {
      return '<div class="detail-spec-item">'
        + '<span class="detail-spec-label">' + (isZh ? s.label : s.labelEn) + '</span>'
        + '<span class="detail-spec-value">' + s.value + '</span>'
        + '</div>';
    }).join('');

    // Features & applications
    var features = (isZh ? product.features : product.featuresEn) || [];
    var apps = (isZh ? product.applications : product.applicationsEn) || [];
    var featuresHtml = features.map(function(f) { return '<li>' + f + '</li>'; }).join('');
    var appsHtml = apps.map(function(a) { return '<li>' + a + '</li>'; }).join('');

    var orderingHtml = product.ordering ? '<section class="detail-ordering"><h3>' + (isZh ? '可订购型号与输出逻辑' : 'Ordering Options and Output Logic') + '</h3><div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse"><thead><tr><th>' + (isZh ? '型号' : 'Part Number') + '</th><th>' + (isZh ? '封装方向' : 'Package Orientation') + '</th><th>' + (isZh ? '输出逻辑' : 'Output Logic') + '</th></tr></thead><tbody>' + product.ordering.map(function (o) { return '<tr><td style="padding:8px;border-bottom:1px solid #dde4ec"><code>' + o.sku + '</code></td><td>' + (isZh ? o.orientation : o.orientationEn) + '</td><td>' + (o.inverting ? (isZh ? '反相' : 'Inverting') : (isZh ? '非反相' : 'Non-inverting')) + '</td></tr>'; }).join('') + '</tbody></table></div></section>' : '';

    // Breadcrumb (EN pages need ../ prefix)
    var breadcrumbHtml = ''
      + '<a href="' + '' + 'index.html">' + (isZh ? '首页' : 'Home') + '</a>'
      + '<span class="breadcrumb-sep">›</span>'
      + '<a href="' + '' + 'product-index.html' + (isZh ? '?lang=zh' : '?lang=en') + '">' + (isZh ? '产品中心' : 'Products') + '</a>'
      + '<span class="breadcrumb-sep">›</span>'
      + '<a href="' + '' + 'product-index.html?series=' + product.series + (isZh ? '&lang=zh' : '&lang=en') + '">' + (isZh ? product.seriesName : product.seriesNameEn) + '</a>'
      + '<span class="breadcrumb-sep">›</span>'
      + '<span>' + model + '</span>';

    // PDF section
    var pdfSectionHtml = '';
    if (/^https:\/\//.test(pdfPath)) {
      pdfSectionHtml = '<div class="pdf-download-bar"><a id="pdf-download-link" class="btn btn-red" href="' + escHtml(pdfPath)
        + '" target="_blank" rel="noopener">' + (product.guide ? (isZh ? '查看原厂评估板指南（PDF）' : 'Manufacturer Evaluation Board Guide (PDF)') : pdfLabel) + '</a></div>';
    } else if (pdfPath) {
      pdfSectionHtml = ''
        + '<div class="spec-preview">'
        +   '<iframe id="pdf-preview-frame" src="' + pdfPath + '" width="100%" height="560" frameborder="0" title="' + (isZh ? 'PDF规格书预览' : 'PDF datasheet preview') + '"></iframe>'
        + '</div>'
        + (product.datasheetNote ? '<div class="pdf-share-note">⚠️ ' + (isZh ? product.datasheetNote.zh : product.datasheetNote.en) + '</div>' : '')
        + '<div class="pdf-download-bar">'
        +   '<a id="pdf-download-link" href="' + pdfPath + '" download class="btn btn-red" style="flex:1;justify-content:center;">'
        +     '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
        +     pdfLabel
        +   '</a>'
        + '</div>';
    } else {
      pdfSectionHtml = ''
        + '<div class="spec-preview-placeholder" style="height:auto;">'
        +   '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>'
        +   '<p>' + (isZh ? '请向上海芯聚索取与此料号匹配的原厂规格书。' : 'Ask SIMACITY for the manufacturer datasheet for this part.') + '</p>'
        +   '<a href="' + datasheetLink + '" class="btn btn-outline" style="font-size:.82rem;padding:10px 20px;">'
        +     (isZh ? '索取原厂规格书' : 'Request Manufacturer Datasheet')
        +   '</a>'
        + '</div>';
    }

    // Full layout HTML
    var layoutHtml = ''
      + '<div class="detail-main">'
      +   '<div class="breadcrumb" style="margin-bottom:24px;">' + breadcrumbHtml + '</div>'
      +   '<h1 style="font-family:var(--font-heading);font-size:2rem;font-weight:700;color:var(--navy);margin-bottom:12px;line-height:1.2;">' + heading + '</h1>'
      +   '<p class="detail-desc">' + (isZh ? 'Firecomms（飞尔康）是产品品牌，上海芯聚提供本地选型、原厂规格书、样品申请和询价支持。' : 'Firecomms is the product brand. Shanghai SIMACITY provides local support with part selection, manufacturer datasheets, sample requests and quotes.') + '</p>'
      +   (function () {
            var sk = unconfirmedVariant ? [] : (product.skus || (product.datasheetModels || []).filter(function (part) { return !part.includes('x'); }));
            if (!sk.length) return '';
            return '<div class="detail-skus"><span class="detail-skus-label">' +
              (isZh ? '可订购型号' : 'Orderable SKUs') + '</span>' +
              sk.map(function (s) { return '<a href="' + modelPageHref(isZh, s) + '"><code class="fc-code">' + s + '</code></a>'; }).join('') +
              '</div>';
          })()
      +   '<div class="detail-meta">'
      +     '<span class="prod-badge ' + meta.badgeClass + '">' + (isZh ? product.seriesName : product.seriesNameEn) + '</span>'
      +     '<span class="model-status ' + statusClass + '">' + (isZh ? product.statusText : product.statusTextEn) + '</span>'
      +   '</div>'
      +   (specsHtml ? '<div class="detail-specs-grid">' + specsHtml + '</div>'
        + '<p class="detail-spec-conditions">' + (isZh ? '目录参数供初步筛选。速率与距离需结合光纤类型、对端器件和测试条件，设计前请核对相应料号的原厂规格书。'
          : 'Use these catalog values for screening. Rate and reach depend on the fiber, far-end device and test conditions. Check the manufacturer datasheet for the exact part before designing it in.') + '</p>' : '')
      +   (familyReference ? '<p class="detail-spec-conditions">' + (isZh
        ? '此网址使用站内历史索引名。选型和订购请使用原厂系列规格书的完整料号。'
        : 'This URL uses the site’s legacy index name. Use the full part number in the manufacturer’s family datasheet when selecting and ordering.') + '</p>' : '')
      +   '<div class="detail-desc" id="detail-desc">' + (isZh ? product.desc : product.descEn)
      +   (product.manufacturerSource ? ' <a href="' + escHtml(product.manufacturerSource) + '" target="_blank" rel="noopener">' + (isZh ? '原厂目录' : 'Manufacturer Catalog') + '</a>' : '') + '</div>'
      +   orderingHtml
      +   (featuresHtml ? '<div class="detail-features">'
      +     '<h3>' + (isZh ? '产品特点' : 'Key Features') + '</h3>'
      +     '<ul id="detail-features">' + featuresHtml + '</ul>'
      +   '</div>' : '')
      +   (appsHtml ? '<div class="detail-applications">'
      +     '<h3>' + (isZh ? '典型应用' : 'Typical Applications') + '</h3>'
      +     '<ul id="detail-applications">' + appsHtml + '</ul>'
      +   '</div>' : '')
      + '</div>'
      + '<aside class="detail-sidebar">'
      +   pdfSectionHtml
      +   '<section class="contact-mini">'
      +     '<h4>' + (isZh ? '这个型号适合我的链路吗？' : 'Will this part work in my link?') + '</h4>'
      +     '<p>' + (isZh
        ? '如果你在评估 ' + model + '，请告诉上海芯聚目标速率、光纤类型、链路长度以及另一端的收发器型号。芯聚可协助对照原厂规格书，核对接口和链路条件；需要上板验证时，也可协助申请样品或询价。'
        : 'Evaluating ' + model + '? Share the target data rate, fiber type, link length and far-end transceiver part number. SIMACITY can check the interface and link conditions against the manufacturer datasheet and help with sample requests or quotes for board validation.') + '</p>'
      +     comparisonHtml
      +   '</section>'
      +   '<div class="detail-actions">'
      +     '<a href="' + escHtml(selectionLink) + '" class="btn btn-primary" id="contact-form-link">'
      +       '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
      +       (isZh ? '咨询 ' + model + ' 选型' : 'Ask SIMACITY about ' + model)
      +     '</a>'
      +     '<a href="tel:+862162271972" class="btn btn-outline">'
      +       '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.4a16 16 0 0 0 6 6l.85-.85a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.7 16.92z"/></svg>'
      +       (isZh ? '电话咨询：+86 21 6227 1972' : 'Call: +86 21 6227 1972')
      +     '</a>'
      +   '</div>'
      +   '<div class="contact-mini">'
      +     '<p style="font-size:.78rem;color:var(--mid-gray);margin-bottom:8px;">' + (isZh ? '📍 技术支持与商务咨询' : '📍 Technical & Sales Support') + '</p>'
      +     '<p style="font-size:.82rem;color:var(--navy);font-weight:600;">' + (isZh ? '上海芯聚电子科技有限公司' : 'Shanghai SIMACITY Technology Co., Ltd.') + '</p>'
      +     '<p style="font-size:.78rem;color:var(--text-body);margin-top:4px;">' + (isZh ? '周一至周五 9:00-18:00' : 'Mon–Fri 9:00–18:00') + '</p>'
      +   '</div>'
      + '</aside>';

    // Inject into container
    var container = document.getElementById('detail-container');
    if (container) container.innerHTML = layoutHtml;
    var floatingInquiry = document.querySelector('.floating-contact a.fc-btn-chat');
    if (floatingInquiry) floatingInquiry.href = selectionLink;

    // Also update page title
    document.title = heading + (isZh ? ' | Firecomms中国' : ' | Firecomms China');
    if (document.head) {
      var canonical = document.createElement('link');
      canonical.rel = 'canonical';
      canonical.href = 'https://firecomms-cn.com' + modelPageHref(isZh, model);
      document.head.appendChild(canonical);
    }
  }
  function showNotFound(lang) {
    var detailMain = document.getElementById('detail-container');
    if (detailMain) {
      detailMain.innerHTML =
        '<div class="empty-state" style="padding:80px 0;">' +
        '<div class="empty-state-icon"><svg viewBox="0 0 24 24"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg></div>' +
        '<h1>' + (lang === 'en' ? 'Product Not Found' : '未找到该产品') + '</h1>' +
        '<p>' + (lang === 'en' ? 'The requested model does not exist. Please check the model number.' : '请求的产品型号不存在，请检查型号是否正确。') + '</p>' +
        '<br><a href="' + '' + 'product-index.html" class="btn btn-primary">' + (lang === 'en' ? 'Back to Products' : '返回产品中心') + '</a>' +
        '</div>';
    }
  }

  /* =============================================================
     9. CONTACT FORM (contact.html)
     ============================================================= */
  function initContactForm() {
    var form = document.getElementById('contact-form-inner') || document.getElementById('contact-form');
    if (!form) return;

    var params = new URLSearchParams(window.location.search);
    [['model', 'f-product'], ['topic', 'f-topic']].forEach(function (field) {
      var input = document.getElementById(field[1]);
      if (input) input.defaultValue = (params.get(field[0]) || '').trim().slice(0, input.maxLength);
    });

    var messageInput = document.getElementById('f-message');

    function showError(inputId, msg) {
      var input = document.getElementById(inputId);
      var err = document.getElementById(inputId + '-error');
      if (input) input.classList.add('error');
      if (err) { err.textContent = msg; err.classList.remove('show'); void err.offsetWidth; err.classList.add('show'); }
    }

    function clearError(inputId) {
      var input = document.getElementById(inputId);
      var err = document.getElementById(inputId + '-error');
      if (input) input.classList.remove('error');
      if (err) { err.textContent = ''; err.classList.remove('show'); }
    }

    function validateEmail(v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    }

    function validatePhone(v) {
      if (!v) return true; // optional
      return /^[\d\s\-\+\(\)\.]{7,20}$/.test(v);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hasError = false;
      clearError(messageInput.id);
      clearError('f-email');
      clearError('f-phone');
      var message = messageInput.value.trim();
      if (!message) {
        showError(messageInput.id, '请补充工况、数量或样品需求 / Enter operating conditions, quantity or sample needs');
        hasError = true;
      }

      var emailVal = (document.getElementById('f-email') || {}).value.trim();
      if (emailVal && !validateEmail(emailVal)) {
        showError('f-email', '邮箱格式不正确 / Invalid email format');
        hasError = true;
      }

      var phoneVal = (document.getElementById('f-phone') || {}).value.trim();
      if (phoneVal && !validatePhone(phoneVal)) {
        showError('f-phone', '电话格式不正确 / Invalid phone format');
        hasError = true;
      }

      if (hasError) return;

      // Build mailto
      var name    = (document.getElementById('f-name') || {}).value.trim();
      var company = (document.getElementById('f-company') || {}).value.trim();
      var product = (document.getElementById('f-product') || {}).value.trim();
      var qtype   = document.getElementById('f-qtype').value;
      var topic   = document.getElementById('f-topic').value.trim();

      var subject = encodeURIComponent(
        '[Firecomms China] ' + ([product, topic || qtype, name].filter(Boolean).join(' · ') || 'Inquiry')
      );

      var body = [
        name && '姓名 / Name: ' + name,
        company && '公司 / Company: ' + company,
        phoneVal && '电话 / Phone: ' + phoneVal,
        emailVal && '邮箱 / Email: ' + emailVal,
        qtype && '需求类型 / Query Type: ' + qtype,
        product && '产品型号 / Product: ' + product,
        topic && '咨询事项 / Topic: ' + topic,
        '留言 / Message:\n' + message
      ].filter(Boolean).join('\n');

      var mailtoLink = 'mailto:firecomms@simacity.com.cn?subject=' + subject + '&body=' + encodeURIComponent(body);
      var success = document.getElementById('form-success');
      if (success) {
        success.classList.add('show');
        setTimeout(function () { success.classList.remove('show'); }, 6000);
      }
      window.location.href = mailtoLink;
    });

    // Live clear errors
    messageInput.addEventListener('input', function () { clearError(messageInput.id); });

    var emailEl = document.getElementById('f-email');
    emailEl.addEventListener('input', function () { clearError('f-email'); });
    var phoneEl = document.getElementById('f-phone');
    if (phoneEl) phoneEl.addEventListener('input', function () { clearError('f-phone'); });
  }

  /* =============================================================
     10. BACK TO TOP
     ============================================================= */
  function initBackToTop() {
    var btt = document.querySelector('.back-to-top');
    if (!btt) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        btt.classList.add('visible');
      } else {
        btt.classList.remove('visible');
      }
    }, { passive: true });

    btt.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =============================================================
     11. FOOTER YEAR
     ============================================================= */
  function initFooterYear() {
    var yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  /* =============================================================
     12. FLOATING CONTACT
     ============================================================= */
  function initFloatingContact() {
    var fc = document.querySelector('.floating-contact');
    if (!fc) return;

    // Chat button
    var chatBtn = fc.querySelector('.fc-chat');
    if (chatBtn) {
      chatBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = 'contact.html#contact-form';
      });
    }

    // Phone button
    var phoneBtn = fc.querySelector('.fc-phone');
    if (phoneBtn) {
      phoneBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = 'tel:+862162271972';
      });
    }

    // Email button
    var emailBtn = fc.querySelector('.fc-email');
    if (emailBtn) {
      emailBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = 'mailto:firecomms@simacity.com.cn';
      });
    }

    // WeChat button — toggle panel
    var wechatBtn = fc.querySelector('.fc-btn-wechat')
      || fc.querySelector('.fc-wechat')
      || document.getElementById('fc-wechat-btn')
      || fc.querySelector('a[title="企业微信"]')
      || fc.querySelector('a[title="WeChat"]');
    var wechatPanel = fc.querySelector('.fc-wechat-panel') || document.getElementById('fc-wechat-panel');
    if (wechatBtn && wechatPanel) {
      wechatBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        wechatPanel.classList.toggle('show');
      });

      // Close panel when clicking elsewhere
      document.addEventListener('click', function (e) {
        if (!fc.contains(e.target)) {
          wechatPanel.classList.remove('show');
        }
      });
    }
  }

  /* =============================================================
     13. ACTIVE NAV HIGHLIGHT
     ============================================================= */
  function initActiveNav() {
    var curPage = window.location.pathname.split('/').pop() || 'index.html';
    var navLinks = document.querySelectorAll('.nav-link, .mobile-menu a');
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href') || '';
      var isMatch = (
        (curPage === href) ||
        (curPage === '' && href === 'index.html') ||
        (curPage === 'index.html' && href === 'index.html')
      );
      if (isMatch) {
        var parent = link.closest('.nav-item');
        if (parent) parent.classList.add('active');
        link.classList.add('active');
      }
    });
  }

  /* =============================================================
     13b. NEWS MODAL (About page)
     ============================================================= */
  function initNewsModal() {
    var triggers = document.querySelectorAll('[data-news]');
    var modal = document.getElementById('news-modal');
    if (!triggers.length || !modal) return;
    var body = modal.querySelector('.news-modal-body');
    var closeBtn = modal.querySelector('.news-modal-close');
    var overlay = modal.querySelector('.news-modal-overlay');

    function openModal(id) {
      var src = document.getElementById('news-detail-' + id);
      if (!src || !body) return;
      body.innerHTML = src.innerHTML;
      modal.classList.add('show');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeModal() {
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (body) body.innerHTML = '';
    }

    triggers.forEach(function (t) {
      t.addEventListener('click', function (e) {
        e.preventDefault();
        openModal(t.getAttribute('data-news'));
      });
    });
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (overlay) overlay.addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
    });
  }

  /* =============================================================
     14. UTILITY — Debounce
     ============================================================= */
  function debounce(fn, delay) {
    var timer;
    return function () {
      var args = arguments;
      var ctx = this;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(ctx, args); }, delay);
    };
  }

  /* =============================================================
     15. UTILITY — Escape HTML
     ============================================================= */
  function escHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* =============================================================
     16. CROSS REFERENCE PAGE — Avago Search
     ============================================================= */
  function initCrossRef() {
    var searchInput = document.getElementById('cross-ref-search');
    var clearBtn    = document.getElementById('cross-ref-clear');
    var chips       = document.querySelectorAll('#cross-ref-chips .chip');
    var rows        = document.querySelectorAll('#cross-ref-table tbody tr');
    var countEl     = document.getElementById('cross-ref-count');
    var emptyEl    = document.getElementById('cross-ref-empty');

    if (!searchInput || !rows.length) return;

    var isZh = !/^\/en(?:\/|$)/.test(window.location.pathname);
    rows.forEach(function (row) {
      var original = row.querySelector('.avago-code').textContent.trim();
      var candidateCode = row.querySelector('.fc-code');
      var candidate = candidateCode.textContent.trim();
      var detailsLink = candidateCode.closest('a');
      if (detailsLink && findProduct(candidate)) detailsLink.href = modelPageHref(isZh, candidate);
      var ask = document.createElement('a');
      ask.className = 'btn btn-outline btn-xs';
      ask.href = contactHref(isZh, [original, candidate], isZh ? '替代核对：引脚、极性与链路条件' : 'Replacement review: pinout, polarity and link conditions');
      ask.textContent = isZh ? '请芯聚核对这组型号' : 'Ask SIMACITY to check this pair';
      ask.setAttribute('aria-label', ask.textContent + ' (' + original + ' / ' + candidate + ')');
      row.insertCell().appendChild(ask);
    });

    function doFilter() {
      var query    = searchInput.value.trim().toLowerCase();
      var activeSeries = document.querySelector('#cross-ref-chips .chip.active');
      var series   = activeSeries ? activeSeries.dataset.series : 'all';
      var visible  = 0;

      clearBtn.style.display = query ? 'block' : 'none';

      rows.forEach(function (row) {
        var rowSeries = row.dataset.series || '';
        var rowKw     = (row.dataset.kw || '').toLowerCase();
        var rowText   = row.textContent.toLowerCase();
        var matchKw   = !query || rowKw.includes(query) || rowText.includes(query);
        var matchSer  = series === 'all' || rowSeries === series;

        if (matchKw && matchSer) {
          row.style.display = '';
          visible++;
        } else {
          row.style.display = 'none';
        }
      });

      if (countEl) countEl.textContent = visible + ' ' + (countEl.dataset.unit || 'results');
      if (emptyEl) emptyEl.style.display = visible === 0 ? 'block' : 'none';
    }

    searchInput.addEventListener('input', doFilter);

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        searchInput.value = '';
        doFilter();
        searchInput.focus();
      });
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        doFilter();
      });
    });

    // Auto-focus if URL has query param
    var params = new URLSearchParams(window.location.search);
    var q = params.get('q');
    if (q) {
      searchInput.value = q;
      doFilter();
    }
  }

})();
