---
title: 千兆采集板怎么改塑料光纤？Firecomms FB01GKAR 与 KD1053 接法指南
date: 2026-12-09T14:30:00.000+08:00
description: 已有千兆 RJ45 网口的采集板，可从板外评估铜口转 POF。若能修改 PCB，则从 MAC 或交换芯片侧检查 RGMII、SGMII
  等接口，再设计 KD1053 与 Firecomms FB01GKAR 的连接。本文说明哪些部分可以沿用，以及差分走线、供电、RSSI
  和对端光口要核对什么。
draft: false
title_en: "Converting a Gigabit Acquisition Board to POF: Firecomms FB01GKAR and
  KD1053 Interface Guide"
description_en: An acquisition board with a finished Gigabit RJ45 port can use
  an external copper-to-POF conversion stage. A board redesign can use a
  compatible MAC or switch interface with the KD1053 PHY and Firecomms FB01GKAR.
  This guide covers host interfaces, optical front-end routing, power, RSSI, and
  peer-port verification.
body_en: >-
  To convert a Gigabit acquisition board to plastic optical fiber (POF), first
  identify the interface you can access. A finished RJ45 port calls for external
  media conversion and lets you retain the acquisition board. If you can
  redesign the PCB, evaluate a KD1053 PHY connected to the board’s MAC or switch
  interface, with the Firecomms FB01GKAR as the optical transceiver. The
  FB01GKAR connects to the KD1053 optical front-end signals.




  1 | How do you connect a finished RJ45 board or a board you can redesign?




  If the finished board exposes only RJ45, keep its copper port and use external equipment to convert between copper Ethernet and the target POF physical layer. The remote end needs a compatible POF port or a conversion stage back to an interface supported by the aggregation equipment. Check that the converter explicitly supports the required POF physical layer and rate.




  If you can redesign the board, identify the interface between the controller or switch and the existing copper PHY. The Gigabit-mode diagram on p. 1 of the KD1053 product brief shows RGMII and SGMII/1000BASE-X interface paths. Reusing the existing MAC depends on mode support, electrical levels, clocking, and management configuration. If the MAC and copper PHY are integrated in one chip, check whether it exposes a usable external host interface.




  \[Read the KDPOF KD1053 product brief v2.0, p. 1, for the Gigabit-mode block diagram](https://kdpof.com/wp-content/uploads/2016/03/br018__KD1053_Product_Brochure__v2_0.pdf#page=1)




  2 | Which circuits change between the KD1053 and FB01GKAR?




  Follow the signal path from the controller or switch to the KD1053, then to the FB01GKAR and POF. Figure 2 on p. 2 of the Firecomms Revision Orig datasheet shows the KD1053-to-FB01GKAR reference circuit.




  Differential data. Match the KD1053 OFE_TX and OFE_RX pairs to the FB01GKAR TD and RD pairs. Verify direction, polarity, and impedance against the reference circuit. Redesign the former copper PHY-to-magnetics portion of the board for the optical front end.




  Power and grounding. The FB01GKAR uses a nominal 3.3 V supply. Follow the reference circuit for supply filtering, local decoupling, and shield grounding. Check that the PCB and enclosure leave room to insert, secure, and route the OptoLock fiber.




  RSSI monitoring. Firecomms routes the FB01GKAR RSSI output to the KD1053 OFE_IMON input. During bring-up, check this monitoring path alongside PHY link status, packet loss, and error counters.




  \[Read the Firecomms FB01GKAR datasheet, Revision Orig, p. 2, Figure 2, and p. 3 for RSSI](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=2)




  3 | Can the existing acquisition software be reused once the optical link comes up?




  If Ethernet and the application protocol stay the same, evaluate reuse of the existing data format and acquisition software. An onboard PHY change may require updates to initialization, speed settings, and link-state reporting. With an external converter, check that the original equipment reconnects and resumes uploads after the remote link is interrupted.




  Validate sustained throughput, burst upload time, and recovery using the actual waveform data. The peer port must support the same POF physical layer. Table 2 on p. 1 of the Firecomms datasheet lists 40 m at 1 Gbps and 100 m at 100 Mbps over step-index POF, subject to installation conditions and operating rate. Qualify the installed cable at the project’s target rate.




  \[See IEEE 802.3bv Gigabit Ethernet over plastic optical fiber](https://www.ieee802.org/3/bv/index.html)




  \[See Firecomms FB01GKAR Revision Orig, p. 1, Table 2, for rates and link lengths](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=1)




  \[Search part numbers on Firecomms China](https://firecomms-cn.com/en/product-index.html)




  \[Contact Shanghai SIMACITY to evaluate an FB01GKAR acquisition-board retrofit](https://firecomms-cn.com/en/contact.html). Include the existing MAC, switch, or PHY part number, accessible interfaces, target cable length, and peer equipment model.[firecomms-fb01gkar-gigabit-acquisition-board-pof-retrofit](firecomms-fb01gkar-gigabit-acquisition-board-pof-retrofit)
---
千兆采集板改用塑料光纤（POF），先确认手里能用的是成品板的 RJ45 口，还是板内可重新布线的 MAC 或交换芯片接口。前一种从板外做介质转换，保留原采集板。后一种可评估在板上接入 KD1053 PHY，再由 Firecomms FB01GKAR 完成光电收发。FB01GKAR 定位在 PHY 的光前端，直接配接的是 KD1053 的光前端信号。



1｜旧板只有 RJ45，和能修改 PCB，分别怎么接？



如果采集板是成品，只引出了 RJ45，可保留现有铜口，用外部设备在铜以太网与目标 POF 物理层之间转换。对端需要配置匹配的 POF 光口，或再转回汇聚设备支持的以太网接口。选转换设备时，要确认它明确支持目标 POF 物理层，而不是只核对产品标称的千兆速率。



如果可以修改采集板，先查看主控或交换芯片与现有铜口 PHY 之间的接口。KD1053 原厂产品简报第 1 页的千兆模式框图列出了 RGMII、SGMII／1000BASE-X 接口路径。能否沿用原 MAC，取决于两端支持的接口模式、电平、时钟和管理配置。若原方案把 MAC 和铜口 PHY 集成在同一芯片里，还要确认有没有可用的外部主机接口。



\[查看 KDPOF KD1053 原厂产品简报 v2.0，第 1 页千兆模式框图](https://kdpof.com/wp-content/uploads/2016/03/br018__KD1053_Product_Brochure__v2_0.pdf#page=1)



2｜从 KD1053 到 FB01GKAR，PCB 上要改哪些电路？



板级信号路径可按「主控或交换芯片 → KD1053 → FB01GKAR → POF」核对。Firecomms 规格书初版（Revision Orig）第 2 页图 2 给出了 KD1053 光前端与 FB01GKAR 的连接示例。



差分数据。按参考电路对照 KD1053 的 OFE_TX、OFE_RX 与 FB01GKAR 的 TD、RD 差分对，核对方向、正负极性和阻抗。原铜口 PHY 到网口变压器的布线属于原铜介质接口，这部分要按 POF 光前端重画。



供电与接地。FB01GKAR 标称供电为 3.3 V。按参考电路核对供电滤波、近端去耦和屏蔽接地，并确认 PCB 与机壳给 OptoLock 留出了线束插入、固定和弯曲的空间。



RSSI 回读。原厂参考电路将 FB01GKAR 的 RSSI 接到 KD1053 的 OFE_IMON。台架调试时，可把该测量路径与 PHY 的建链状态、实际丢包和错误计数一起检查。



\[查看 Firecomms FB01GKAR 规格书 Revision Orig，第 2 页图 2 和第 3 页 RSSI 说明](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=2)



3｜光口能建链后，原有采集通信软件还能沿用吗？



如果上层仍使用相同的以太网与应用协议，原数据帧格式和采集程序可以评估沿用。板载换 PHY 时，仍要检查驱动是否需要更新 PHY 初始化、速率配置和链路状态读取。板外转换时，重点验证原设备在对端断开和恢复后，是否能按预期重连并继续上传。



最后用实际波形数据测持续吞吐、成批上传时间和掉线恢复。对端也要匹配所用 POF 物理层。Firecomms 第 1 页表 2 给出的阶跃型 POF 应用距离为 1 Gbps 时 40 米、100 Mbps 时 100 米，具体距离取决于安装与工作速率。项目若要求千兆，按实际装机线束和目标速率验收。



\[查看 IEEE 802.3bv 千兆塑料光纤以太网资料](https://www.ieee802.org/3/bv/index.html)



\[查看 Firecomms FB01GKAR Revision Orig，第 1 页表 2 的速率与距离条件](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=1)



\[查看飞尔康中国站产品型号检索](https://firecomms-cn.com/product-index.html)



\[联系上海芯聚电子评估采集板的 FB01GKAR 光纤改造](https://firecomms-cn.com/contact.html)。可提供现有 MAC、交换芯片或 PHY 型号、可用接口、目标线长及对端设备型号。[firecomms-fb01gkar-gigabit-acquisition-board-pof-retrofit](firecomms-fb01gkar-gigabit-acquisition-board-pof-retrofit)
