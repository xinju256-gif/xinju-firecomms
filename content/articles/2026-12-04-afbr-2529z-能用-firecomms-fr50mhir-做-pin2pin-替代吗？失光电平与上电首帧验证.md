---
title: AFBR-2529Z 能用 Firecomms FR50MHIR 做 Pin2Pin 替代吗？失光电平与上电首帧验证
date: 2026-12-04T14:36:00.000+08:00
description: Firecomms FR50MHIR 是 Broadcom（Avago）AFBR-2529Z 的 Pin2Pin
  替代候选。两款均为水平安装、DC–50 MBd 的反相光纤接收器。本文对照原厂规格书，说明保留 AFBR-1629Z
  发射器时如何核对引脚、失光电平、上电时序及接收光功率。
draft: false
title_en: Can Firecomms FR50MHIR Replace AFBR-2529Z Pin-to-Pin? Loss-of-Light
  and First-Frame Checks
description_en: The Firecomms FR50MHIR is a pin-to-pin replacement candidate for
  the Broadcom (Avago) AFBR-2529Z. Both are horizontal, inverting DC-to-50 MBd
  optical receivers. This guide compares pinout, loss-of-light logic, startup
  timing, and optical input power when retaining the AFBR-1629Z transmitter.
body_en: >-
  The Firecomms FR50MHIR is a pin-to-pin replacement candidate for the Broadcom
  (Avago) AFBR-2529Z. Both are horizontal, inverting, TTL-compatible DC-to-50
  MBd optical receivers. If the existing equipment retains its AFBR-1629Z
  transmitter, check the PCB and output logic first, then test fiber
  disconnection, receiver-board restart, and the shortest and longest cable
  assemblies separately.




  \## Should you replace AFBR-2529Z with FR50MHIR or FR50MHNR?




  Evaluate the FR50MHIR to preserve the original inverting receiver logic. Under normal power, the AFBR-2529Z and FR50MHIR both output low with light present and high without light. The FR50MHNR is non-inverting and outputs high with light present.




  An inverting AFBR-1629Z transmitter paired with the inverting FR50MHIR receiver preserves end-to-end data polarity. A disconnected fiber can also produce a high level that matches the protocol’s idle state. If the equipment needs link-loss detection, verify its heartbeat, communication timeout, or status logic.




  \- \[Broadcom AV02-4369EN, May 31, 2023, pp. 1, 6, and 11](https://docs.broadcom.com/doc/AV02-4369EN#page=1)


  \- \[Firecomms FR50MxxR Rev H, p. 1, Table 1, and p. 3, Figures 3–4](https://www.firecomms.com/contentFiles/technicalDocuments/FR50MxxR_Datasheet_Rev_H.pdf#page=3)




  \## What should you check on the existing PCB if the main pin functions match?




  Pin 1 is data output, pin 2 is ground, and pin 3 is the supply on both devices. Pin 4 is physically present and has no internal signal function. Broadcom recommends connecting it to signal ground. Firecomms recommends grounding it and also allows an external connection to pin 1 for compatibility with existing layouts. Check the actual pin 4 connection, grounding of retaining pins 5 and 8, footprint, and clearance around the plug latch.




  Both devices support 3.3 V or 5 V. The AFBR-2529Z specifies ±5% supply tolerance, and the FR50MHIR specifies ±10%. Measure high and low levels and signal edges with the original controller and load, especially if the receiver and controller use different supply rails.




  \- \[Broadcom AV02-4369EN, pp. 3–4, mechanical drawings, and p. 6, pin descriptions](https://docs.broadcom.com/doc/AV02-4369EN#page=6)


  \- \[Firecomms FR50MxxR Rev H, p. 2, Figures 1–2, and p. 7, Figure 7](https://www.firecomms.com/contentFiles/technicalDocuments/FR50MxxR_Datasheet_Rev_H.pdf#page=2)




  \## Why test fiber disconnection and receiver-board restart separately?




  The FR50MHIR outputs high when light is lost under normal power. During power-up or power-down, its output can enter a high-impedance state. The board’s bias and input circuitry then determine the level read by the controller.




  Broadcom lists a maximum power-up initialization time of \*\*15 ms\*\*, measured from when the supply crosses approximately 2.8 V. In Figure 4 on p. 3, Firecomms shows the inverting receiver reaching the correct logic state within \*\*40 µs\*\* after the supply reaches approximately 2.8 V under the illustrated conditions. Each figure uses its manufacturer’s device startup definition. Test simultaneous power-up, a receiver-only restart, and fiber reconnection separately. Capture the supply, receiver output, and time to the first valid frame at the controller.




  \- \[Broadcom AV02-4369EN, p. 10, receiver electrical characteristics](https://docs.broadcom.com/doc/AV02-4369EN#page=10)


  \- \[Firecomms FR50MxxR Rev H, p. 3, Figure 4, and p. 6, Table 6](https://www.firecomms.com/contentFiles/technicalDocuments/FR50MxxR_Datasheet_Rev_H.pdf#page=3)




  \## Is a matching optical input range enough when keeping the AFBR-1629Z?




  Both datasheets list a light-on peak input range of \*\*−22 to +2 dBm\*\*, each under its stated test conditions. Broadcom specifies an AFBR-16xxZ transmitter and defined 1 mm POF coupling. Firecomms specifies transmitter wavelength, signal edges, and receiver circuit conditions. Keep the transmitter, cable assemblies, and data pattern the same for the comparison. Use the shortest cable to check the upper optical input limit and the longest to check low-light margin. For burst traffic, also record the first-frame waveform after idle and the error count.




  \- \[Broadcom AV02-4369EN, p. 11, receiver optical characteristics](https://docs.broadcom.com/doc/AV02-4369EN#page=11)


  \- \[Firecomms FR50MxxR Rev H, p. 6, Table 6 and test conditions](https://www.firecomms.com/contentFiles/technicalDocuments/FR50MxxR_Datasheet_Rev_H.pdf#page=6)


  \- \[Look up the Firecomms cross-reference for AFBR-2529Z](https://firecomms-cn.com/en/cross-ref.html)


  \- \[Contact Shanghai SIMACITY to evaluate an AFBR-2529Z to FR50MHIR change](https://firecomms-cn.com/en/contact.html). Include the original transmitter, board supply, fiber type, and minimum and maximum cable lengths.[firecomms-fb2m5lvr-250mbd-lc-pof-selection](firecomms-fb2m5lvr-250mbd-lc-pof-selection)
---
Firecomms FR50MHIR 可作为 Broadcom（Avago）AFBR-2529Z 的 Pin2Pin 替代候选。两款均为水平安装、DC–50 MBd、TTL 兼容的反相光纤接收器。若原设备继续使用 AFBR-1629Z 发射器，先核对 PCB 和输出逻辑，再分别测试断纤、接收板重启及最短和最长线束。



\## AFBR-2529Z 替代料应该选 FR50MHIR 还是 FR50MHNR？



需要保留原接收端反相逻辑时，优先评估 FR50MHIR。正常供电时，AFBR-2529Z 和 FR50MHIR 都在有光时输出低电平、无光时输出高电平。FR50MHNR 是非反相版本，有光时输出高电平。



如果原发射器是反相的 AFBR-1629Z，配合 FR50MHIR 接收器，两次反相后可保持端到端数据同相。不过，断纤时的高电平也可能与协议空闲状态重合。有掉线检测要求的设备，应复核原有的心跳、通信超时或状态判断逻辑。



\- \[Broadcom AV02-4369EN，2023 年 5 月 31 日版，第 1、6、11 页](https://docs.broadcom.com/doc/AV02-4369EN#page=1)

\- \[Firecomms FR50MxxR Rev H，第 1 页表 1、第 3 页图 3–4](https://www.firecomms.com/contentFiles/technicalDocuments/FR50MxxR_Datasheet_Rev_H.pdf#page=3)



\## 两款的引脚一致，旧 PCB 还要核对什么？



两款的主要信号脚一致。1 脚为数据输出，2 脚为地，3 脚为电源。4 脚有实体引脚，但无内部信号功能。Broadcom 建议将 4 脚接信号地。Firecomms 建议接地，也说明可为兼容既有布局将 4 脚在外部接到 1 脚。换料前应核对旧板 4 脚的实际接法，并比对 5、8 脚的接地、PCB 孔位和插头锁扣空间。



两款都支持 3.3 V 或 5 V。AFBR-2529Z 的电源容差为 ±5%，FR50MHIR 为 ±10%。用原控制器和负载实测高、低电平及边沿，尤其是接收器与主控使用不同供电电压的设计。



\- \[Broadcom AV02-4369EN，第 3–4 页机械尺寸和第 6 页引脚定义](https://docs.broadcom.com/doc/AV02-4369EN#page=6)

\- \[Firecomms FR50MxxR Rev H，第 2 页图 1–2、第 7 页图 7](https://www.firecomms.com/contentFiles/technicalDocuments/FR50MxxR_Datasheet_Rev_H.pdf#page=2)



\## 为什么要把断纤和接收板重启分开测试？



FR50MHIR 在正常供电下失光时输出高电平。上电或掉电过程中，接收器输出可能处于高阻态，此时主控读到的电平由板上的偏置和输入电路决定。



Broadcom 第 10 页给出的上电初始化时间上限为 \*\*15 ms\*\*，从供电越过约 2.8 V 起算。Firecomms 第 3 页图 4 示意，在其图示条件下，反相接收器在供电达到约 2.8 V 后 \*\*40 µs 内\*\*进入正确逻辑状态。两个数值各自对应原厂对器件启动的定义。应分别测试两端同时上电、接收板单独重启和光纤重连，记录供电、接收输出及主控收到首个有效帧的时间。



\- \[Broadcom AV02-4369EN，第 10 页接收电气特性](https://docs.broadcom.com/doc/AV02-4369EN#page=10)

\- \[Firecomms FR50MxxR Rev H，第 3 页图 4 和第 6 页表 6](https://www.firecomms.com/contentFiles/technicalDocuments/FR50MxxR_Datasheet_Rev_H.pdf#page=3)



\## 保留 AFBR-1629Z，接收光功率一样就能通过吗？



两份规格书均列出 \*\*−22 至 +2 dBm\*\* 的有光峰值输入范围，测试条件各有定义。Broadcom 的数值对应 AFBR-16xxZ 与指定的 1 mm POF 耦合条件。Firecomms 还规定了测试光源的波长、边沿和接收电路。换料时保持原发射器、线束和数据模式一致，先用最短线束核对接收上限，再用最长线束核对弱光裕量。若设备采用间歇发送，还要记录空闲后首帧的波形与错误计数。



\- \[Broadcom AV02-4369EN，第 11 页接收光学特性](https://docs.broadcom.com/doc/AV02-4369EN#page=11)

\- \[Firecomms FR50MxxR Rev H，第 6 页表 6 及测试条件](https://www.firecomms.com/contentFiles/technicalDocuments/FR50MxxR_Datasheet_Rev_H.pdf#page=6)

\- \[查询 AFBR-2529Z 的 Firecomms 替代料号](https://firecomms-cn.com/cross-ref.html)

\- \[联系上海芯聚电子评估 AFBR-2529Z 与 FR50MHIR 换料](https://firecomms-cn.com/contact.html)。可提供原发射器型号、旧板供电、光纤类型及最短和最长线长。[firecomms-fb2m5lvr-250mbd-lc-pof-selection](firecomms-fb2m5lvr-250mbd-lc-pof-selection)
