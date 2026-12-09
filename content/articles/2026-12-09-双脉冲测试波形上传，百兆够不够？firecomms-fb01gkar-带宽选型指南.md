---
title: 双脉冲测试波形上传，百兆够不够？Firecomms FB01GKAR 带宽选型指南
date: 2026-12-09T15:02:00.000+08:00
description: 双脉冲测试的波形上传带宽，要同时核算单次记录大小、平均数据量和上传时限。本文用四通道、每通道 25 万点的示例，说明为什么平均仅 32
  Mbps 的链路，在 50 ms 上传时限下至少需要 320 Mbps 应用层吞吐，并给出 Firecomms FB01GKAR＋KD1053 的选型条件。
draft: false
title_en: Is 100 Mbps Enough for Double Pulse Test Waveforms? A Firecomms
  FB01GKAR Bandwidth Guide
description_en: Double pulse test waveform uploads must meet both sustained
  throughput and per-record deadlines. This four-channel example shows why 2 MB
  captures averaging just 32 Mbps still require at least 320 Mbps of application
  throughput to meet a 50 ms upload deadline. It also explains when to evaluate
  the Firecomms FB01GKAR with the KD1053 PHY.
body_en: >-
  Whether 100 Mbps is enough for a double pulse test depends on both average
  data volume and the deadline for each waveform upload. Two 2 MB records per
  second average 32 Mbps. If each record must reach the host within 50 ms, the
  upload requires at least 320 Mbps of application throughput. A Gigabit plastic
  optical fiber link using the Firecomms FB01GKAR and KD1053 is a candidate.
  Verify the end-to-end time with actual waveform data.




  1 | How large is one double pulse test capture?




  A double pulse test can capture drain-source voltage VDS, drain current ID, gate-source voltage VGS, and other signals together. Calculate the data size from the number of exported channels, samples per channel, and bytes stored per sample.




  At 500 MS/s over 0.5 ms, each channel records 250,000 samples. If four channels are uploaded as 16-bit integers, the raw capture size is:




  4 channels × 250,000 samples × 2 bytes = 2,000,000 bytes = 2 MB.




  This example uses decimal MB and excludes timestamps, record headers, and protocol overhead. If samples from a 12-bit ADC are stored as 16-bit integers, count two bytes per sample. For CSV exports, use the measured file size.




  \[See the Tektronix double pulse testing application note, p. 22, for a multichannel capture example](https://map-assets.tek.com/map-assets/amr/pdf/AMR_AN_PDF_75W-61623-4_AFG_Oscilloscope_Double_Pulse_Test_App_Note_040725.pdf#page=22)




  2 | Why can a link averaging 32 Mbps still miss its deadline at 100 Mbps?




  Uploading two 2 MB records per second gives 2 MB × 2 × 8 = 32 Mbps on average. Use that figure to determine whether records will back up over sustained operation.




  Calculate the deadline separately. A 2 MB capture is 16 Mb. Dividing by 0.05 s gives 320 Mbps. At a nominal 100 Mbps line rate, transmitting the raw 2 MB alone takes at least 160 ms. At a nominal 1 Gbps line rate, the lower bound is 16 ms. Actual completion time also includes packetization, host processing, and acknowledgments as applicable.




  If the acquisition board can buffer captures and each record only needs to arrive before the next test, 100 Mbps may be worth testing. If every 2 MB record must arrive within 50 ms, a 100 Mbps link cannot meet that deadline. Gigabit has enough nominal line rate for evaluation. Measure whether the board and host actually deliver the required application throughput.




  3 | How do you verify a 50 ms deadline with the FB01GKAR and KD1053?




  The Firecomms FB01GKAR with the KD1053 PHY supports 100 Mbps and 1 Gbps Ethernet over POF. Table 2 on p. 1 of the Revision Orig datasheet lists application distances over step-index POF of 40 m at 1 Gbps and 100 m at 100 Mbps. Actual distance depends on installation and operating rate. If the project needs Gigabit throughput, qualify the installed cable in Gigabit mode.




  Define the start and end of the measurement. For example, start when the acquisition board marks the record ready and finish when the host has received and validated the entire record. Repeat the test with the intended production export format. Log completion times, the slowest transfer, and peak buffer use. If the host also needs to save or process the record within the deadline, include those steps in the measurement.




  \[See the Firecomms FB01GKAR datasheet, Revision Orig, p. 1, Table 2, and p. 3 for Gigabit operation](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=1)




  \[Search part numbers on Firecomms China](https://firecomms-cn.com/en/product-index.html)




  \[Contact Shanghai SIMACITY to evaluate an FB01GKAR link for double pulse testing](https://firecomms-cn.com/en/contact.html). Include the channel count, samples per channel, exported record size, maximum test frequency, upload deadline, and cable length.[firecomms-fb01gkar-double-pulse-test-waveform-bandwidth](firecomms-fb01gkar-double-pulse-test-waveform-bandwidth)
---
双脉冲测试上传波形，百兆够不够，要同时看平均数据量和每次采集后的上传时限。以单次 2 MB、每秒两次为例，平均应用数据量为 32 Mbps。如果每条记录必须在 50 ms 内到达上位机，单次上传就需要至少 320 Mbps 应用层吞吐。满足该时限的方案可评估 Firecomms FB01GKAR＋KD1053 千兆塑料光纤链路，并用实际数据验证端到端时间。



1｜一条双脉冲波形到底有多大？



双脉冲测试可同时记录漏源电压 VDS、漏极电流 ID、栅源电压 VGS 等信号。计算上传体积时，使用实际导出的通道数、每通道点数和每点字节数。



设采集板以 500 MS/s 记录 0.5 ms，每通道就是 250,000 点。如果四个通道都要上传，每点以 16 位整数存储，单次原始数据量为：



4 通道 × 250,000 点 × 2 字节 = 2,000,000 字节 = 2 MB。



这里使用十进制 MB，且尚未计入时间戳、记录头和协议开销。如果 ADC 为 12 位，但导出格式按 16 位存储，就按每点 2 字节计算。若设备输出 CSV，直接用实际导出文件大小核算。



\[查看 Tektronix 双脉冲测试应用笔记，第 22 页多通道波形示例](https://map-assets.tek.com/map-assets/amr/pdf/AMR_AN_PDF_75W-61623-4_AFG_Oscilloscope_Double_Pulse_Test_App_Note_040725.pdf#page=22)



2｜平均只有 32 Mbps，为什么百兆仍可能不够？



每秒上传两条 2 MB 记录，平均数据量为 2 MB × 2 × 8 = 32 Mbps。这个数值用来判断长时间运行时，数据是否会持续积压。



单次上传时限需要另外算。2 MB 相当于 16 Mb，除以 0.05 s 得到 320 Mbps。如果按百兆线路速率计算，仅传这 2 MB 的理论下限就已经是 160 ms。按千兆线路速率计算，理论下限为 16 ms。实际耗时还要计入封包、主机处理与确认等开销。



如果采集板能缓存记录，且设备允许在下一次测试前上传完，百兆可以进入实测评估。如果要求每条 2 MB 记录在 50 ms 内到达上位机，百兆无法满足这一时限。千兆提供了足够的标称线路速率，仍需实测采集板和上位机能否持续达到所需吞吐。



3｜选 FB01GKAR＋KD1053 时，怎样验证 50 ms 指标？



Firecomms FB01GKAR 搭配 KD1053 PHY 支持 100 Mbps 和 1 Gbps 的 POF 以太网方案。原厂规格书 Revision Orig 第 1 页表 2 给出的阶跃型 POF 应用距离为 1 Gbps 时 40 米、100 Mbps 时 100 米。实际距离取决于安装条件和工作速率。若项目需要千兆吞吐，应按千兆模式在实际线束上完成验证。



实测时，先统一计时起点和终点。例如从采集板宣布记录可读，到上位机收齐并校验整条记录。用计划量产的导出格式重复上传，记录完成时间、最慢一次耗时和缓存峰值。如果主机还要在时限内落盘或完成计算，应将对应步骤纳入计时。



\[查看 Firecomms FB01GKAR 原厂规格书 Revision Orig，第 1 页表 2 与第 3 页千兆工作条件](https://www.firecomms.com/contentFiles/technicalDocuments/FB01GKAR-Datasheet-Revision-Orig.pdf#page=1)



\[查看飞尔康中国站产品型号检索](https://firecomms-cn.com/product-index.html)



\[联系上海芯聚电子评估双脉冲测试的 FB01GKAR 链路](https://firecomms-cn.com/contact.html)。可提供实际通道数、每通道点数、导出记录大小、最大测试频率、上传时限及线长。[firecomms-fb01gkar-double-pulse-test-waveform-bandwidth](firecomms-fb01gkar-double-pulse-test-waveform-bandwidth)
