---
title: Firecomms FB01GKAR 跨机柜能传多远？40 米千兆 POF 的转接损耗与验收
date: 2026-12-09T15:08:00.000+08:00
description: Firecomms FB01GKAR 搭配 KD1053，在阶跃型 POF 上的原厂应用距离为千兆 40 米、百兆 100
  米。跨测试机柜选型时，应把实际走线、转接点、双向接收光功率和机内温度一起纳入评估。本文给出转接损耗和剩余收光余量的计算示例。
draft: false
title_en: How Far Can the Firecomms FB01GKAR Reach Between Cabinets? Gigabit POF
  Loss and Link Testing
description_en: Firecomms lists 40 m at 1 Gbps and 100 m at 100 Mbps over
  step-index POF for the FB01GKAR with the KD1053 PHY. For links between test
  cabinets, check actual routing, intermediate connections, received optical
  power in both directions, and local cabinet temperature. This guide includes a
  worked example for connection loss and remaining receive margin.
body_en: >-
  The Firecomms FB01GKAR and KD1053 PHY are candidates for links between test
  cabinets tens of meters apart. The manufacturer’s datasheet, Revision Orig,
  lists 40 m at 1 Gbps and 100 m at 100 Mbps over step-index plastic optical
  fiber (POF). Measure the complete installed route, then qualify intermediate
  connections, received optical power in both directions, and local temperature
  at the intended rate.




  1 | Why measure the installed cable when the cabinets are only tens of meters apart?




  Measure the complete route from transmitter to receiver, including the runs inside both cabinets, cable tray detours, and service slack. If the route uses a panel adapter or another intermediate connection, document it so you can compare a direct link with the final installed configuration.




  If the route approaches 40 m, test at 1 Gbps. If you are considering 100 Mbps to cover a longer route, verify that it still meets application throughput and per-upload deadlines.




  \[See Firecomms FB01GKAR Revision Orig, p. 1, Table 2, for distance and rate conditions](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=1)




  2 | How much receive margin remains after adding an intermediate connection?




  Table 7 on p. 5 lists an average received optical power range of −16 to 0 dBm for reliable link establishment under the stated test conditions. Use a measurement setup suited to the operating wavelength and POF. Measure average optical power at the end of the installed cable before it enters the receiver. Keep the transmitter, transmit mode, and test setup consistent.




  Suppose a direct cable measures −12.5 dBm and the installed cable measures −14.0 dBm after an intermediate connection is added. With other conditions held constant, the 1.5 dB difference estimates the added loss from that connection. The installed reading is 2.0 dB above the manufacturer’s −16 dBm link-establishment limit. Account for termination variation, temperature, and maintenance when deciding how much of that margin the design needs.




  These readings are a worked example. Measure both directions during acceptance testing. Check low-light margin on the longest route and the upper receiver input limit on the shortest. Close the cabinet doors and check for pinched cables or tight bends in the final routing.




  \[See Firecomms FB01GKAR Revision Orig, p. 5, Table 7, for the optical input range and test conditions](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=5)




  3 | Why test temperature and sustained traffic after the link comes up?




  The FB01GKAR specifies an operating air temperature range of −20 °C to +60 °C. With the doors closed and the equipment under representative load, measure the local air temperature near each transceiver. Firecomms also gives separate EMI shield temperature guidance in the notes to Table 5 on p. 3 and the enclosure design section on p. 7.




  Use the intended production traffic pattern at the installed temperature, supply, and cable conditions. Record link establishment, errors or packet loss during sustained traffic, and recovery time after reconnection. If the application involves long acquisition runs or bursts of waveform uploads, use the actual operating schedule for acceptance testing.




  \[See Firecomms FB01GKAR Revision Orig, p. 3, Table 5, and p. 7 for enclosure guidance](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=3)




  \[Search part numbers on Firecomms China](https://firecomms-cn.com/en/product-index.html)




  \[Contact Shanghai SIMACITY to evaluate an inter-cabinet FB01GKAR link](https://firecomms-cn.com/en/contact.html). Include the target rate, installed route length, number of intermediate connections, cable specifications, and local cabinet temperature.[firecomms-fb01gkar-inter-cabinet-pof-link-budget](firecomms-fb01gkar-inter-cabinet-pof-link-budget)
---
测试机柜之间几十米的链路，可以评估 Firecomms FB01GKAR 搭配 KD1053 PHY。原厂规格书初版（Revision Orig）列出的阶跃型塑料光纤（POF）应用距离为 1 Gbps 时 40 米、100 Mbps 时 100 米。选型时应按实际布线路径确定线长，并在目标速率下验证转接点、两方向的收光功率和机内温度。



1｜机柜间距只有几十米，为什么还要量实际走线？



用光纤从发射端到接收端的完整路径计算线长。两端柜内走线、线槽绕行和维护预留都要计入。若中间经过面板转接或接续，还应把这些位置记入测试配置，方便在直通链路和最终装机链路之间做对照。



接近 40 米时，应按 1 Gbps 实测。若考虑换成 100 Mbps 以覆盖更长的走线，还要核对应用吞吐和单次上传时限是否满足项目要求。



\[查看 Firecomms FB01GKAR 规格书 Revision Orig，第 1 页表 2 的线长与速率条件](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=1)



2｜加一个转接点后，怎么计算还剩多少收光余量？



原厂第 5 页表 7 列出的可靠建链平均接收光功率范围为 −16 至 0 dBm，适用条件见表注。用适配工作波长与 POF 的测量方式，在接收器前测实际线束末端的平均光功率。测量时固定发射器、发送模式和测试配置。



假设直通线束测得 −12.5 dBm，加转接点后的实际线束测得 −14.0 dBm。在其它条件保持一致时，两次读数相差 1.5 dB，可作为这次插入转接点带来的额外损耗。相对原厂 −16 dBm 的建链下限，装机读数仅剩 2.0 dB 差值。若项目还要覆盖端接差异、温度变化和后续维护，这些因素都需要计入余量评估。



上述读数是计算示例。验收时应分别测两个传输方向，重点检查最长路径的弱光余量，并确认最短路径也符合接收功率上限。装机后关闭柜门，再检查有无挤压或过紧弯折。



\[查看 Firecomms FB01GKAR Revision Orig，第 5 页表 7 的建链功率范围与测试条件](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=5)



3｜机柜里能建链，为什么还要做热态与持续传输测试？



FB01GKAR 的工作空气温度规格为 −20 °C 至 +60 °C。验收时应在关门和代表性负载下，测两个光收发器安装位置附近的空气温度。原厂还单独规定了 EMI 屏蔽罩的温度条件，可对照第 3 页表 5 的注释及第 7 页机壳设计说明。



在实际温度、供电和线束条件下，用计划量产的数据模式测试双向通信，记录建链、持续流量下的错误或丢包，以及断纤重连时间。若项目要求长时间采集或集中上传波形，应按实际业务节拍验收。



\[查看 Firecomms FB01GKAR Revision Orig，第 3 页表 5 的温度条件与第 7 页机壳设计说明](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=3)



\[查看飞尔康中国站产品型号检索](https://firecomms-cn.com/product-index.html)



\[联系上海芯聚电子评估跨机柜 FB01GKAR 光链路](https://firecomms-cn.com/contact.html)。可提供目标速率、实际走线长度、转接点数量、线束规格及柜内温度。[firecomms-fb01gkar-inter-cabinet-pof-link-budget](firecomms-fb01gkar-inter-cabinet-pof-link-budget)
