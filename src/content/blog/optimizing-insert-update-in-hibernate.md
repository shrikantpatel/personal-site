---
title: "Optimizing inserts \\ updates in hibernate"
pubDate: 2014-01-30
tags: ["java", "hibernate"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2014/01/30/optimizing-insert-update-in-hibernate/"
---

<p><span style="text-decoration:underline;"><strong><span style="color:#000000;text-decoration:underline;">Optimizing insert \ update</span></strong></span></p>
<p><span style="color:#000000;">(the previous article was about <a href="https://blogshri.wordpress.com/2014/01/30/optimizing-insertupdates-and-fetch-in-hibernate/"><span style="color:#000000;">optimizing fetches</span></a>)</span></p>
<p><span style="color:#000000;">Lets says we have big table or small with big clob \ blob column. We trying to perform a big set of inserts or updates on this table. For simplicity this example will look like .. </span></p>
<p><span style="color:#808080;">// begin transaction</span></p>
<p><span style="color:#808080;">for (i = 0; i &lt; 100000; i++) {</span><br />
<span style="color:#808080;">                    TestTable tt = new TestTable();</span><br />
<span style="color:#808080;">                    tt.setValue(t);</span><br />
<span style="color:#808080;">                    tt.setCharStorage(charStorage);  // big clob, say we storing some file</span><br />
<span style="color:#808080;">                    //tt.setId(Long.valueOf(i)); // using hibernate sequence so not required</span><br />
<span style="color:#808080;">                    session.save(tt);</span><br />
<span style="color:#808080;">}</span></p>
<p><span style="color:#808080;">//end transaction</span></p>
<p><span style="color:#000000;">In case the memory foot print of the application is huge &#8211; </span></p>
<p><a href="https://blogshri.wordpress.com/wp-content/uploads/2014/01/capture1.png"><img data-attachment-id="249" data-permalink="https://blogshri.wordpress.com/2014/01/30/optimizing-insert-update-in-hibernate/capture1/" data-orig-file="https://blogshri.wordpress.com/wp-content/uploads/2014/01/capture1.png" data-orig-size="404,322" data-comments-opened="1" data-image-title="Capture1" data-image-description="" data-image-caption="" data-large-file="https://blogshri.wordpress.com/wp-content/uploads/2014/01/capture1.png?w=404" loading="lazy" class="alignnone size-thumbnail wp-image-249" alt="Capture1" src="https://blogshri.wordpress.com/wp-content/uploads/2014/01/capture1.png?w=150" width="150" height="119" srcset="https://blogshri.wordpress.com/wp-content/uploads/2014/01/capture1.png?w=150 150w, https://blogshri.wordpress.com/wp-content/uploads/2014/01/capture1.png?w=300 300w" sizes="auto, (max-width: 150px) 100vw, 150px" /></a></p>
<p>As seen in jconsole my process memory jumped from 5MB initial to 53 MB. The reason for this hibernate is cache all the newly create test table object in session cache. Once the transaction completes the memory usage comes down. It has potential of giving out of memory error.</p>
<p>We can avoid this by using batch inserts and updates. <span style="line-height:1.5em;">We would use below code, </span></p>
<p>// begin transaction</p>
<p>for (i = 0; i &lt; 100000; i++) {<br />
TestTable tt = new TestTable();<br />
tt.setValue(t);<br />
tt.setCharStorage(charStorage);  // big clob, say we storing some file<br />
//tt.setId(Long.valueOf(i)); // using hibernate sequence so not required<br />
session.save(tt);</p>
<p>if ( i%50 == 0 ) { //50 is our batch size.<br />
session.flush();<br />
session.clear();<br />
}<br />
} // end of for loop</p>
<p><span style="line-height:1.5em;">//end transaction</span></p>
<p>Now this code is place, the memory usage hardly increases.</p>
<p><a href="https://blogshri.wordpress.com/wp-content/uploads/2014/01/capture3.png"><img data-attachment-id="251" data-permalink="https://blogshri.wordpress.com/2014/01/30/optimizing-insert-update-in-hibernate/capture3/" data-orig-file="https://blogshri.wordpress.com/wp-content/uploads/2014/01/capture3.png" data-orig-size="379,333" data-comments-opened="1" data-image-title="Capture3" data-image-description="" data-image-caption="" data-large-file="https://blogshri.wordpress.com/wp-content/uploads/2014/01/capture3.png?w=379" loading="lazy" class="alignnone size-thumbnail wp-image-251" alt="Capture3" src="https://blogshri.wordpress.com/wp-content/uploads/2014/01/capture3.png?w=150" width="150" height="131" srcset="https://blogshri.wordpress.com/wp-content/uploads/2014/01/capture3.png?w=150 150w, https://blogshri.wordpress.com/wp-content/uploads/2014/01/capture3.png?w=300 300w" sizes="auto, (max-width: 150px) 100vw, 150px" /></a></p>
<p>If i was not using sequence generator for my primary key, i would have also used hibernate property</p>
<p>&lt;property name=&#8221;hibernate.jdbc.batch_size&#8221;&gt;50&lt;/property&gt;</p>
<p><span style="line-height:1.5em;">Hibernate disables insert batching at the JDBC level transparently if you use an identity identifier generator.</span></p>
<p>This same approach works for updates as well.</p>
<p>Link to hibernate documentation on batching. <a href="http://docs.jboss.org/hibernate/orm/3.3/reference/en-US/html/batch.html">http://docs.jboss.org/hibernate/orm/3.3/reference/en-US/html/batch.html</a></p>
