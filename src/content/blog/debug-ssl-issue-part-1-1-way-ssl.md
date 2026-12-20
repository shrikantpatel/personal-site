---
title: "Debug SSL issue – part 1 (1 way SSL)"
pubDate: 2017-05-25
tags: ["ssl", "java"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2017/05/25/debug-ssl-issue-part-1-1-way-ssl/"
---

<p>In java to debug SSL issue, add <strong>-Djavax.net.debug=ssl</strong> to java command line argument. This can be added either to server side or client side and will print the SSL handshake details between the client server on standard out.</p>
<p>I assuming this 1 way SSL connection from client to server. For details on 1 way SSL &#8211; <a href="https://blogshri.wordpress.com/2014/08/24/ssl-part-3-https-communication-type/">https://blogshri.wordpress.com/2014/08/24/ssl-part-3-https-communication-type/</a></p>
<p>Caution</p>
<ol>
<li>SSL debug is every verbose and prints a lot in log, so if you doing debug on the server side, it may be good to limit communication to server from client you are facing issue with.</li>
<li>The exact output you may see may vary based on version of Java Runtime (JRE), i will try to keep this discuss generic.</li>
<li>In enterprise environment there are lot of component between client and server &#8211; proxy, firewall, load balancer etc, so first debug it to make your request from client is making to server. Look at SSL debug only once the you have establish the communication from client is reaching server. And its failing in SSL handshake between client and server.</li>
</ol>
<p>Once you have this added, let me explain how to understand the details that are printed.</p>
<ul>
<li>The first thing it will print is <strong>*** ClientHello, TLSv1.2, </strong>this indicate the client request is making it to server and the connection protocol is TLSv1.2. After this line it will print bunch of details like cipher suite, extension that client accepts, rejects etc.</li>
<li>The server reciprocates with server hello <strong>*** ServerHello, TLSv1.2, </strong>this indicate the server is received the request and protocol that it will use. Also after it indicates the cipher it has selected. If there are cipher suite in common, you will see the error &#8211; <strong>no cipher suites in common.</strong></li>
</ul>
<p style="padding-left:60px;">Then as part of server hello, server presents it certificate</p>
<p style="padding-left:60px;">RandomCookie: GMT: 1495682071 bytes = { 188, 152, 123, 228, 111, 6, 216, 173, 128, 2,<br />
chain [0] = [<br />
[<br />
Version: V3<br />
Subject: XXXXXXXXXXXXXXXXXXXXXXXXXX<br />
Signature Algorithm: SHA1withRSA, OID = 1.2.840.113549.1.1.5</p>
<p style="padding-left:60px;">Key: Sun RSA public key, 2048 bits<br />
modulus: XXXXXXXXXXXXXXXXXXXxxxx<br />
public exponent: 65537<br />
Validity: [From: Thu May 12 14:47:31 CDT 2016,<br />
To: Wed May 13 14:47:31 CDT 2026]<br />
Issuer: XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX<br />
SerialNumber: [ c8]</p>
<ul>
<li>And prints <strong>*** ServerHelloDone. </strong></li>
<li><strong>N</strong>ow the client has to validate this certificate against the cert that present in its trust store. So client side you should see something like</li>
</ul>
<p style="padding-left:60px;"><strong>***</strong><br />
<strong>Found trusted certificate:</strong><br />
<strong>[</strong><br />
<strong>[</strong></p>
<p style="padding-left:60px;">If you dont have right certificate or CA in trust store in client side or if trust store if not correctly configured,  you will see error at this point in the log like &#8211; <strong>unable to find valid certification path</strong></p>
<ul>
<li>If certificate is found in client key store, client server exchange the symmetric key (based on cipher suite used) that will be used for any further communication.</li>
</ul>
<p>&nbsp;</p>
<p>&nbsp;</p>
