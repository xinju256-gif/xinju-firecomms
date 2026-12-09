---
title: 源表采集板的 LVDS 能直接接光纤吗？Firecomms FB2M5KVR 与 FB2M5KRR 接口设计
date: 2026-12-09T15:28:00.000+08:00
description: 模块化源表的采集板即使已有 LVDS 差分口，接入 Firecomms FB2M5KVR 或 FB2M5KRR
  前，也要核对摆幅、共模、交流耦合、100 Ω 端接和编码后速率。本文区分发射与接收两侧的电路，并说明如何验证长空闲后的首帧和 9 脚监测功能。
draft: false
title_en: Connecting an SMU Acquisition Board’s LVDS Port to Firecomms FB2M5KVR
  or FB2M5KRR
description_en: Before connecting an SMU acquisition board to the Firecomms
  FB2M5KVR or FB2M5KRR, check signal swing, common-mode voltage, AC coupling,
  100 Ω termination, and encoded line rate. This guide covers both data
  directions, first-frame behavior after idle, and the pin 9 monitoring options.
body_en: >-
  If a modular source measure unit (SMU) acquisition board already outputs
  serial LVDS data, the Firecomms FB2M5KVR and FB2M5KRR are candidates for the
  link to its controller. Check actual signal swing, common-mode voltage, and
  termination first, then confirm encoded line rate and idle behavior. If the
  differential port is RS-485 A/B or a multi-lane LVDS interface with a separate
  clock, determine what interface conversion or serialization the design needs.




  1 | Where does 100 Ω termination go in the transmit and receive paths?




  The transmit path runs from the acquisition board’s differential output to the optical transceiver’s TD± inputs. Figure 2 on p. 2 of both Firecomms datasheets shows an AC-coupled reference circuit with 100 nF in series on each signal line and an external 100 Ω resistor across TD+ and TD−. Check the load and bias requirements of the driving chip as well.




  The receive path runs from the optical transceiver’s RD± outputs to the controller’s differential input. Both transceivers already have an internal 100 Ω resistor across RD± at the output stage. Determine any controller-side termination and bias from the controller’s I/O specifications and the corresponding reference diagram. Firecomms makes different assumptions about host-side internal termination in its LVDS, CML, and LVPECL examples.




  \[See the FB2M5KVR datasheet, Rev E, p. 2, Figure 2, and pp. 4–5 for differential interface examples](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KVR%20Datasheet%20Revision%20E.pdf#page=2)




  \[See the FB2M5KRR datasheet, Rev B, p. 2, Figure 2, and pp. 4–5 for differential interface examples](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=2)




  2 | Why does the encoding matter if the board is rated at 200 Mbps?




  If 200 Mbps is the data rate entering an 8B/10B encoder, the resulting line rate is 200 × 10 ÷ 8 = 250 MBd. That reaches the upper end of the specified rate range for these devices. If 200 Mbps describes application throughput, also budget for frame headers, checks, and idle symbols.




  Check what the stream does during long idle periods. On an AC-coupled link, verify that the longest interval without a transition does not impair receiver decisions. If the equipment stops transmitting and enters sleep, measure the time from resumed transmission to the first valid frame at the controller. Compare continuous and burst traffic using the intended encoding, frame spacing, and data patterns.




  \[See FB2M5KVR Rev E, pp. 7–8, for rate and receiver conditions](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KVR%20Datasheet%20Revision%20E.pdf#page=8)




  \[See FB2M5KRR Rev B, p. 9, Table 7, for the 8B/10B rate example and receiver test conditions](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=9)




  3 | Should the controller use the KVR or KRR for link monitoring?




  Choose the FB2M5KVR when the controller needs a signal-detect status. Pin 9 provides SD. Choose the FB2M5KRR when the controller needs to track average received optical power. Its pin 9 provides an analog RSSI current output. Design the monitoring circuit for the output type on the selected device.




  During prototype testing, correlate the RD± waveform, pin 9 readings, and valid frame counts on a common time base. Test continuous traffic, the first frame after an extended idle period, and recovery after reconnecting the fiber. Check both directions. A modular SMU may send short commands in one direction and longer measurement frames in the other.




  \[See FB2M5KRR Rev B, p. 6, for RSSI output behavior](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=6)




  \[View the FB2M5KVR product page on Firecomms China](https://firecomms-cn.com/en/product-detail.html?model=FB2M5KVR)




  \[Contact Shanghai SIMACITY to evaluate a differential optical link for an SMU acquisition board](https://firecomms-cn.com/en/contact.html). Include the FPGA, ASIC, or PHY part number, I/O standard, pre- and post-encoding rates, frame spacing, and far-end circuit.[smu-lvds-pof-firecomms-fb2m5kvr-fb2m5krr-interface](smu-lvds-pof-firecomms-fb2m5kvr-fb2m5krr-interface)
---
模块化源表的采集板如果已经输出 LVDS 串行差分数据，可以评估用 Firecomms FB2M5KVR 或 FB2M5KRR 连接主控。先核对接口的实际摆幅、共模电压和端接，再确认编码后的线路速率与空闲模式。假如图纸上的差分口是 RS-485 A/B，或采用独立时钟线的多路 LVDS 接口，应先确定所需的接口转换或串行化方案。



1｜发射端和接收端的 100 Ω 端接分别怎么处理？



发射方向是「采集板差分输出 → 光收发器 TD±」。两款器件原厂第 2 页图 2 均给出交流耦合参考电路，示例采用每根信号线串联 100 nF，并在光收发器的 TD+ 与 TD− 之间外接 100 Ω。设计前还应查发送芯片输出级所需的负载和偏置。



接收方向是「光收发器 RD± → 主控差分输入」。两款的 RD± 输出级已有内部 100 Ω 电阻。主控输入侧是否还需要端接和偏置，应按主控 I/O 规格书及原厂对应参考图判断。Firecomms 的 LVDS、CML 和 LVPECL 示例对主控端是否已有内部端接采用不同假设，应按实际芯片核对，避免端接位置或阻值配错。



\[查看 FB2M5KVR 原厂规格书 Rev E，第 2 页图 2、第 4–5 页差分接口示例](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KVR%20Datasheet%20Revision%20E.pdf#page=2)



\[查看 FB2M5KRR 原厂规格书 Rev B，第 2 页图 2、第 4–5 页差分接口示例](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=2)



2｜采集板标称 200 Mbps，为什么还要核对编码？



如果 200 Mbps 指的是进入 8B/10B 编码器之前的数据率，那么编码后的线路速率是 200 × 10 ÷ 8 = 250 MBd。这已经到达这两款设备所列速率范围的上端。若 200 Mbps 指应用层数据量，还要把帧头、校验和空闲字符纳入预算。



同时要核对码流在长空闲时的行为。对于交流耦合链路，要确认最长连续同电平时段是否会影响接收判决。若设备会停止发送以进入休眠，测试从恢复发送到主控收到第一帧有效数据的时间。可对照连续传输与长空闲后发送两种工况，用实际编码、帧间隔和数据模式验证。



\[查看 FB2M5KVR Rev E，第 7–8 页速率与接收条件](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KVR%20Datasheet%20Revision%20E.pdf#page=8)



\[查看 FB2M5KRR Rev B，第 9 页表 7 的 8B/10B 速率与接收测试条件](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=9)



3｜主控需要读链路状态，选 KVR 还是 KRR？



如果需要读取接收端的信号检测状态，可以选 FB2M5KVR，它的 9 脚是 SD。若需要记录平均接收光功率的变化，可以选 FB2M5KRR，它的 9 脚是 RSSI 模拟电流输出。两款的监测引脚应分别按数字状态输入和模拟采样来设计。



样机验证时，可以把 RD± 波形、9 脚读数和主控的有效帧计数按时间对齐。测试连续数据、长空闲后的首帧和断纤重连。两种方向都要测到，因为模块化源表常在一个方向下发短指令，另一个方向回传较长的数据帧。



\[查看 FB2M5KRR Rev B，第 6 页 RSSI 输出说明](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=6)



\[查看飞尔康中国站 FB2M5KVR 产品页](https://firecomms-cn.com/product-detail.html?model=FB2M5KVR)



\[联系上海芯聚电子评估源表采集板差分光链路](https://firecomms-cn.com/contact.html)。可提供 FPGA、ASIC 或 PHY 型号、I/O 标准、编码前后速率、帧间隔及对端电路。[smu-lvds-pof-firecomms-fb2m5kvr-fb2m5krr-interface](smu-lvds-pof-firecomms-fb2m5kvr-fb2m5krr-interface)
