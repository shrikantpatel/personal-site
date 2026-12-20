---
title: "Java One Session Notes"
pubDate: 2016-09-23
tags: ["java"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2016/09/23/java-one-session-notes/"
---

<p>I recently attend java one (2016). My notes from that.</p>
<ul>
<li><strong>Java Technology and Ecosystem: Everything You Wanted to Know</strong>
<ul>
<li>Openjdk and oracle jdk 0 should be be able to use interchangable.</li>
<li>Prefer binary message format over json\xml</li>
</ul>
</li>
</ul>
<ul>
<li><strong>Microservices</strong>
<ul>
<li>N\w latency is never zero.</li>
<li>Containerize  MS as much as possible.</li>
<li><a href="http://jav.mn/dockerjee">http://jav.mn/dockerjee</a></li>
<li>Container &#8211; standardize interface between dev and ops.</li>
<li><a href="https://github.com/eldermoraes/javaoneus2016">https://github.com/eldermoraes/javaoneus2016</a></li>
<li>Jelastic Docker- can migrate the container with its internal state</li>
<li>History &#8211; Monolith &#8211; to maximize the hardware and software cost</li>
<li>Microservices Minus the Hype: How to Build and Why [CON6462] &#8211; PPT greatone.</li>
<li>Api first mindset.</li>
<li>Playdoh principle.</li>
<li>12 factor manifesto.</li>
</ul>
</li>
</ul>
<ul>
<li><strong>Modularization (Java Jigsaw)</strong>
<ul>
<li>Java.base will be base</li>
<li>Only technology implemented in one module</li>
<li>Java &#8211;list-modules</li>
<li>Java &#8211;list-modules java.base</li>
<li>Jlink &#8211; links set of modules and creates runtime.</li>
<li>Dependency and readability graph.</li>
<li>Public != accessible</li>
<li>Classpath and module path can be combined.</li>
</ul>
</li>
</ul>
<ul>
<li><strong>The Developers Guide to Performance Tunning.</strong>
<ul>
<li>Data-lite performance testing anti-pattern.</li>
<li>Even with production volume data is not sufficient, one needs to simulate exact production input.</li>
<li>Find out the dominating consumer of CPU &#8211; Appl, JVM, Kernel, nothing dominating.</li>
</ul>
<ul>
<li>The Diabolical Developer’s Guide to Performance Tuning</li>
</ul>
</li>
</ul>
<ul>
<li><strong>Performance Tuning and How to Upscale to Analyze in a Cluster Deployment</strong>
<ul>
<li>Use IBM Health Center (completely open source)</li>
<li>Works with IBM, open jdk. With oracle JDK does not give profiling info.</li>
<li>JMX &#8211; one connection per client</li>
<li>MQTT &#8211; multiple connection per client</li>
</ul>
<ul>
<li>Symptoms- Lower throughput, higher than expected to CPU, Application unresponsive.</li>
<li>Bottlenecks &#8211; GC, I\O, CPU, Resource contention &#8211; Locking.</li>
<li>Post mortem Tools &#8211; GC logs, Appilcation logs, heap dump, thread dump.</li>
<li>Live monitoring</li>
<li>HealthCenter (IBM tool) avialable in IBM Marketplace. (native agent)</li>
<li>Cloudbased &#8211; ELK stack</li>
<li><a href="https://github.com/RuntimeTools/">https://github.com/RuntimeTools/</a></li>
</ul>
</li>
</ul>
<ul>
<li><strong>Supercharge Your Java Code to Get Optimal Database Performance</strong>
<ul>
<li>Performance = latency * throughput</li>
<li>Latency = time to process UoW</li>
<li>Thoughput = amount of UoW can be execute in parallel</li>
<li>Commit only when needed.</li>
<li>Batching of transaction. Row by Row = Slow by Slow</li>
<li>Put the logic where it makes sense</li>
<li>Does not rollback entire batch &#8211; Insert into test … log errors;</li>
<li>Pls use bind variable</li>
<li><a href="https://github.com/gvenzl/Oracle-JavaOneSuperchargeCodeOptimalDBPerf">https://github.com/gvenzl/Oracle-JavaOneSuperchargeCodeOptimalDBPerf</a></li>
</ul>
</li>
</ul>
<ul>
<li><strong>Threaddump</strong>
<ul>
<li>8 way to take threadump &#8211; jstack, kill -3, Visualvm, JMC, Windows Ctl+break, ThreadMXBean, APMTools, jcmd</li>
<li><a href="https://Blog.fasthread.io">https://Blog.fasthread.io</a></li>
<li>Causes &#8211; Garbage collection or Infinite loop</li>
<li>8 Type of OutofMemory error</li>
<li>Java Heap Space</li>
<li>Thread mill pattern &#8211; Creating new thread</li>
<li>Leprechaun pattern &#8211; Blocking the finalizer thread</li>
<li>RSI &#8211; Repetitive Stress Injury pattern &#8211; Creating unlimited thread</li>
<li>Traffic Jam pattern &#8211; Synchronized method.</li>
</ul>
</li>
</ul>
<ul>
<li><strong>Java 8</strong>
<ul>
<li>Faster than previous version &#8211; Fork\join, ParallelStream</li>
<li>Lambda &#8211; Fewer line of code.</li>
<li>New Solution, Datetime api.</li>
<li>Minimize error @optional</li>
<li>Automated testing important &#8211; to make sure nothing breaks</li>
<li>Performance test &#8211; impact refactoring on performance.</li>
<li><a href="https://github.com/mongodb/morphia">https://github.com/mongodb/morphia</a></li>
<li><a href="http://bit.ly/refJ8">http://bit.ly/refJ8</a></li>
</ul>
</li>
</ul>
<ul>
<li><strong>Hystrix</strong>
<ul>
<li>to track the nake call made without hystrix</li>
<li>Clean any unnecessary calls</li>
<li>Build dashboard around the agent log to track outgoing calls.</li>
</ul>
<ul>
<li>Everything outgoing is around with Hystrix.</li>
<li>Hystrix Audit agent &#8211;</li>
<li>Mindset change &#8211; code for resiliency</li>
<li>Unit test and integration with Wiremock</li>
<li>Hsytrix metric stream.</li>
<li>Turbine &#8211; aggregate all stream in one client.</li>
<li>Hystrix Dashboard &#8211; D3 dashboard.</li>
<li>Netflix Altas &#8211; Analyzing historic data.</li>
<li>Not appcicable to batch and streaming usecase.</li>
<li><a href="https://github.com/billyy/Hystrix-Tutorial">https://github.com/billyy/Hystrix-Tutorial</a></li>
</ul>
</li>
</ul>
<ul>
<li><strong>Art of backward compatibility</strong>
<ul>
<li>Command line serialver argument.</li>
<li>Ignore unknown, define default value &#8211; careful about this.</li>
<li>Semantic Compatibility</li>
<li>Object serialization bypasses constructor.</li>
<li>Custom serialization \deserialization</li>
<li>Bridge method injection</li>
</ul>
</li>
</ul>
<ul>
<li><strong>HTTP2 api</strong>
<ul>
<li>Each request has its own stream.</li>
<li>Each stream has its own flow.</li>
<li>Can reset single stream wiithout impacting others.</li>
<li>Server push</li>
<li>Prioritize of request.</li>
<li>Header Compress (HPACK)</li>
<li>Binary exchange protocol</li>
<li>Completable Future Api</li>
</ul>
</li>
</ul>
<ul>
<li><strong>AWS Lambda</strong>
<ul>
<li><a href="http://www.slideshare.com/derekashmore">www.slideshare.com/derekashmore</a></li>
</ul>
</li>
</ul>
<ul>
<li><strong>Type checking</strong>
<ul>
<li>Used in conjunction with static analysis tool like find bug, can help eleminate runtime exception\ bug.</li>
<li><a href="https://github.com/typetools/checker-framework">https://github.com/typetools/checker-framework</a></li>
</ul>
</li>
</ul>
<ul>
<li><strong>CDI</strong>
<ul>
<li>Java CDI has more to offer over above spring, juice, seam</li>
</ul>
</li>
</ul>
