---
title: "DynaTrace Error – Could not find agent library in absolute path"
pubDate: 2012-09-22
tags: ["java", "dynatrace"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2012/09/22/dynatrace-error-could-not-find-agent-library-in-absolute-path/"
---

<p>In DynaTrace we need to install the agent on the JVM what requires performance monitoring. Once the agent is installed you can start the process that you want to instrument dynamically as</p>
<p>spatel@xyz:~&gt; java <strong>-agentpath:/home/spatel/dynatrace-3.5.0/agent/lib64/libdtagent.so</strong>=name=xyz,server=dynatraceserver InfiniteLoop</p>
<p>Sometime you may get this error,</p>
<p>spatel@xyz:~&gt; java <strong>-agentpath:/home/spatel/dynatrace-3.5.0/agent/lib64/libdtagent.so</strong>=name=xyz,server=dynatraceserver InfiniteLoop<br />
Error occurred during initialization of VM<br />
Could not find agent library in absolute path: /home/spatel/dynatrace-3.5.0/agent/lib64/libdtagent.so</p>
<div>
<p>This error is little misleading, it somehow feels that the agent is not available at that location. But if you go and check the libdtagent.so is available.</p>
<p>The real issue here is the agent that installed in compatible with the JVM. In the above case the the JVM is 32 bit and dynatrace agent installed is 64 bit. So we install the dynatrace 32 bit agent and it resolves the issue.</p>
<p>spatel@xyz:~&gt; java &#8211;<strong>agentpath:/home/spatel/dynatrace-3.5.0/agent/lib/libdtagent.so</strong>=name=xyz,server=dynatraceserver InfiniteLoop<br />
2012-05-29 09:45:49 info [native] CPU0: cpu MHz: 2666.7610 (min/max MHz: 0.0000/ 0.0000) cpu has TSC: yes, ConstantTSC: yes<br />
2012-05-29 09:45:49 info [native] CPU1: cpu MHz: 2666.7610 (min/max MHz: 0.0000/ 0.0000) cpu has TSC: yes, ConstantTSC: yes<br />
2012-05-29 09:45:49 info [native] High-resolution hardware timer detected.<br />
2012-05-29 09:45:49 info [native] &#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;<br />
2012-05-29 09:45:49 info [native] dynaTrace Agent for Java (c) 2004-2010 dynaTrace software GmbH, <a href="http://www.dynatrace.com" rel="nofollow">http://www.dynatrace.com</a><br />
2012-05-29 09:45:49 info [native] &#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;<br />
2012-05-29 09:45:49 info [native] Version &#8230;&#8230;&#8230;&#8230;&#8230;&#8230;&#8230; 3.5.0.2248 , build date Oct 27 2010<br />
2012-05-29 09:45:49 info [native] Command line is java -agentpath:/home/spatel/dynatrace-3.5.0/agent/lib/libdt</p>
</div>
