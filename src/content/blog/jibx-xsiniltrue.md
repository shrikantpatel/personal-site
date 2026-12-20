---
title: "Jibx + xsi:nil=”true”"
pubDate: 2013-07-07
tags: ["java", "jibx"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2013/07/07/jibx-xsiniltrue/"
---

<p>Jibx is nice framework for marshaling (java object to xml) and un-marshaling (xml to java obj).</p>
<p>In case of marshaling, if an element is null, Jibx does not populate that element in generated xml.  If it required element as per XSD it throws error indicating that require field is absent in java object.</p>
<p>So if you want to  populated <em><strong>xsi:nil=&#8221;true&#8221;</strong></em>  in case an element is null. There is not easy work around.</p>
<p><em><strong>There is crude hack, where you define in the binding that said element is required (by not specifying <em><strong>usage=&#8221;optional&#8221;</strong></em>).  It may not be required element in XSD but that&#8217;s OK. This just to force Jibx not to ignore the element in response. And also mark element as nillable=&#8221;true&#8221;. </strong></em></p>
<p><em><strong>&lt;</strong>binding name=&#8221;sample_with_long&#8221; package=&#8221;com.maventechnologies&#8221; trim-whitespace=&#8221;true&#8221;&gt;</em><br />
<em> &lt;namespace uri=&#8221;<a href="http://www.maventechnologies.com&#038;#8221" rel="nofollow">http://www.maventechnologies.com&#038;#8221</a>; default=&#8221;elements&#8221; prefix=&#8221;tns&#8221;/&gt;</em><br />
<em> &lt;mapping class=&#8221;com.maventechnologies.Account&#8221; name=&#8221;Account&#8221;&gt;</em><br />
<em><strong> &lt;value style=&#8221;element&#8221; name=&#8221;AccountID&#8221; get-method=&#8221;getAccountID&#8221; set-method=&#8221;setAccountID&#8221; nillable=&#8221;true&#8221;/&gt; &lt;!&#8211; usage=&#8221;optional&#8221; is not present so jibx think it required element &#8211;&gt;</strong></em><br />
<em> &lt;/mapping&gt;</em><br />
<em>&lt;/binding&gt;</em></p>
<p><em><strong>So this causes Jibx to think this element is require and nillable so if value is null in java </strong></em><strong>object</strong><strong> it</strong><strong> will populate the</strong><strong> </strong><em><strong>element as below. </strong><strong>Sample request generated is </strong></em></p>
<p><em>&lt;?xml version=&#8221;1.0&#8243; encoding=&#8221;UTF-8&#8243; standalone=&#8221;yes&#8221;?&gt;</em><br />
<em>&lt;tns:Account xmlns:tns=&#8221;<a href="http://www.maventechnologies.com&#038;#8221" rel="nofollow">http://www.maventechnologies.com&#038;#8221</a>;</em><br />
<em> xmlns:xsi=&#8221;<a href="http://www.w3.org/2001/XMLSchema-instance&#8221;&#038;gt" rel="nofollow">http://www.w3.org/2001/XMLSchema-instance&#8221;&#038;gt</a>;</em><br />
<em><strong> &lt;tns:AccountID xsi:nil=&#8221;true&#8221; /&gt;</strong></em><br />
<em>&lt;/tns:Account&gt;</em></p>
