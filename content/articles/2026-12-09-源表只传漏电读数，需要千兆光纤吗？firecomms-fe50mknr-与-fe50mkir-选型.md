---
title: 源表只传漏电读数，需要千兆光纤吗？Firecomms FE50MKNR 与 FE50MKIR 选型
date: 2026-12-09T15:15:00.000+08:00
description: 源表只上传静态漏电读数、量程和状态时，可先按帧长度、上报频率与串行格式核算链路速率。本文以 Firecomms FE50MKNR 和
  FE50MKIR 为例，说明如何核对 TTL 接口、接收极性，以及断纤后如何识别旧读数。
draft: false
title_en: Does SMU Leakage Readback Need Gigabit Fiber? Choosing Firecomms
  FE50MKNR or FE50MKIR
description_en: For an SMU that reports static leakage readings, range, and
  status, estimate the required serial rate from frame size and reporting
  frequency. This guide uses the Firecomms FE50MKNR and FE50MKIR to explain TTL
  interface checks, receiver polarity, and how to reject stale readings after
  link loss.
body_en: >-
  For a source measure unit (SMU) that sends only digitized leakage readings,
  range, and status, start by evaluating a serial plastic optical fiber (POF)
  link. At 32 bytes per frame and 100 frames per second, UART 8N1 uses about 32
  kbit/s in the upload direction. If the measurement front end exposes a
  TTL-compatible serial interface, evaluate the Firecomms FE50MKNR or FE50MKIR
  and verify electrical levels, receiver polarity, and response time.




  1 | How much bandwidth does SMU leakage readback need?




  Start with the actual frame sent by the front end. Suppose a 32-byte frame includes the current reading, range, status, and protocol fields. UART 8N1 sends one start bit, eight data bits, and one stop bit per byte:




  32 bytes/frame × 10 bits/byte × 100 frames/second = 32,000 bit/s.




  At 115,200 bit/s, one frame takes about 2.78 ms to transmit. The time until the controller receives a reading also depends on measurement settling, request and response timing, inter-frame gaps, and software processing. If the instrument also uploads raw waveforms, recalculate using the actual record size and upload deadline.




  2 | How do you choose between the FE50MKNR and FE50MKIR?




  Page 1 of Firecomms Rev B lists both parts as DC-to-50 MBd OptoLock transceivers supporting 3.3 V or 5 V and operation from −40 °C to +85 °C. Both transmitters are non-inverting. With light present, the FE50MKNR receiver outputs high and the FE50MKIR receiver outputs low.




  Check the far-end receiver in each traffic direction. If the local UART idles high and the far-end UART also expects a high idle level, evaluate the FE50MKNR at the receiving end. For the FE50MKIR, check whether the circuit or controller already applies inversion. Measure the idle level, start bit, and received data. If the receiver and controller use different supply rails, verify output levels against the controller input specifications.




  If the SMU board exposes only RS-485 A/B terminals, retain the appropriate differential interface circuit or use a suitable fiber converter. The FE50MK series uses a TTL-compatible data input and a TTL-compatible push-pull CMOS receiver output.




  \[Read the Firecomms FE50MKIR and FE50MKNR datasheet, Rev B, pp. 1–2, for part selection, pinout, and the application circuit](https://www.firecomms.com/contentFiles/technicalDocuments/FE50MKIR%20FE50MKNR%20Data%20Sheet%20Revision%20B.pdf#page=1)




  3 | Why test fiber disconnection and compare low-current readings?




  Test fiber disconnection, reconnection, and a receiver-only restart. Use sequence numbers, timestamps, or a timeout to detect stale readings. Measure when the first valid reading arrives after recovery. A steady serial idle level alone cannot tell the controller whether the displayed reading is still current.




  Then compare leakage readings with communication idle and during continuous transmission. Keep the load, range, and integration settings the same. If readings shift, check front-end power, coupling from digital activity, fixture insulation, and driven guarding. The fiber carries digitized readings. Leakage and noise in the measurement circuit need separate verification.




  \[See the Keithley 4200A-SMU manual, Section 6, for low-current measurement and guarding](https://www.tek.com/tw/-/media/documents/4200a-smu-900-01a_dec_2020.pdf#page=112)




  \[Search part numbers on Firecomms China](https://firecomms-cn.com/en/product-index.html)




  \[Contact Shanghai SIMACITY to evaluate an SMU readback link](https://firecomms-cn.com/en/contact.html). Include the endpoint interfaces, serial rate, frame length, shortest and longest cable runs, and how the system should handle readings after link loss.[smu-leakage-readback-firecomms-fe50mknr-fe50mkir-selection](smu-leakage-readback-firecomms-fe50mknr-fe50mkir-selection)
---
源表在静态漏电测试中只上传数字读数、量程和状态时，通常可以先评估串行塑料光纤（POF）链路。以每帧 32 字节、每秒 100 帧为例，采用 UART 8N1 格式时，上传方向的线路数据量约为 32 kbit/s。若源表前端已提供 TTL 兼容的串行接口，可评估 Firecomms FE50MKNR 或 FE50MKIR，再根据接口电平、接收极性和响应时限做验证。



1｜源表的漏电读数回传，带宽怎么算？



从前端实际发送的帧长度开始算。假设每帧共 32 字节，包含电流读数、量程、状态和协议字段。UART 8N1 每发送 1 字节，需要 1 个起始位、8 个数据位和 1 个停止位，因此：



32 字节/帧 × 10 位/字节 × 100 帧/秒 = 32,000 bit/s。



若设置为 115,200 bit/s，单帧的串行发送时间约为 2.78 ms。实际读数何时到达主控，还取决于测量建立时间、请求与应答、帧间间隔和软件处理。若设备也上传原始波形，应使用实际记录大小和上传时限重新计算。



2｜FE50MKNR 与 FE50MKIR，怎样按源表接口选择？



Firecomms 原厂规格书 Rev B 第 1 页显示，两款均为 DC–50 MBd OptoLock 收发器，支持 3.3 V 或 5 V 供电，工作温度为 −40 °C 至 +85 °C。两款发射端均为非反相。接收端有光时，FE50MKNR 输出高电平，FE50MKIR 输出低电平。



选型时按数据传输方向核对远端接收器。如果近端的标准 UART 空闲为高，且远端 UART 也需要空闲为高，可先评估远端使用 FE50MKNR。若用 FE50MKIR，应核对原电路或主控是否配置了反相，并实测空闲、起始位和接收数据。两端使用不同供电时，还要检查输出电平与主控输入规格。



如果源表板卡只引出 RS-485 A/B 端子，应保留匹配的差分接口电路或使用合适的光纤转换设备。FE50MK 系列的数据输入是 TTL 兼容接口，接收端为 TTL 兼容的推挽 CMOS 输出。



\[查看 Firecomms FE50MKIR／FE50MKNR 规格书 Rev B，第 1 页表 1 和第 2 页引脚及应用电路](https://www.firecomms.com/contentFiles/technicalDocuments/FE50MKIR%20FE50MKNR%20Data%20Sheet%20Revision%20B.pdf#page=1)



3｜样机通信正常后，为什么还要做断纤与低电流读数对照？



先测试断纤、光纤重连和接收板单独重启。主控侧可以用序号、时间戳或超时判断读数是否过期，复测链路恢复后首个有效读数何时到达。只观察串口空闲电平，无法判断当前显示的读数是否还有效。



然后在相同负载、量程和积分设置下，对比通信空闲与持续发送时的漏电读数。若读数发生变化，继续检查前端供电、板内数字活动，以及夹具的绝缘和驱动屏蔽。光纤负责传输已经数字化的读数，测量回路的漏电和噪声需要单独验证。



\[查看 Keithley 4200A-SMU 手册，第 6 节低电流测量与驱动屏蔽](https://www.tek.com/tw/-/media/documents/4200a-smu-900-01a_dec_2020.pdf#page=112)



\[查看飞尔康中国站产品型号检索](https://firecomms-cn.com/product-index.html)



\[联系上海芯聚电子评估源表读数回传链路](https://firecomms-cn.com/contact.html)。可提供两端电接口、串口速率、帧长度、最短与最长线束，以及断链后读数应如何处理。[smu-leakage-readback-firecomms-fe50mknr-fe50mkir-selection](smu-leakage-readback-firecomms-fe50mknr-fe50mkir-selection)
