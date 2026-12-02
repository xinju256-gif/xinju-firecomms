---
title: "Firecomms FB2M5LVR 与 FB2M5LRR 选型：LC 收发器的 9 脚是 SD 还是 RSSI？"
date: "2026-12-01T00:00:00+08:00"
description: "比较两款 LC 光纤收发器的 9 脚功能和 250 Mbps 链路条件，换料前先核对主控读取方式。"
title_en: "Firecomms FB2M5LVR vs. FB2M5LRR: SD or RSSI on pin 9?"
description_en: "Compare the pin 9 diagnostic function and 250 Mbps reach before replacing either LC transceiver."
body_en: |
  Both Firecomms parts use LC optical termination. Choose the diagnostic your host board needs and check the receiver interface before placing an order.

  | Part | Pin 9, datasheet Table 3 | Reference reach at 250 Mbps |
  | --- | --- | --- |
  | [FB2M5LVR](/en/models/fb2m5lvr/) | Signal Detect (SD) | 50 m with 0.5 NA step-index POF |
  | [FB2M5LRR](/en/models/fb2m5lrr/) | Receive Signal Strength Indicator (RSSI) | 50 m with step-index POF |

  ## What to confirm before a board change

  Trace pin 9 on the existing schematic. Check whether the host expects a signal-detect indication or measures received optical signal strength. Also verify levels, terminations and optical link conditions against the relevant revision. The same package and reference reach alone are insufficient to determine electrical compatibility.

  The FB2M5LVR datasheet also lists an 80 m example for a point-to-point 125 Mbps Ethernet link. Keep that example with its operating conditions when planning the link.

  ## Manufacturer references

  - [FB2M5LVR datasheet, Rev. E, pp. 1–2](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5LVR%20Datasheet%20Revision%20E_.pdf)
  - [FB2M5LRR datasheet, Rev. A, pp. 1–2](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5LRR%20Datasheet%20Revision%20A.pdf)
---

两款 Firecomms 收发器都采用 LC 光纤端接。选型时先确认主控需要哪种接收诊断，再核对板级接口。

| 型号 | 原厂表 3 的 9 脚定义 | 250 Mbps 时的参考距离 |
| --- | --- | --- |
| [FB2M5LVR](/models/fb2m5lvr/) | 信号检测（SD） | 0.5 NA 步进型 POF，50 m |
| [FB2M5LRR](/models/fb2m5lrr/) | 接收信号强度指示（RSSI） | 步进型 POF，50 m |

## 旧板换料前要核对什么？

先在原理图上找到 9 脚，确认主控读取的是信号检测状态，还是接收光信号强度。再按各自规格书核对电平、端接和链路条件。即使光口与参考距离相同，也要按主控的实际接法验证。

FB2M5LVR 规格书还列出点对点 125 Mbps 以太网下的 80 m 示例。设计所在速率的链路时，应按对应测试条件核算距离。

## 原厂资料

- [FB2M5LVR 原厂规格书 Rev. E，第 1–2 页](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5LVR%20Datasheet%20Revision%20E_.pdf)
- [FB2M5LRR 原厂规格书 Rev. A，第 1–2 页](https://www.firecomms.com/contentFiles/technicalDocuments/FB2M5LRR%20Datasheet%20Revision%20A.pdf)
