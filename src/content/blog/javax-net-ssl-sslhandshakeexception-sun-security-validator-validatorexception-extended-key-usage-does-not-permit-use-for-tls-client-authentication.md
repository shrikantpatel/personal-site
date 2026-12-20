---
title: "javax.net.ssl.SSLHandshakeException: sun.security.validator.ValidatorException: Extended key usage does not permit use for TLS client authentication"
pubDate: 2013-05-12
tags: ["ssl", "java"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2013/05/12/javax-net-ssl-sslhandshakeexception-sun-security-validator-validatorexception-extended-key-usage-does-not-permit-use-for-tls-client-authentication/"
---

<p>javax.net.ssl.SSLHandshakeException: sun.security.validator.ValidatorException: Extended key usage does not permit use for TLS client authentication</p>
<p>I have service exposed on 2 way ssl port on my server. When a new client was tryign to consume the service we were seeing above error in our server log. We doubled checked, we had client cert in our server trust store. Also our client our server cert in their trust store. We enable ssl debug parameter  -Djavax.net.debug=all, to ssl handshake details.</p>
<p>In SSL handshake details, i saw following happens as part of handshake-&gt;</p>
<p>1.    Client hello.</p>
<p>2.    Server hello.</p>
<p>a.    Server send it identity cert.</p>
<p>b.    Challenges client to send its cert by issuing “CertificateRequest”. We see Client CA&#8217;s in this certificate request.</p>
<p>3.    Client provides the certificate chain.</p>
<p>4.    The server fails to validate that cert with following error</p>
<p>javax.net.ssl.SSLHandshakeException: sun.security.validator.ValidatorException: Extended key usage does not permit use for TLS client authentication</p>
<p>Client certificate looks something like ..</p>
<p>chain [0] = [</p>
<p>[</p>
<p>Version: V3</p>
<p>Subject: CN=XXXX, OU=XXXXXXXXX, O=XXXX, C=US</p>
<p>.</p>
<p>.</p>
<p>.</p>
<p>.</p>
<p>.</p>
<p>[5]: ObjectId: 2.5.29.37 Criticality=false</p>
<p><strong>ExtendedKeyUsages [</strong></p>
<p><strong>  serverAuth</strong></p>
<p><strong>]</strong></p>
<p>So as you see Client cert is issue by the Extended key usage is only set to allow this for serverAuth. We had client change there certificate to include usage as clientAuth.</p>
<p>Following possible usage for cert from open SSL documentatin.</p>
<pre>serverAuth             SSL/TLS Web Server Authentication.
 clientAuth             SSL/TLS Web Client Authentication.
 codeSigning            Code signing.
 emailProtection        E-mail Protection (S/MIME).
 timeStamping           Trusted Timestamping
 msCodeInd              Microsoft Individual Code Signing (authenticode)
 msCodeCom              Microsoft Commercial Code Signing (authenticode)
 msCTLSign              Microsoft Trust List Signing
 msSGC                  Microsoft Server Gated Crypto
 msEFS                  Microsoft Encrypted File System
 nsSGC                  Netscape Server Gated Crypto</pre>
