---
title: "Debug SSL issue – part 2 (2 way SSL)"
pubDate: 2017-05-25
tags: ["ssl", "java"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2017/05/25/debug-ssl-issue-part-2-2-way-ssl/"
---

<p>I covered 1 way SSL debug in &#8211; Debug SSL issue – part 1 (1 way SSL)</p>
<p>The only difference with 2 way SSL is additional step to verify the client certificate.</p>
<ul>
<li>In <strong>*** ServerHello, TLSv1.2, </strong>the server challenges client to provide its certificate as well, you see below at the end of the server hello</li>
</ul>
<p style="padding-left:60px;">*** CertificateRequest<br />
Cert Types: RSA, DSS<br />
Cert Authorities:<br />
&lt;CN=XXXXXXXXXXxXXXXX&gt;<br />
&lt;OU=XXXXXXXXXXXXXXX&gt;<br />
&lt;CN=XXXXXXXXXXXXXXXx&gt;</p>
<ul>
<li>Basically server is asking client provide a certificate that signed by any of the certificate authority (CA) provided in the list. Server only trust these CAs.</li>
<li>Client does look up in keystore \ identity store to find cert that match the list above. If it find one, it sends that cert to server.</li>
<li>Server that validates the cert sent by client, if it find that cert or cert chain in trust store, it prints</li>
</ul>
<p style="padding-left:60px;">matching alias: XXXXXX<br />
*** Certificate chain<br />
chain [0] = [&#8230;&#8230;&#8230;&#8230;</p>
<ul>
<li>The next steps are similar to 1 way SSL.</li>
</ul>
<p>&nbsp;</p>
<p>&nbsp;</p>
