---
title: "Scala – Function vs Procedural quick sort performance comparison"
pubDate: 2016-07-31
tags: ["scala"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2016/07/31/scala-function-vs-procedural-quick-sort-performance-comparison/"
---

<p>Scala is becoming dominant in many scalable, distributed framework \ toolset. Kafka, Spark, Akka are developed in Scala. I recently had to used both Kafka and Spark, and understanding Scala make it easy to debug the framework code. So i started learning Scala. I am reading <em>Scala By Example. </em></p>
<p>One of first example is quick sort. In that author Martin Odersky describe the imperative (i call it procedural) way vs functional way. Martin explains &#8211; &#8220;But<br />
where the imperative implementation operates in place by modifying the argument array, the functional implementation returns a new sorted array and leaves the argument array unchanged. The functional implementation thus requires more transient memory than the imperative one.&#8221;</p>
<p>So I wanted to find out how performance and memory usage between the 2 approaches. The code is checked in @ <a href="https://github.com/shrikantpatel/scala_learning/blob/master/src/QuickSortComparision.scala" rel="nofollow">https://github.com/shrikantpatel/scala_learning/blob/master/src/QuickSortComparision.scala</a></p>
<p>The output for arraySize (10, 100, 1000, 10000, 100000, 1000000, 50000000) is</p>
<p>**********************************<br />
array size &#8211; 10<br />
Functional Sort Time : 64<br />
Procedural Sort Time : 0<br />
**********************************<br />
array size &#8211; 100<br />
Functional Sort Time : 13<br />
Procedural Sort Time : 0<br />
**********************************<br />
array size &#8211; 1000<br />
Functional Sort Time : 59<br />
Procedural Sort Time : 1<br />
**********************************<br />
array size &#8211; 10000<br />
Functional Sort Time : 75<br />
Procedural Sort Time : 2<br />
**********************************<br />
array size &#8211; 100000<br />
Functional Sort Time : 344<br />
Procedural Sort Time : 12<br />
**********************************<br />
array size &#8211; 1000000<br />
Functional Sort Time : 2159<br />
Procedural Sort Time : 104<br />
**********************************<br />
array size &#8211; 50000000<br />
Functional Sort Time : 112694<br />
Procedural Sort Time : 6390</p>
<p>Below is jconsole snapshot for final run of array size of 50000000. The red highlighted point indicate where the Functional sort completes and the Procedural sort starts. ( I put readline between 2 executions, so i wait for few seconds before 2nd execution).<em><strong> So as obvious we see memory usage in 1.5Gb in functional style vs 0.3Gb in procedural style. Also CPU hovers around 25% for entire duration of functional style.</strong></em></p>
<p><strong><em>I am still learning about Scala. I believe Author&#8217;s reason for putting this in the beginning it to caution developers to being mindful of where to use procedural \ object oriented way and where to use functional way.</em></strong></p>
<p><a href="https://blogshri.wordpress.com/wp-content/uploads/2016/07/quicksortscala_comparision.jpg"><img data-attachment-id="361" data-permalink="https://blogshri.wordpress.com/2016/07/31/scala-function-vs-procedural-quick-sort-performance-comparison/quicksortscala_comparision/" data-orig-file="https://blogshri.wordpress.com/wp-content/uploads/2016/07/quicksortscala_comparision.jpg" data-orig-size="1157,745" data-comments-opened="1" data-image-meta="{&quot;credit&quot;:&quot;Shrikant Patel&quot;,&quot;created_timestamp&quot;:&quot;1469965817&quot;}" data-image-title="QuickSortScala_Comparision" data-image-description="" data-image-caption="" data-large-file="https://blogshri.wordpress.com/wp-content/uploads/2016/07/quicksortscala_comparision.jpg?w=1024" loading="lazy" class="alignnone wp-image-361" src="https://blogshri.wordpress.com/wp-content/uploads/2016/07/quicksortscala_comparision.jpg?w=150" alt="QuickSortScala_Comparision" width="1161" height="751" srcset="https://blogshri.wordpress.com/wp-content/uploads/2016/07/quicksortscala_comparision.jpg?w=150 150w, https://blogshri.wordpress.com/wp-content/uploads/2016/07/quicksortscala_comparision.jpg?w=300 300w" sizes="auto, (max-width: 1161px) 100vw, 1161px" /></a></p>
