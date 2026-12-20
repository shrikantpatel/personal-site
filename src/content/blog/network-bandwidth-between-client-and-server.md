---
title: "Network bandwidth between client and server"
pubDate: 2017-08-03
tags: ["networking"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2017/08/03/network-bandwidth-between-client-and-server/"
---

<p>I was observing degradation in performance between my client and server on cloud deployment. I was researching if network latency was the issue and how to measure network bandwidth between client and server.</p>
<p>I started by looking at existing tools that would help my investigation. The first tool that i got interested based on my reading of blogs etc was <strong>Iperf3</strong></p>
<p>From my experience so far, its very straight forward and easy to use. Its written in the C.</p>
<ol>
<li><strong>Download the source code.</strong></li>
</ol>
<p>wget <a href="http://downloads.es.net/pub/iperf/iperf-3.1.6.tar.gz">http://downloads.es.net/pub/iperf/iperf-3.1.6.tar.gz</a></p>
<p>tar -xvf iperf-3.1.6.tar.gz</p>
<p>cd iperf-3.1.6</p>
<ol start="2">
<li><strong>Next install the c compiler for building the source code.</strong></li>
</ol>
<p>My environment was AWS, so it easy to install development tools which has c compiler included (and more)</p>
<p>sudo yum groupinstall &#8220;Development Tools&#8221;</p>
<ol start="3">
<li><strong>Compile, build the iperf from code base.</strong></li>
</ol>
<p>sudo -s (I got some permission issue when it tried to install with ec2-user)</p>
<p>./configure; make; make install</p>
<p>(The build will fail on AIX because of this bug &#8211; <a href="https://github.com/esnet/iperf/issues/312" rel="nofollow">https://github.com/esnet/iperf/issues/312</a>)</p>
<ol start="4">
<li><strong>Start iperf on the server using the server mode option</strong></li>
</ol>
<p>./src/iperf3 -s</p>
<ol start="5">
<li><strong>Start iperf on the client using the client mode option</strong></li>
</ol>
<p>./src/iperf3 -x.x.x.x -t 10000</p>
<p>Larger image content at <a href="https://blogshri.wordpress.com/wp-content/uploads/2017/08/iperf.jpg?w=1400">https://blogshri.wordpress.com/wp-content/uploads/2017/08/iperf.jpg?w=1400</a></p>
<p>&nbsp;</p>
<p><img data-attachment-id="433" data-permalink="https://blogshri.wordpress.com/2017/08/03/network-bandwidth-between-client-and-server/iperf/" data-orig-file="https://blogshri.wordpress.com/wp-content/uploads/2017/08/iperf.jpg" data-orig-size="1352,506" data-comments-opened="1" data-image-meta="{&quot;credit&quot;:&quot;Shrikant Patel&quot;,&quot;created_timestamp&quot;:&quot;1501769460&quot;}" data-image-title="iperf" data-image-description="" data-image-caption="" data-large-file="https://blogshri.wordpress.com/wp-content/uploads/2017/08/iperf.jpg?w=1024" loading="lazy" class="alignnone size-full wp-image-433" src="https://blogshri.wordpress.com/wp-content/uploads/2017/08/iperf.jpg" alt="iperf" width="1352" height="506" srcset="https://blogshri.wordpress.com/wp-content/uploads/2017/08/iperf.jpg 1352w, https://blogshri.wordpress.com/wp-content/uploads/2017/08/iperf.jpg?w=150&amp;h=56 150w, https://blogshri.wordpress.com/wp-content/uploads/2017/08/iperf.jpg?w=300&amp;h=112 300w, https://blogshri.wordpress.com/wp-content/uploads/2017/08/iperf.jpg?w=768&amp;h=287 768w, https://blogshri.wordpress.com/wp-content/uploads/2017/08/iperf.jpg?w=1024&amp;h=383 1024w" sizes="auto, (max-width: 1352px) 100vw, 1352px" /></p>
<p>The iperf3 documentation has the details of all the option and possibilities.</p>
