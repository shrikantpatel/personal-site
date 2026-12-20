---
title: "Different network exception and their causes"
pubDate: 2014-02-19
tags: ["networking", "java"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2014/02/19/different-network-exception-and-their-causes/"
---

<p>In client server communication, typically one will get subclass of IOException if there is connection issue between the client and server.  Based on the exact exception one can determine the possible causes.</p>
<p><span style="line-height:1.5em;">Java application gets  </span><em style="line-height:1.5em;"><strong>java.net.UnknownHostException: spatel</strong> because of following reasons,</em></p>
<ol>
<li>Cannot perform DNS lookup because of network issue</li>
<li>Some of issue with DNS server itself</li>
<li>Host&#8217;s IP address cannot be determined by DNS.</li>
</ol>
<p>(The server url in this case was <em><strong><a href="https://spatel:443/testapp" rel="nofollow">https://spatel:443/testapp</a>)</strong></em></p>
<p><span style="line-height:1.5em;">Java application gets </span><strong style="line-height:1.5em;"><em> java.net.NoRouteToHostException: No route to host: connect</em></strong><em style="line-height:1.5em;"> </em><span style="line-height:1.5em;">because of following reasons</span></p>
<ol>
<li>When client is not able to reach the server because either server or intermediate router is down</li>
<li>Some sort of network issue.</li>
</ol>
<p>Java application gets <strong><em> java.net.ConnectException: Connection refused: connect</em></strong><em> </em>because of following reasons</p>
<ol>
<li>When client is able to ping server but the said service is not running on the specified port.</li>
<li>May be server is down or under maintenance.</li>
</ol>
<p>Java application gets <em><strong>java.net.SocketException: Connection reset</strong> </em>because of following reasons</p>
<ol>
<li>When server terminates the connection abruptly instead of sending the complete response and then properly terminating the connection.</li>
<li>Server goes down while processing the request.</li>
</ol>
<p>Java application gets <em><strong>java.net.SocketTimeoutException: Read timed out</strong> </em>because of following reasons</p>
<ol>
<li>Client has specified read timeout or socket timeout on connection and server does not respond before this time out occurs.</li>
<li>This may indicate the socket\read timeout on client is short, so the server is not responding as per agreed SLA.</li>
</ol>
