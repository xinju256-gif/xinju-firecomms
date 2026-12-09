---
title: Firecomms FB01GKAR 可以用在哪些地方？源表、ATE 与工业相机的千兆塑料光纤选型指南
date: 2026-12-09T15:44:00.000+08:00
description: Firecomms FB01GKAR 是一款 OptoLock 塑料光纤以太网收发器，搭配 KD1053
  PHY，可用于家庭或办公网络，也可评估源表与主控通信、SiC 双脉冲波形上传、ATE
  多工位汇聚、工业相机和医疗终端的数据回传。本文按设备拆解可用链路，并说明百兆与千兆的选择、参考距离、温度和接口条件。
draft: false
title_en: Where Can Firecomms FB01GKAR Be Used? Gigabit POF for SMUs, ATE and
  Industrial Cameras
description_en: Firecomms FB01GKAR is an OptoLock plastic optical fiber Ethernet
  transceiver that pairs with the KD1053 PHY. This guide covers home and office
  networking and explains how to evaluate the device for SMU links, SiC
  double-pulse waveform uploads, multi-site ATE, industrial cameras, and medical
  terminal data. It also covers Fast Ethernet versus Gigabit speeds, reach,
  temperature, and interface requirements.
body_en: >-
  Firecomms FB01GKAR is designed for point-to-point Ethernet over plastic
  optical fiber. Firecomms lists home and office data communications as
  applications. In test and measurement equipment, engineers can also evaluate
  it for links from floating SMU front ends to controllers, SiC or IGBT
  double-pulse acquisition boards to analysis hosts, and ATE test heads to
  aggregation units. Other candidates include data links for industrial cameras,
  medical terminals, and power test benches. The common requirements are a need
  for 100 Mbps or 1 Gbps Ethernet, compatible POF interfaces at both ends, and
  an installed route and operating temperature within the design limits.




  1 What is the FB01GKAR, and how far can it reach at each speed?




  The FB01GKAR is a Firecomms OptoLock fiber optic transceiver with an integrated transmitter and receiver. It uses a 650 nm RCLED and accepts 2.2 mm jacketed plastic optical fiber (POF) for direct termination. The nominal supply is 3.3 V, and the operating air temperature range is −20 °C to +60 °C.




  The manufacturer lists reference distances of 40 m at 1 Gbps and 100 m at 100 Mbps over step-index POF. Usable distance depends on the installation and data rate. Gigabit mode requires the KD1053 PHY for multilevel encoding. Firecomms also documents operation with the same PHY at 100 Mbps.




  \[FB01GKAR datasheet, Revision Orig, p. 1, data rates, fiber and link distances](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=1)




  \[Datasheet pp. 2–3, KD1053 reference circuit and Gigabit mode](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=2)




  \[Datasheet p. 5, supply and RSSI electrical characteristics](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=5)




  2 Where does POF fit in a high-voltage SMU or precision acquisition system?




  A source measure unit (SMU) can source and measure voltage or current at a floating front end, then send digitized readings to its controller. The link between the front end and controller can carry range and bias commands in one direction and readings, status, or sampled waveforms in the other.




  For infrequent leakage readings and a few commands, estimate the data volume and consider a low-speed serial optical link. For multichannel raw samples or equipment already built around Ethernet, evaluate the FB01GKAR with the KD1053. The fiber removes the conductive path along that signal cable. System isolation also depends on the front-end power supply, other connections across the boundary, and the layout.




  3 Is 100 Mbps enough to upload SiC or IGBT double-pulse waveforms?




  The link from the digital acquisition board to the analysis host is a candidate for POF Ethernet. Multiply the sample count per channel by the stored bytes per sample and the number of channels. Divide that payload by the upload deadline, then allow for protocol overhead, concurrent traffic, and retransmissions.




  For example, four channels with 100,000 samples each at two bytes per sample produce 800,000 bytes per capture. A 50 ms upload deadline calls for 128 Mbps of waveform payload alone, above the nominal rate of a 100 Mbps link. Evaluate Gigabit Ethernet in this case, and verify trigger timing separately from waveform upload throughput under real operating conditions.




  4 Why can multi-site ATE slow down even when every individual link is fast enough?




  In automatic test equipment (ATE), removable test heads, acquisition modules, or independent measurement channels can connect to a rack controller over point-to-point optical links. Calculate peak throughput per station and the aggregate throughput and buffering needed when several stations upload together. The aggregation switch port or host storage can become the bottleneck even when each station link performs as expected.




  For frequently swapped test heads, check cable retention, bends, end-face preparation, and link quality after retermination. The FB01GKAR RSSI output can help track changes in received optical power alongside error, packet loss, and reconnection records.




  5 Can a GigE Vision industrial camera send images over plastic optical fiber?




  The Ethernet segment between a camera and an inspection host is a candidate in applications such as area-scan inspection, line-scan inspection, and machine vision. For an existing RJ45 camera, start with a matched POF media-converter design. For a custom camera or acquisition board, consider integrating the KD1053 and FB01GKAR. USB3 Vision, Camera Link, and MIPI CSI-2 need appropriate bridging or acquisition hardware to put their data onto the Ethernet link.




  For example, an uncompressed 2048 × 1536, 8-bit monochrome stream at 30 frames per second generates about 755 Mbps of raw pixel data before protocol overhead. Measure sustained throughput, frame loss, and latency, and verify trigger timing separately.




  6 Which medical, accelerator, and laboratory terminal data can be carried over fiber?




  Start with a non-safety-critical link from a terminal to a control cabinet or data aggregation host, such as one carrying operating status, logs, or diagnostic data. Check the terminal interfaces, traffic volume, installed cable route, and power and grounding at both ends.




  Patient-connected equipment, radiation interlocks, and other safety-critical controls require their own system validation for isolation, timing, and fault response. The FB01GKAR datasheet covers the component and reference link. Equipment compliance requires separate validation evidence.




  7 Where can POF fit in power supply, motor drive, and burn-in test equipment?




  On power module and motor drive test benches, evaluate the link from the power-side acquisition board to the controller for voltage and current waveform uploads or diagnostic records. If the traffic consists of enable signals, triggers, or a few status words, use timing, jitter, and data volume to determine the interface requirements and whether Ethernet is needed.




  In burn-in systems and densely populated cabinets, measure the actual air temperature at the transceiver. If it exceeds +60 °C, evaluate placing the transceiver outside the chamber or in a cooler area, or choose a device with a suitable temperature rating. Long tests should also verify reconnection, buffering, and recovery of data collected during an outage.




  8 How do existing RJ45 or SFP devices connect in homes, offices, and equipment cabinets?




  A point-to-point POF link can be evaluated between two devices in a home or office, such as between a work area and a network equipment room. For cabinet-to-cabinet links, check the installed cable length, intermediate connections, and routing before choosing 100 Mbps or 1 Gbps.




  The FB01GKAR is a board-level optical transceiver. For existing RJ45 equipment, a compatible media-conversion endpoint can bridge copper Ethernet to POF Ethernet. For an SFP port, check the fiber medium, wavelength, and physical layer and select compatible conversion hardware. The same nominal Gigabit rate alone cannot establish optical interoperability.




  9 What information is needed for a design review?




  9.1 Identify the equipment and endpoints, such as a floating SMU front end and a controller, or a camera and an inspection host.




  9.2 Specify the interfaces at both ends and what can change on the board, such as RJ45, board-level Ethernet, custom LVDS, or UART.




  9.3 Provide typical and peak data volumes, upload deadlines, and trigger or synchronization timing requirements.




  9.4 List the installed fiber length, intermediate connections, reconnection frequency, and maximum air temperature at the transceiver.




  9.5 Define acceptance criteria, such as useful throughput, sustained packet loss rate, and recovery time, and specify any samples needed.




  See the \[FB01GKAR product page and datasheet](https://firecomms-cn.com/en/models/fb01gkar/). For an interface or cable-length review or to request samples, send your equipment and link requirements to \[SIMACITY Firecomms technical and sample support](https://firecomms-cn.com/en/contact.html).<https://firecomms-cn.com/en/articles/firecomms-fb01gkar-gigabit-pof-ethernet-applications/>
---
Firecomms FB01GKAR 可用于点对点塑料光纤以太网。原厂列出的应用是家庭或办公数据通信。在测试与测量设备中，也可以评估把它放在源表浮地前端与主控之间、SiC 或 IGBT 双脉冲采集板与分析主机之间、ATE 测试头与汇聚端之间，以及工业相机、医疗终端或电源测试台的数据回传段。共同的选型条件是，这一段链路需要百兆或千兆以太网，两端可以实现兼容的 POF 接口，并且实际线长和器件温度符合要求。



1 FB01GKAR 是什么？百兆和千兆分别能传多远？



FB01GKAR 是飞尔康 Firecomms 的 OptoLock 光纤收发器，集成发射与接收器件，采用 650 nm RCLED 光源，支持 2.2 mm 护套的塑料光纤（POF）直接端接。标称供电为 3.3 V，工作空气温度范围为 −20 °C 至 +60 °C。



按照原厂规格书，使用阶跃型塑料光纤时，1 Gbps 对应参考距离 40 m，100 Mbps 对应 100 m。实际可用长度随安装条件和速率变化。千兆模式需要 KD1053 PHY 完成多电平编码，原厂也给出了同一 PHY 的百兆配合方案。



\[FB01GKAR 原厂规格书 Revision Orig 第 1 页，速率、线材和参考距离](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=1)



\[原厂规格书第 2–3 页，KD1053 参考电路与千兆模式要求](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=2)



\[原厂规格书第 5 页，供电和 RSSI 电气特性](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=5)



2 高压源表和精密采集设备，哪一段适合用 POF？



源测量单元（SMU）可以在浮地测量前端完成电压或电流的输出与测量，再把数字化读数传给主控。可评估的光链路位于浮地前端和主控之间，负责下发量程、偏置等指令，也可以回传读数、状态或采样波形。



如果链路只传低频漏电读数和少量指令，先按数据量评估低速串行光链路。如果要上传多通道原始采样，或者设备内部已采用 Ethernet 架构，就可以评估 FB01GKAR + KD1053。光纤可移除这一段信号线上的导电路径，整机隔离仍要检查前端供电、其他跨域连接和布线。



3 SiC、IGBT 双脉冲测试，波形上传用百兆还是千兆？



可把 FB01GKAR 评估在数字采集板到分析主机之间，用于上传开关波形。算带宽时，把每通道采样点数、每点实际存储字节数和通道数相乘，得到每次测试的数据量，再除以允许的上传时间。还要留出协议开销、并发和重传余量。



例如，每次上传 4 个通道，每通道 100,000 点，每点 2 字节，共 800,000 字节。如果要求 50 ms 内传完，单是波形载荷就需要 128 Mbps，超过百兆链路的标称速率。这种情况下可以评估千兆，并在真实工况下分别验证触发时序和波形上传吞吐。



4 ATE 多工位测试和模块化采集，单路够用为什么汇聚后还会卡？



自动测试设备（ATE）可以评估从可拆卸测试头、各工位采集模块或独立测量通道到机架主控的点对点光链路。选型时分别计算单工位的峰值吞吐，以及多个工位同时上传时汇聚端的吞吐和缓存需求。每个工位的链路都跑得通，汇聚交换端口或主机写盘仍可能成为瓶颈。



如果测试头需要频繁换型，还要检查线束固定、弯曲、端面处理和重新端接后的链路质量。FB01GKAR 的 RSSI 输出可用于比较接收光功率的趋势，并与误码、丢包和重连记录一起分析。



5 GigE Vision 工业相机能用塑料光纤传图像吗？



可评估的链路是工业相机端到检测主机端的以太网段，例如面阵检测、线扫检测和机器视觉采集。已有 RJ45 接口的相机可从两端匹配的 POF 媒体转换架构入手。自研相机或采集板则可评估在板上集成 KD1053 和 FB01GKAR。对 USB3 Vision、Camera Link 或 MIPI CSI-2 接口，须先由相应的桥接或采集电路把数据送入以太网链路。



例如，2048 × 1536 像素、8 位灰度、30 帧/秒的未压缩图像，原始像素数据约为 755 Mbps，尚未计入协议开销。应实测持续吞吐、丢帧和延迟，并把触发信号的时序要求单独列入验证。



6 医疗终端、加速器和实验设备，哪些数据可以评估光纤回传？



可从终端设备到控制柜或数据汇聚端之间的非安全关键链路入手，例如运行状态、日志和诊断数据。先核对终端接口、数据量、机柜之间的实际布线路径，以及两端供电和接地。



如果涉及患者连接、辐射联锁或其他安全关键控制，需要按设备要求单独验证系统隔离、时延和故障响应。FB01GKAR 规格书提供的是器件及参考链路参数，整机合规需要独立的验证资料。



7 电源测试台、电机驱动台和老化机柜，哪些位置值得评估？



电源模块和电机驱动测试台可以评估功率侧采集板到控制主机之间的光链路，用于上传电压、电流波形和诊断记录。若只传使能、触发脉冲或少量状态字，先根据时延、抖动和数据量选择接口，再判断有无以太网需求。



在老化箱和高密度机柜内，要测器件安装点的实际空气温度。若安装点超过 +60 °C，应评估把光收发器布置在箱外或较冷区域，或选用温度范围符合要求的其他方案。长时间测试还应验证断链后重连、数据缓存和补传。



8 家庭、办公室和机柜之间，既有 RJ45 或 SFP 设备怎么接？



家庭和办公室可评估两台设备之间的点对点 POF 链路，例如工作区到网络设备间的短距连接。机柜间部署同样先核对实际走线长度、中间接点和光纤管理条件，再选百兆或千兆。



FB01GKAR 是板级光纤收发器。接现有 RJ45 网络设备时，可使用匹配的媒体转换端，把铜缆以太网转换到 POF 以太网。若对端是 SFP 光口，则要核对介质、波长和物理层，采用兼容的转换设备。相同的千兆速率本身无法判断光口是否互通。



9 提交选型需求时，需要准备哪些信息？



9.1 设备名称和链路两端，例如浮地 SMU 前端到主控，或工业相机到检测主机。



9.2 两端接口和可改板范围，例如 RJ45、板级 Ethernet 接口、自定义 LVDS 或 UART。



9.3 典型和峰值数据量、允许上传时间，以及触发或同步的时延要求。



9.4 实际光纤路由长度、接点数量、插拔频率和器件安装点最高空气温度。



9.5 验收条件，例如有效吞吐、持续运行丢包率、断链恢复时间和样品需求。



查看 \[FB01GKAR 型号页及规格书](https://firecomms-cn.com/models/fb01gkar/)。需要核对接口、线长或申请样品，可通过 \[上海芯聚电子 Firecomms 选型与样品咨询](https://firecomms-cn.com/contact.html) 提交设备和链路条件。<https://firecomms-cn.com/articles/firecomms-fb01gkar-gigabit-pof-ethernet-applications/>
