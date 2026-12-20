---
title: "JiBX – java.util.Date – Marshalling and UnMarshalling (TimeZone)"
pubDate: 2013-05-13
tags: ["java", "jibx"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2013/05/13/jibx-java-util-date-marshalling-and-unmarshalling-timezone/"
---

<p>In <strong>XML schema</strong> we cannot specify the timezone for date field. In <strong>XML message</strong> we can populate time with or without the timezone component.</p>
<p>JiBX is smart to take care of the timezone component when marshalling and unmarshalling date type field that mapped to java.util.Date.</p>
<p>Lets say i have field or attribute like <strong>messageDate=&#8221;2001-12-17T09:30:47&#8243;</strong> in XML message. Since there is not timezone specified Jibx assumes its in UTC. <strong>My server is running in CST</strong>, So when JiBX converts the request in java util data object. Its populated like this <strong>Mon Dec 17 03:30:47 CST 2001</strong>. The CST is -6:00 from UTC. So this is correct. There is not need to do any manual conversion. Some may consider this as defect but this is not.</p>
<p>Lets  says the same attribute is sent in XML as <strong>messageDate=&#8221;2001-12-17T09:30:47-06:00&#8243;</strong>. This time XML attribute has the timezone component. When JiBX unmarshall it convert it to Date object <strong>Mon Dec 17 09:30:47 CST 2001.</strong> For may this easy to understand then example above.</p>
<p>JIbx when marshall \ serialize java.util.Date object to XML, it convert it to date (in whichever timezone it is) in UTC. As per XML standard add Z to add of it</p>
<p>So in first case <strong>Mon Dec 17 03:30:47 CST 2001 </strong>get serializes to <strong>messageDate=&#8221;2001-12-17T09:30:47Z&#8221;</strong></p>
<p>In second case this <strong>Mon Dec 17 09:30:47 CST 2001 </strong>get serializes to <strong>messageDate=&#8221;2001-12-17T15:30:47Z&#8221; </strong></p>
<p><strong>In both case we had time in CST timezone (6 hours behind UTC) when it got serialized it converted to UTC so 6 horus are added. </strong></p>
<p>More details on other date type &#8211; look at JiBX <a href="http://jibx.sourceforge.net/binding/date-time.html">http://jibx.sourceforge.net/binding/date-time.html</a></p>
