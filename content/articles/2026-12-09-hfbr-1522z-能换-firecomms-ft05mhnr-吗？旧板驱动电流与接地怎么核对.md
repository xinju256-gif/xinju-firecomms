---
title: HFBR-1522Z 能换 Firecomms FT05MHNR 吗？旧板驱动电流与接地怎么核对
date: 2026-12-09T14:00:00.000+08:00
description: Firecomms FT05MHNR 可作为 Avago HFBR-1522Z
  的替代候选。两款水平光纤发射器的阳极和阴极脚位一致。本文对照原厂规格书，说明旧板换料时如何核对固定脚接地、LED 限流电阻，以及保留 HFBR-2522Z
  接收器时的链路验证。
draft: false
title_en: Can Firecomms FT05MHNR Replace HFBR-1522Z? LED Drive Current and
  Grounding Checks
description_en: The Firecomms FT05MHNR is a replacement candidate for the Avago
  HFBR-1522Z. Both horizontal optical transmitters share the same anode and
  cathode positions. This guide compares retaining-pin grounding and LED
  current, then explains how to validate the link with the existing HFBR-2522Z
  receiver.
body_en: >-
  The Firecomms FT05MHNR is a replacement candidate for the Avago HFBR-1522Z.
  Both are horizontal fiber optic transmitters with matching LED anode and
  cathode positions. Reusing the existing driver circuit depends on
  retaining-pin grounding, actual LED current, and received optical power
  margin.




  1 | Can the existing PCB be reused if the anode and cathode match?




  Pin 1 is the anode, pin 2 is the cathode, and pins 3 and 4 are unconnected on both parts. Avago specifies that retaining pins 5 and 8 of the HFBR-1522Z remain electrically unconnected. Firecomms FT05MxNR Rev H specifies grounding those pins. If the existing pads float, check how the board can meet the replacement part’s grounding requirement.




  The FT05MHNR is a horizontal RedLink transmitter with a housing compatible with Versatile Link plugs. Compare the PCB hole patterns, then test-fit the existing cable to confirm that the plug fully seats and latches.




  \[See the Avago HFBR-0500Z series datasheet, p. 14, for the pin configuration (datasheet mirror)](https://datasheet.octopart.com/HFBR-1522Z-Avago-datasheet-7284507.pdf#page=14)




  \[See Firecomms FT05MxNR Rev H, p. 2, Table 3, and p. 6 for the horizontal footprint](https://www.firecomms.com/contentFiles/technicalDocuments/FT05MxNR-Datasheet-Rev-H.pdf#page=2)




  2 | Will the existing current-limiting resistor give the same LED current?




  It may change. With a fixed supply and series resistor, the current depends on the LED forward voltage and the voltage drop across the driver. At 60 mA DC forward current, the datasheets list a typical forward voltage of 1.67 V for the HFBR-1522Z and 1.95 V for the FT05MHNR. Recalculate the current using the existing supply and driver topology.




  On the prototype, capture the original LED current waveform, then measure the replacement with the same supply, data pattern, and load. Check the longest light-on pulse, average current during continuous traffic, and the allowable pulse conditions. Figure 4 on p. 3 of Firecomms Rev H shows how series resistance relates to LED current in the application circuit. Table 6 on p. 4 gives the electrical and optical test conditions.




  \[See Firecomms FT05MxNR Rev H, pp. 3–4, for the drive-current curve and device characteristics](https://www.firecomms.com/contentFiles/technicalDocuments/FT05MxNR-Datasheet-Rev-H.pdf#page=3)




  3 | How do you validate the replacement with the existing HFBR-2522Z receiver?




  The FT05MHNR is specified for DC to 5 MBd. Broadcom’s HFBR-0502Z reference kit uses the HFBR-1522Z and HFBR-2522Z on a DC-to-1 MBd link. When changing only the transmitter, qualify the replacement at the existing system’s rate and with its original receiver.




  Record the original receiver waveform and error counts. Install the FT05MHNR and keep the receiver, cables, and data pattern the same. Use the shortest cable to check the receiver’s upper optical input limit and the longest to check low-light margin. For burst traffic, also test the first frame after idle and repeat at the equipment’s specified supply and temperature limits.




  \[See Broadcom Versatile Link application note AV02-0730EN, p. 9, for the HFBR-0502Z reference pairing](https://docs.broadcom.com/doc/AV02-0730EN#page=9)




  \[Look up the Firecomms cross-reference for HFBR-1522Z](https://firecomms-cn.com/en/cross-ref.html)




  \[Contact Shanghai SIMACITY to evaluate replacing HFBR-1522Z with FT05MHNR](https://firecomms-cn.com/en/contact.html). Include the existing driver circuit, current-limiting resistor, receiver part number, and minimum and maximum cable lengths.[hfbr-1522z-ft05mhnr-replacement-led-drive](hfbr-1522z-ft05mhnr-replacement-led-drive)
---
Firecomms FT05MHNR 可作为 Avago HFBR-1522Z 的替代候选。两款均为水平安装的光纤发射器，LED 阳极和阴极的脚位一致。旧板能否沿用原驱动电路，要看固定脚接地、实际 LED 电流和接收端的光功率余量。



1｜两款阳极和阴极脚位一样，旧板可以直接装吗？



两款的 1 脚都是阳极，2 脚都是阴极，3 脚和 4 脚无连接。差异在 5 脚和 8 脚。Avago 的 HFBR-1522Z 规格书要求这两个固定脚不作电气连接，Firecomms FT05MxNR Rev H 则标注固定脚接地。如果旧板的两个焊盘悬空，应先核对如何满足新器件的接地要求。



FT05MHNR 是水平安装的 RedLink 发射器，外壳兼容 Versatile Link 系列插头。试装时对照 PCB 孔位图，再用原线束确认插头能完全插入和锁定。



\[查看 Avago HFBR-0500Z 系列规格书，第 14 页引脚定义（规格书镜像）](https://datasheet.octopart.com/HFBR-1522Z-Avago-datasheet-7284507.pdf#page=14)



\[查看 Firecomms FT05MxNR Rev H，第 2 页表 3、第 6 页水平封装图](https://www.firecomms.com/contentFiles/technicalDocuments/FT05MxNR-Datasheet-Rev-H.pdf#page=2)



2｜沿用原限流电阻，LED 驱动电流会变吗？



有可能。旧板如果使用固定电源加串联电阻，电流会受 LED 正向压降和驱动器导通压降影响。两份规格书在 60 mA 直流正向电流条件下给出的典型正向压降分别是：HFBR-1522Z 为 1.67 V，FT05MHNR 为 1.95 V。这个差异足以说明，旧电阻值需要结合板上供电和驱动方式重新核算。



样机上可先测旧料的电流波形，再用相同供电、数据模式和负载测新料。重点检查最长发光脉冲、连续发送时的平均电流，以及器件允许的脉冲条件。Firecomms Rev H 第 3 页图 4 给出了推荐应用电路中串联电阻与驱动电流的关系，第 4 页表 6 列出了电光特性及其测试条件。



\[查看 Firecomms FT05MxNR Rev H，第 3–4 页驱动电流曲线与电光特性](https://www.firecomms.com/contentFiles/technicalDocuments/FT05MxNR-Datasheet-Rev-H.pdf#page=3)



3｜保留 HFBR-2522Z 接收器，怎么确认换料通过？



FT05MHNR 的规格为 DC–5 MBd。Broadcom 的 HFBR-0502Z 参考套件使用 HFBR-1522Z 和 HFBR-2522Z，属于 DC–1 MBd 链路。只换发射器时，应按原系统的速率和接收器验证。



先用原发射器记录接收波形和错误计数。换用 FT05MHNR 后保持接收器、线束和数据模式一致，用最短线束检查接收端是否超出允许光输入，用最长线束检查弱光余量。若设备按帧间歇发送，再测空闲后首帧以及设备规定的供电和温度边界。



\[查看 Broadcom Versatile Link 应用笔记 AV02-0730EN，第 9 页 HFBR-0502Z 参考配对](https://docs.broadcom.com/doc/AV02-0730EN#page=9)



\[查询 HFBR-1522Z 对应的 Firecomms 替代料号](https://firecomms-cn.com/cross-ref.html)



\[联系上海芯聚电子评估 HFBR-1522Z 与 FT05MHNR 换料](https://firecomms-cn.com/contact.html)。可提供旧板驱动电路、限流电阻、接收器料号及最短和最长线长。[hfbr-1522z-ft05mhnr-replacement-led-drive](hfbr-1522z-ft05mhnr-replacement-led-drive)
