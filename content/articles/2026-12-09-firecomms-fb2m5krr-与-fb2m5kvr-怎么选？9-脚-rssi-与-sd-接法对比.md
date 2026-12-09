---
title: Firecomms FB2M5KRR 与 FB2M5KVR 怎么选？9 脚 RSSI 与 SD 接法对比
date: 2026-12-09T14:10:00.000+08:00
description: Firecomms FB2M5KRR 和 FB2M5KVR 都是 OptoLock 塑料光纤收发器，但 9
  脚功能不同。FB2M5KRR 提供 RSSI 模拟电流输出，适合监测平均收光功率趋势。FB2M5KVR 提供 SD
  信号检测输出，适合读取检测状态。本文说明如何选型、接到主控并验证弱光预警。
draft: false
title_en: "Firecomms FB2M5KRR vs FB2M5KVR: Choosing RSSI or Signal Detect on Pin 9"
description_en: The Firecomms FB2M5KRR and FB2M5KVR are OptoLock plastic optical
  fiber transceivers with different functions on pin 9. The FB2M5KRR provides
  analog RSSI current for tracking received optical power. The FB2M5KVR provides
  a signal-detect output. This guide covers device selection, controller
  interfacing, and low-power alert validation.
body_en: >-
  Choose the Firecomms FB2M5KVR when the controller needs a signal-detect
  status. Evaluate the FB2M5KRR when it needs to track average received optical
  power over time. Both are OptoLock plastic optical fiber (POF) transceivers,
  and pin 9 serves a different function on each. Decide whether the application
  needs a detection state or a power reading for early warning.




  1 | Which part should you use for signal detection or early warning?




  Use the FB2M5KVR when the application only needs to know whether the receiver detects a signal. Pin 9 provides SD (Signal Detect). To determine whether the link is usable, the system can combine SD with PHY link status and receipt of valid frames.




  Use the FB2M5KRR when the application needs to detect falling optical power while communication still works. Pin 9 provides analog RSSI current that reflects average received optical power. For equipment with fixed cable routing, record an installation baseline and compare later readings under the same transmit conditions. If the reading falls, check connector seating, cable bends, and communication logs.




  \[See the FB2M5KVR datasheet, Rev E, p. 2, Table 3](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KVR%20Datasheet%20Revision%20E.pdf#page=2)




  \[See the FB2M5KRR datasheet, Rev B, p. 6, for RSSI operation](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=6)




  2 | How do you connect FB2M5KRR pin 9 to an ADC?




  Figure 2 on p. 2 of FB2M5KRR Rev B shows a 10 kΩ resistor to ground to convert RSSI current into an analog voltage. Check the allowable RSSI pin voltage, ADC input range, and measurement resolution. Table 7 on p. 9 specifies an upper RSSI pin voltage of VCC − 1.5 V.




  Using the typical responsivity of 0.16 A/W, an average received optical power of −20 dBm (10 µW) gives an estimated RSSI current of 1.6 µA, or about 16 mV across 10 kΩ. Use this example to estimate the ADC resolution needed at low optical power. Set alert thresholds from measured data.




  If pin 9 on the existing PCB goes to a digital SD input, review its load, routing, and controller configuration before switching to the FB2M5KRR. Check the sampling circuit and firmware if the controller needs to read an analog voltage.




  \[See FB2M5KRR Rev B, p. 2, Figure 2, for the RSSI sense circuit](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=2)




  \[See FB2M5KRR Rev B, p. 9, Table 7, for RSSI voltage and responsivity](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=9)




  3 | How do you verify that RSSI warns before the link drops?




  Capture a baseline with the installed cable assembly and keep the transmit rate, data pattern, and measurement conditions fixed. Use a POF-compatible attenuation setup to reduce received power in steps. Log RSSI voltage, CRC errors, and link state together. Identify when the alert triggers, when errors begin, and when the link drops. Repeat across the equipment’s specified supply, temperature, and cable lengths.




  For burst traffic, record RSSI during continuous transmission and during idle periods. The FB2M5KRR transmitter can enter sleep and turn off its light when it has neither data nor a signal that keeps it active. Use the transmit state or a defined measurement window so normal idle periods do not trigger a cable-loss alert.




  \[See FB2M5KRR Rev B, p. 1, for sleep behavior and p. 6 for the RSSI curve](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=6)




  \[View the FB2M5KVR product page on Firecomms China](https://firecomms-cn.com/en/product-detail.html?model=FB2M5KVR)




  \[Contact Shanghai SIMACITY to evaluate the FB2M5KRR or FB2M5KVR](https://firecomms-cn.com/en/contact.html). Include the existing pin 9 circuit, controller input type, link rate, and intended alert condition.[firecomms-fb2m5krr-fb2m5kvr-rssi-sd-selection](firecomms-fb2m5krr-fb2m5kvr-rssi-sd-selection)
---
Firecomms FB2M5KVR 适合读取接收端的信号检测状态，FB2M5KRR 适合监测平均接收光功率的变化。两款都是 OptoLock 塑料光纤（POF）收发器，但 9 脚功能不同。选型前先明确主控要读取的是检测状态，还是要记录收光变化并设置弱光预警。



1｜只想知道有没有信号，和想提前发现收光下降，分别怎么选？



如果设备只需要知道接收端是否检测到信号，可以评估 FB2M5KVR。其 9 脚是 SD（Signal Detect）输出。整机判断链路是否可用时，可结合 SD、PHY 链路状态和有效帧接收情况。



如果设备正常通信时就需要观察收光是否下滑，可以评估 FB2M5KRR。其 9 脚是 RSSI 模拟电流输出，反映接收端的平均光功率。比如在布线位置固定的设备里，可记录装机时的 RSSI 基线，在相同发送条件下比较后续读数。读数下降时，再结合插接状态、线束弯折和通信日志排查。



\[查看 FB2M5KVR 原厂规格书 Rev E，第 2 页表 3](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KVR%20Datasheet%20Revision%20E.pdf#page=2)



\[查看 FB2M5KRR 原厂规格书 Rev B，第 6 页 RSSI 说明](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=6)



2｜FB2M5KRR 的 9 脚怎么接 ADC？旧板要核对什么？



FB2M5KRR Rev B 第 2 页图 2 给出了 10 kΩ 电阻接地的参考电路，将 RSSI 电流转换成模拟电压。接到 ADC 前，应核对 RSSI 脚的允许电压、ADC 输入范围和采样分辨率。第 9 页表 7 给出的 RSSI 脚电压上限为 VCC − 1.5 V。



按表 7 的典型响应度 0.16 A/W 估算，平均接收光功率为 −20 dBm（10 µW）时，RSSI 电流约为 1.6 µA，在 10 kΩ 电阻上约为 16 mV。这个例子可用于估算 ADC 在弱光区间能分辨多小的变化。告警阈值仍应按实测数据设置。



如果旧板的 9 脚接到数字 SD 输入，改用 FB2M5KRR 前应检查该脚的负载、走线和主控配置。需要读取模拟电压时，应核对采样电路和固件逻辑。



\[查看 FB2M5KRR Rev B，第 2 页图 2 的 RSSI 采样电路](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=2)



\[查看 FB2M5KRR Rev B，第 9 页表 7 的 RSSI 电压和响应度](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=9)



3｜怎么验证 RSSI 能在链路掉线前发出预警？



先用实际线束建立基线，固定发送速率、数据模式和测量条件。再用适配 POF 的受控衰减装置逐步降低接收光功率，同时记录 RSSI 电压、CRC 错误和链路状态。分别找到开始告警、开始报错和链路断开的位置，并在设备规定的供电、温度和线长条件下复测。



对间歇发送的设备，应分别记录持续传输和空闲时的 RSSI 表现。FB2M5KRR 的发射端在缺少数据或维持活动的信号时可进入休眠并熄光。告警逻辑应结合发送状态或有效的测量窗口，避免把正常空闲计为线束衰减。



\[查看 FB2M5KRR Rev B，第 1 页休眠说明及第 6 页 RSSI 曲线](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5KRR%20Datasheet%20Revision%20B.pdf#page=6)



\[查看飞尔康中国站 FB2M5KVR 产品页](https://firecomms-cn.com/product-detail.html?model=FB2M5KVR)



\[联系上海芯聚电子评估 FB2M5KRR 或 FB2M5KVR](https://firecomms-cn.com/contact.html)。可提供现有 9 脚接法、主控输入类型、链路速率和需要实现的告警条件。[firecomms-fb2m5krr-fb2m5kvr-rssi-sd-selection](firecomms-fb2m5krr-fb2m5kvr-rssi-sd-selection)
