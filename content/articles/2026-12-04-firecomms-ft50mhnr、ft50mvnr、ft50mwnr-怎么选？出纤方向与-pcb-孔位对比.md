---
title: Firecomms FT50MHNR、FT50MVNR、FT50MWNR 怎么选？出纤方向与 PCB 孔位对比
date: 2026-12-04T14:17:00.000+08:00
description: Firecomms FT50MHNR、FT50MVNR 和 FT50MWNR 都是 DC–50 MBd 非反相 RedLink
  光纤发射器，分别采用水平、竖直和 30° 倾斜封装。本文依据 FT50MxxR Rev G 原厂规格书，说明如何根据机壳开口、PCB
  孔位和线束弯曲空间选型。
draft: false
title_en: "Firecomms FT50MHNR vs FT50MVNR vs FT50MWNR: Fiber Exit Direction and
  PCB Footprint"
description_en: The Firecomms FT50MHNR, FT50MVNR, and FT50MWNR are DC-to-50 MBd
  non-inverting RedLink fiber optic transmitters with horizontal, vertical, and
  30° tilted packages. This guide uses the FT50MxxR Rev G datasheet to compare
  enclosure openings, PCB hole locations, and cable bend clearance.
body_en: >-
  The Firecomms FT50MHNR, FT50MVNR, and FT50MWNR provide horizontal, vertical,
  and 30° tilted fiber exits, respectively. All three are non-inverting DC-to-50
  MBd RedLink fiber optic transmitters. Choose the required plug access
  direction first, then check the corresponding PCB hole locations, insertion
  and removal clearance, and minimum cable bend radius.




  \## When should you choose a horizontal, vertical, or 30° tilted package?




  \- \*\*FT50MHNR, horizontal.\*\* Use it for layouts where the plug moves parallel to the PCB and the enclosure opening is near the board edge. Check plug boot clearance, latch access, and removal space.


  \- \*\*FT50MVNR, vertical.\*\* Use it where the fiber connects from above the PCB. Check lid clearance, insertion travel, and room for the connected cable to turn. The manufacturer’s drawing also shows an optional mounting hole for a self-tapping screw.


  \- \*\*FT50MWNR, 30° tilted.\*\* Evaluate angled access when the enclosure restricts entry from the board edge or directly above the board. Test-fit the production plug to check latch access and clearance between the cable boot, brackets, and nearby components.




  See the \[Firecomms FT50MxxR datasheet, Rev G, p. 1, Table 1](https://www.firecomms.com/contentFiles/technicalDocuments/FT50MxxR-Datasheet-Rev-G.pdf#page=1) for part numbers and orientations, and \[p. 6, Figure 6](https://www.firecomms.com/contentFiles/technicalDocuments/FT50MxxR-Datasheet-Rev-G.pdf#page=6) for the vertical mounting hole.




  \## Can the FT50MWNR use a PCB laid out for the FT50MHNR?




  Check the footprint before using an FT50MWNR on a board designed for the FT50MHNR. The Rev G top-view drawings show \*\*7.62 mm between the PCB hole rows for the horizontal package and 8.70 mm for the 30° tilted package\*\*. The power and data input functions can match while the hole locations differ. Before placing the new part in the PCB layout, verify pin 1 orientation, retaining-pin locations, and where the optical port sits relative to the board edge.




  \- \[FT50MHNR horizontal package and PCB hole pattern, Rev G, p. 5, Figure 4](https://www.firecomms.com/contentFiles/technicalDocuments/FT50MxxR-Datasheet-Rev-G.pdf#page=5)


  \- \[FT50MVNR vertical package and PCB hole pattern, Rev G, p. 6, Figure 6](https://www.firecomms.com/contentFiles/technicalDocuments/FT50MxxR-Datasheet-Rev-G.pdf#page=6)


  \- \[FT50MWNR tilted package and PCB hole pattern, Rev G, p. 7, Figure 8](https://www.firecomms.com/contentFiles/technicalDocuments/FT50MxxR-Datasheet-Rev-G.pdf#page=7)




  \## Which electrical and optical specifications do the three parts share?




  All three use a \*\*650 nm RCLED\*\* and a TTL-compatible non-inverting input. They support a \*\*3.3 V or 5 V supply with ±10% tolerance\*\* and an operating temperature range of \*\*−40 °C to +85 °C\*\*.




  Table 6 on p. 4 of Rev G specifies a peak transmitter output of \*\*−6 to +2 dBm\*\*, measured with a large-area detector after coupling into \*\*0.5 m of 1 mm plastic optical fiber with a numerical aperture of 0.5\*\*. After changing package orientation, remeasure received power with the actual receiver and installed cable assembly. Check whether the revised cable route, connectors, or bends affect link margin.




  \[See Firecomms FT50MxxR Rev G, p. 4, Table 6 and the test conditions](https://www.firecomms.com/contentFiles/technicalDocuments/FT50MxxR-Datasheet-Rev-G.pdf#page=4)




  \## What should you verify before releasing the PCB?




  1. With the enclosure in place, confirm that the production plug can fully seat, latch, and be removed.


  2. Close the enclosure and check the cable route against the cable assembly’s minimum bend radius.


  3. Recheck received optical power and communication with the planned production cable assembly and receiver.




  \- \[Search Firecomms part numbers on the China site](https://firecomms-cn.com/en/product-index.html)


  \- \[Contact Shanghai SIMACITY to review the FT50MHNR, FT50MVNR, or FT50MWNR](https://firecomms-cn.com/en/contact.html). Include the board-edge drawing, enclosure clearance, required fiber exit direction, and existing cable part number.[firecomms-ft50mhnr-ft50mvnr-ft50mwnr-pcb-selection](firecomms-ft50mhnr-ft50mvnr-ft50mwnr-pcb-selection)
---
Firecomms FT50MHNR、FT50MVNR 和 FT50MWNR 分别适用于水平、竖直和 30° 倾斜出纤。三款都是 DC–50 MBd 非反相 RedLink 光纤发射器。选型时先确定光纤插头从哪个方向进出，再按对应型号核对 PCB 孔位、插拔行程和线束最小弯曲半径。



\## 水平、竖直和 30° 倾斜封装分别适合什么布局？



\- \*\*FT50MHNR，水平款。\*\* 适合插头沿 PCB 板面方向进出、机壳开口靠近板边的布局。重点检查插头尾部、锁扣操作和拔出行程。

\- \*\*FT50MVNR，竖直款。\*\* 适合从 PCB 上方接入光纤的布局。重点检查上盖净高、插头插入行程，以及线束接入后转弯的空间。原厂机械图还给出了可选的自攻螺钉安装孔。

\- \*\*FT50MWNR，30° 倾斜款。\*\* 当板边进线或板上方进线受到结构限制时，可以评估斜向接入。试装时应带上实际光纤插头，核对锁扣能否操作，以及尾部转弯时是否碰到挡板或相邻器件。



型号与方向见 \[Firecomms FT50MxxR 原厂规格书 Rev G，第 1 页表 1](https://www.firecomms.com/contentFiles/technicalDocuments/FT50MxxR-Datasheet-Rev-G.pdf#page=1)。竖直款固定孔见 \[第 6 页图 6](https://www.firecomms.com/contentFiles/technicalDocuments/FT50MxxR-Datasheet-Rev-G.pdf#page=6)。



\## FT50MHNR 可以换成 FT50MWNR，沿用旧 PCB 吗？



若旧板按 FT50MHNR 原厂图纸设计，改用 FT50MWNR 时需要重新核对封装。Rev G 的 PCB 顶视图中，\*\*水平款两排孔位间距为 7.62 mm，30° 倾斜款为 8.70 mm\*\*。即使原理图中的供电和数据输入功能相同，孔位仍有差异。将新型号导入 PCB 前，应核对 1 脚方向、固定脚位置和光口相对板边的位置。



\- \[FT50MHNR 水平封装及 PCB 孔位，Rev G 第 5 页图 4](https://www.firecomms.com/contentFiles/technicalDocuments/FT50MxxR-Datasheet-Rev-G.pdf#page=5)

\- \[FT50MVNR 竖直封装及 PCB 孔位，Rev G 第 6 页图 6](https://www.firecomms.com/contentFiles/technicalDocuments/FT50MxxR-Datasheet-Rev-G.pdf#page=6)

\- \[FT50MWNR 倾斜封装及 PCB 孔位，Rev G 第 7 页图 8](https://www.firecomms.com/contentFiles/technicalDocuments/FT50MxxR-Datasheet-Rev-G.pdf#page=7)



\## 三款的光电规格有哪些共通点？



三款均采用 \*\*650 nm RCLED\*\* 和 TTL 兼容的非反相输入，支持 \*\*3.3 V 或 5 V 供电，容差为 ±10%\*\*，工作温度范围为 \*\*−40 °C 至 +85 °C\*\*。



Rev G 第 4 页表 6 给出的发射峰值光功率为 \*\*−6 至 +2 dBm\*\*。这一数值是在光耦合进 \*\*0.5 m、直径 1 mm、数值孔径 0.5 的塑料光纤\*\*后，用大面积探测器测得。样机换封装后，应使用实际接收器和装机线束复测接收光功率。重点检查改变后的走线路径、连接器和弯折是否影响链路余量。



\[查看 Firecomms FT50MxxR Rev G，第 4 页表 6 及测试条件](https://www.firecomms.com/contentFiles/technicalDocuments/FT50MxxR-Datasheet-Rev-G.pdf#page=4)



\## PCB 定版前，样机要确认什么？



1. 带机壳试装实际插头，确认能完全插入、锁定并拔出。

2. 盖上机壳后检查线束走向，按线束规格核对最小弯曲半径。

3. 使用量产计划中的线束和接收器，复测收端光功率及通信结果。



\- \[查看飞尔康中国站型号检索](https://firecomms-cn.com/product-index.html)

\- \[联系上海芯聚电子核对 FT50MHNR、FT50MVNR 或 FT50MWNR](https://firecomms-cn.com/contact.html)。可提供 PCB 板边图、机壳净高、出纤方向和现用线束型号。[firecomms-ft50mhnr-ft50mvnr-ft50mwnr-pcb-selection](firecomms-ft50mhnr-ft50mvnr-ft50mwnr-pcb-selection)
