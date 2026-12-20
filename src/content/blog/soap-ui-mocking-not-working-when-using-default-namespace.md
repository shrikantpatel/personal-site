---
title: "Soap UI Mocking not working when using default namespace."
pubDate: 2013-07-05
tags: ["soapui", "xml"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2013/07/05/soap-ui-mocking-not-working-when-using-default-namespace/"
---

<p><strong>The Soap UI mocking does not work in case of default namespace.</strong></p>
<p><em>The below is the mock response. Its using implicit soap ui response object &#8211; <strong>${#MockResponse#Request#//v1:testRequest/v1:Header/v1:ChainID/text()}</strong></em></p>
<p><em>So its echoing back whatever it received in request. </em></p>
<p>&lt;soapenv:Envelope xmlns:soapenv=&#8221;<a href="http://schemas.xmlsoap.org/soap/envelope/&#038;#8221" rel="nofollow">http://schemas.xmlsoap.org/soap/envelope/&#038;#8221</a>; xmlns:v1=&#8221;<a href="http://www.mycompany.com/testService/v1&#038;#8243" rel="nofollow">http://www.mycompany.com/testService/v1&#038;#8243</a>; &gt;<br />
&lt;soapenv:Header/&gt;<br />
&lt;soapenv:Body&gt;<br />
&lt;v1:testResponse&gt;<br />
&lt;v1:Header&gt;<br />
<strong>&lt;v1:ChainID&gt;${#MockResponse#Request#//v1:testRequest/v1:Header/v1:ChainID/text()}&lt;/v1:ChainID&gt;</strong><br />
&lt;v1:StoreID&gt;${storeId}&lt;/v1:StoreID&gt;<br />
&lt;v1:TxType&gt;?&lt;/v1:TxType&gt;<br />
&lt;/v1:Header&gt;<br />
&lt;/v1:testResponse&gt;<br />
&lt;/soapenv:Body&gt;<br />
&lt;/soapenv:Envelope&gt;</p>
<p><strong><em>This work (i see the chain id being echoed back)  if my request looks like this. This request is using namespace prefix.</em></strong></p>
<p>&lt;soapenv:Envelope xmlns:soapenv=&#8221;<a href="http://schemas.xmlsoap.org/soap/envelope/&#038;#8221" rel="nofollow">http://schemas.xmlsoap.org/soap/envelope/&#038;#8221</a>; <strong>xmlns:v1=&#8221;<a href="http://www.mycompany.com/testService/v1&#038;#8243" rel="nofollow">http://www.mycompany.com/testService/v1&#038;#8243</a>;</strong>&gt;<br />
&lt;soapenv:Header/&gt;<br />
&lt;soapenv:Body&gt;<br />
&lt;v1:testRequest&gt;<br />
&lt;v1:Header&gt;<br />
&lt;v1:ChainID&gt;123&lt;/v1:ChainID&gt;<br />
&lt;v1:StoreID&gt;123&lt;/v1:StoreID&gt;<br />
&lt;v1:TxType&gt;TWO&lt;/v1:TxType&gt;<br />
&lt;/v1:Header&gt;<br />
&lt;/v1:testRequest&gt;<br />
&lt;/soapenv:Body&gt;<br />
&lt;/soapenv:Envelope&gt;</p>
<p><em><strong>It does not work if request (i do not see the chain id being echoed back)  looks something like this. This is using default namespace instead of prefix. This is valid request as well.</strong></em></p>
<p>&lt;soapenv:Envelope xmlns:soapenv=&#8221;<a href="http://schemas.xmlsoap.org/soap/envelope/&#8221;&#038;gt" rel="nofollow">http://schemas.xmlsoap.org/soap/envelope/&#8221;&#038;gt</a>;<br />
&lt;soapenv:Header/&gt;<br />
&lt;soapenv:Body&gt;<br />
&lt;<strong>testRequest xmlns=&#8221;<a href="http://www.mycompany.com/testService/v1&#038;#8243" rel="nofollow">http://www.mycompany.com/testService/v1&#038;#8243</a>;</strong>&gt;<br />
&lt;Header&gt;<br />
&lt;ChainID&gt;123&lt;/ChainID&gt;<br />
&lt;StoreID&gt;123&lt;/StoreID&gt;<br />
&lt;TxType&gt;TWO&lt;/TxType&gt;<br />
&lt;/Header&gt;<br />
&lt;/testRequest&gt;<br />
&lt;/soapenv:Body&gt;<br />
&lt;/soapenv:Envelope&gt;</p>
<p><em><strong>In my case this request is generate by third party product, there is not way to force it to use the namespace prefix.</strong></em></p>
<p><em><strong>So i had to find work around in soapui itself.</strong></em></p>
<p><em><strong>I am using groovy script in mock response. After this change it works for both request.</strong></em></p>
<p>&lt;soapenv:Envelope xmlns:soapenv=&#8221;<a href="http://schemas.xmlsoap.org/soap/envelope/&#038;#8221" rel="nofollow">http://schemas.xmlsoap.org/soap/envelope/&#038;#8221</a>; xmlns:v1=&#8221;<a href="http://www.mycompany.com/testService/v1&#8243;&#038;gt" rel="nofollow">http://www.mycompany.com/testService/v1&#8243;&#038;gt</a>;<br />
&lt;soapenv:Header/&gt;<br />
&lt;soapenv:Body&gt;<br />
&lt;v1:testResponse&gt;<br />
&lt;v1:Header&gt;<br />
&lt;!&#8211;<br />
&lt;v1:ChainID&gt;${#MockResponse#Request#//v1:testRequest/v1:Header/v1:ChainID/text()}&lt;/v1:ChainID&gt;<br />
&#8211;&gt;<br />
<strong><em>&lt;v1:ChainID&gt;${chainId}&lt;/v1:ChainID&gt;</em></strong><br />
<strong><em> &lt;v1:StoreID&gt;${storeId}&lt;/v1:StoreID&gt;</em></strong><br />
&lt;v1:TxType&gt;?&lt;/v1:TxType&gt;<br />
&lt;/v1:Header&gt;<br />
&lt;/v1:testResponse&gt;<br />
&lt;/soapenv:Body&gt;<br />
&lt;/soapenv:Envelope&gt;</p>
<p><em>def groovyUtils = new com.eviware.soapui.support.GroovyUtils( context )</em></p>
<p><em>def holder = groovyUtils.getXmlHolder( mockRequest.getRequestContent() )</em><br />
<em> holder.declareNamespace( &#8216;v1&#8217;, &#8216;<a href="http://www.mycompany.com/testService/v1&#038;#8217" rel="nofollow">http://www.mycompany.com/testService/v1&#038;#8217</a>;)</em><br />
<em> context.setProperty(&#8220;chainId&#8221;, holder.getNodeValue( &#8220;//v1:testRequest/v1:Header/v1:ChainID/text()&#8221;));</em><br />
<em> context.setProperty(&#8220;storeId&#8221;, holder.getNodeValue( &#8220;//v1:testRequest/v1:Header/v1:StoreID/text()&#8221;));</em></p>
<p><a href="https://blogshri.wordpress.com/wp-content/uploads/2013/07/untitled1.jpg"><img data-attachment-id="136" data-permalink="https://blogshri.wordpress.com/2013/07/05/soap-ui-mocking-not-working-when-using-default-namespace/untitled-2/" data-orig-file="https://blogshri.wordpress.com/wp-content/uploads/2013/07/untitled1.jpg" data-orig-size="663,512" data-comments-opened="1" data-image-title="untitled" data-image-description="" data-image-caption="" data-large-file="https://blogshri.wordpress.com/wp-content/uploads/2013/07/untitled1.jpg?w=663" loading="lazy" class="alignnone size-thumbnail wp-image-136" alt="untitled" src="https://blogshri.wordpress.com/wp-content/uploads/2013/07/untitled1.jpg?w=150" width="150" height="115" srcset="https://blogshri.wordpress.com/wp-content/uploads/2013/07/untitled1.jpg?w=150 150w, https://blogshri.wordpress.com/wp-content/uploads/2013/07/untitled1.jpg?w=300 300w" sizes="auto, (max-width: 150px) 100vw, 150px" /></a></p>
