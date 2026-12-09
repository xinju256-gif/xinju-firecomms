---
title: Firecomms FB01GKAR 怎么选？1 Gbps 塑料光纤的 PHY、线长与收光验证
date: 2026-12-09T13:55:00.000+08:00
description: Firecomms FB01GKAR 搭配 KD1053 PHY，可实现点对点塑料光纤以太网。原厂规格书列出 1 Gbps 对应 40
  米、100 Mbps 对应 100 米的阶跃型 POF 应用距离。本文说明如何核对 PHY、免插头线束及 RSSI 收光条件。
draft: false
title_en: "Firecomms FB01GKAR Selection Guide: PHY, Link Length, and Optical
  Power for Gigabit POF"
description_en: The Firecomms FB01GKAR pairs with the KD1053 PHY for
  point-to-point Ethernet over plastic optical fiber. The manufacturer lists
  application distances of 40 m at 1 Gbps and 100 m at 100 Mbps over step-index
  POF. This guide covers PHY selection, plugless fiber termination, and RSSI
  checks.
body_en: >-
  The Firecomms FB01GKAR is a candidate for new point-to-point Ethernet links
  over plastic optical fiber (POF). Firecomms specifies the KD1053 PHY for 1
  Gbps operation because it provides the required multilevel encoding. Before
  selecting the transceiver, confirm the PHY and rate at both endpoints, the
  OptoLock fiber termination, and the received optical power with the installed
  cable.




  1 | Which PHY does the FB01GKAR need for 1 Gbps?




  Page 3 of the Firecomms FB01GKAR datasheet, Revision Orig, specifies the KD1053 PHY for Gigabit operation. Table 2 on p. 1 lists the 100 Mbps and 1 Gbps modes for this combination and identifies IEEE 802.3bv for the Gigabit mode.




  If the existing equipment has an RJ45 copper port or a different optical port, first check how both endpoints will implement the same POF Ethernet physical layer. For a board-level design, use Figure 2 on p. 2 to verify the connections between the PHY and transceiver, including RSSI routing.




  \[Read the Firecomms FB01GKAR datasheet, Revision Orig, pp. 1–3, for PHY and application circuit details](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=2)




  2 | Can the link reach 40 meters at 1 Gbps, and can it reuse an LC patch cable?




  Table 2 on p. 1 lists application distances over step-index POF of 40 m at 1 Gbps and 100 m at 100 Mbps. Firecomms notes that the maximum length depends on installation conditions and operating rate. For a Gigabit design, qualify the installed cable at 1 Gbps with the actual routing and bends.




  The FB01GKAR uses plugless OptoLock termination for POF with a 2.2 mm outer jacket. The optical tests on pp. 4–5 use step-index POF with a 1 mm core and a numerical aperture of 0.5. If the project already has LC patch cables, verify that the cable itself meets the OptoLock termination requirements. Check that each transmitter connects to the remote receiver.




  \[See Revision Orig, p. 1, Tables 1–2, for cable and application distance conditions](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=1)




  3 | How can RSSI help when light reaches the receiver but the link fails to come up?




  RSSI indicates average received optical power. Under its stated test conditions, Table 7 on p. 5 lists an average input range of −16 to 0 dBm for reliable link establishment. Page 3 specifies connecting RSSI to the KD1053 when using that PHY. During prototype testing, record RSSI, PHY link status, and communication errors together. If received power is low, check fiber termination, insertion depth, and bends. If received power is in the expected range and the link still fails, check the rate settings, PHY status, and board connections.




  Check the temperature inside the enclosure before releasing the design. The FB01GKAR has a nominal 3.3 V supply and a specified operating ambient temperature of −20 °C to +60 °C. In a closed enclosure, measure the temperature near the transceiver under the actual load. Repeat link establishment and traffic tests with the shortest and longest cable runs.




  \[See Revision Orig, p. 5, Table 7, for receiver power, RSSI, and supply conditions](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=5)




  \[Search Firecomms part numbers on the China site](https://firecomms-cn.com/en/product-index.html)




  \[Contact Shanghai SIMACITY to evaluate the FB01GKAR and KD1053 combination](https://firecomms-cn.com/en/contact.html). Include the target rate, minimum and maximum cable lengths, fiber specifications, and operating temperature inside the enclosure.[firecomms-fb01gkar-gigabit-pof-kd1053-selection](firecomms-fb01gkar-gigabit-pof-kd1053-selection)
---
Firecomms FB01GKAR 适合评估新设计中的点对点塑料光纤（POF）以太网链路。按原厂规格书，1 Gbps 模式需搭配 KD1053 PHY，由 PHY 提供所需的多电平编码。选型时应同时核对两端的 PHY 与速率模式、OptoLock 线缆端接方式，以及实际线束的接收光功率。



1｜FB01GKAR 跑 1 Gbps，需要搭配什么 PHY？



原厂《FB01GKAR Datasheet》初版（Revision Orig）第 3 页明确指定，千兆模式需使用支持相应多电平编码的 KD1053 PHY。第 1 页表 2 同时列出搭配该 PHY 的 100 Mbps 和 1 Gbps 工作模式，其中千兆模式对应 IEEE 802.3bv。



如果现有设备使用 RJ45 电口或其他型号的光口，应先确认两端能否实现同一种 POF 以太网物理层。做板级设计时，按规格书第 2 页图 2 核对 PHY 与光收发器之间的连接，以及 RSSI 脚的接法。



\[查看 Firecomms FB01GKAR 原厂规格书 Revision Orig，第 1–3 页，PHY 配套与应用电路](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=2)



2｜1 Gbps 能传 40 米吗？已有 LC 跳线能用吗？



原厂第 1 页表 2 列出的阶跃型 POF 应用距离为：1 Gbps 对应 40 米，100 Mbps 对应 100 米。原厂注明，最大线长取决于安装条件和工作速率。若项目计划跑千兆，应按 1 Gbps 工况验证装机线束，覆盖实际走线和弯折。



FB01GKAR 采用 OptoLock 免插头端接，适配外护套直径为 2.2 mm 的 POF。这里的 2.2 mm 是线缆外护套尺寸。原厂第 4–5 页光学测试采用 1 mm 纤芯、数值孔径 0.5 的阶跃型 POF。已有 LC 跳线时，按 OptoLock 的端接要求确认线缆是否适用，并为两端分别核对 TX 到 RX 的走向。



\[查看 Revision Orig 第 1 页表 1–2 的线缆与速率距离条件](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=1)



3｜收得到光却建不了链路，RSSI 能帮忙查什么？



RSSI 反映接收端的平均光功率。原厂第 5 页表 7 在规定测试条件下给出可靠建链的平均接收光功率范围为 −16 至 0 dBm。原厂第 3 页还说明，搭配 KD1053 时应按推荐电路把 RSSI 接到 PHY。样机调试可同时记录 RSSI、PHY 建链状态和通信错误。若收光明显偏低，检查光纤端接、插入深度和弯折。若收光符合预期但链路仍未建立，再核对两端速率配置、PHY 状态和板级连接。



定版前也要核对机内温度。FB01GKAR 标称供电为 3.3 V，规格书给出的工作环境温度为 −20 °C 至 +60 °C。密闭机壳内可在实际负载下测量器件附近的温度，并用最短和最长线束复测建链和通信。



\[查看 Revision Orig 第 5 页表 7 的接收功率、RSSI 与供电条件](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=5)



\[查看飞尔康中国站产品型号检索](https://firecomms-cn.com/product-index.html)



\[联系上海芯聚电子评估 FB01GKAR 与 KD1053 方案](https://firecomms-cn.com/contact.html)。可提供目标速率、最短和最长线长、光纤规格及机内工作温度，便于核对选型和样品。[firecomms-fb01gkar-gigabit-pof-kd1053-selection](firecomms-fb01gkar-gigabit-pof-kd1053-selection)
