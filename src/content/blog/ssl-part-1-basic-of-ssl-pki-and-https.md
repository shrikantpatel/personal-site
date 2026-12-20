---
title: "SSL Part 1 – Basic of SSL, PKI and HTTPS"
pubDate: 2014-08-17
tags: ["ssl"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2014/08/17/ssl-part-1-basic-of-ssl-pki-and-https/"
---

<p><span style="color:#000000;">This is very basic. This will help in case you are just starting with SSL. I have kept things simple to make it easy to understand. For folks seeking more in depth details,  i will cover each area in more details in follow up blogs.</span></p>
<p>&nbsp;</p>
<p><span style="color:#000000;"><strong>SSL \ TLS  is protocol to communicate securely between 2 system\computers</strong>. It works at transport layer. The 2 system can be client to server, server to server. SSL use PKI &#8211; public key infrastructure.</span></p>
<p>PKI uses concept of private key and public key. <strong>As name suggest &#8211; private key is private and kept securely with entity (can be either server or client) it belongs to</strong>. Let call this entity 1.<strong> Entity 1 will distribute its public key to everyone</strong>. Private key and public key are unique pair, complex mathematical algorithm is used to generate the pair. So its impossible to reverse engineer private key from public key.</p>
<p><strong><span style="color:#000000;">If you encrypt message using public key, it can only be decrypted with private key and vice versa.</span></strong></p>
<p><span style="color:#000000;">So when entity 2 wants to send secure message to entity 1. Entity 2 uses entity 1&#8217;s public key (which is publicly available) to encrypt message. So only entity 1 which has private key can decrypt the message.</span></p>
<p><strong><span style="color:#000000;">Conversely, entity 1 can sign message with its private key so that when entity 2 received it use entity 1&#8217;s public key to valid the message is indeed coming from entity 1.</span></strong></p>
<p><span style="color:#000000;">So this simple.</span></p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p><span style="color:#000000;">But there is loop hole in this, public key are exchanged on internet. Communication between 2 systems passes through lot of intermediate entities (router, other servers), so how do know for sure that public of entity 1 is true entity 1&#8217;s public key. <strong>There would intermediate entity 3 which can represent itself to be entity 1, and provide it public key as entity 1&#8217;s public key. This man in the middle (MITM) attach. (more detailed explanation is at http://en.wikipedia.org/wiki/Man-in-the-middle_attack)</strong></span></p>
<p><span style="color:#000000;">So we require neutral 3 party entity that can be trusted on the internet. Those entities are called<strong> Certificate Authority (CA)</strong>. Verisign, Geotrust, Comodo etc are some of CA out there. We understand CA, which try to resolve MITM issue.</span></p>
<p><span style="color:#000000;">All CAs have cert publicly available and distributed with installation of software. There is list of CA already included in all browsers, Java installations. If you are interest you can google to find how to look at CAs in our browser and java. T<strong>his is called as trust store, so store of all the Cert Authorities that software or entity trusts.</strong></span></p>
<p><span style="color:#000000;">So what difference between Cert and Public key?<strong> In simple term certificate is nothing but entity&#8217;s public key which is signed by CA and has some additional information regarding usage of that certificate.</strong> Certificate has information as to which CA signed it and CA&#8217;s own public certificate or key. It also has information when certificate was issued and till when its validate.</span></p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p><span style="color:#000000;">So now coming back to MTIM attack. <strong>So instead of distributing public key, we take entity 1&#8217;s public key sent to CA like Verisign to get public certificate. And distribute that public certificate instead of public key. So Verisign is vouching that this is public certificate belonging only to entity 1.</strong> </span></p>
<p>So when entity 2 receives entity 1&#8217;s public certificate it does following</p>
<p><span style="color:#000000;">1. Get the entity&#8217;s CA from certificate.</span></p>
<p><span style="color:#000000;">2. Validate if that CA is present in Trust Store.</span></p>
<p><span style="color:#000000;">3. Validate if certificate is valid (not expired etc, there are few more things it will check but not going into details at this point).</span></p>
<p>If the presented certificate is valid, it initiate the communication.</p>
<p>In case MITM attack is avoided because CA will never (almost likely) issue certificate to entity 3 saying ti entity 1.</p>
<p>&nbsp;</p>
<p><strong><span style="color:#000000;"> Https is nothing but http protocl that use SSL protocol to secure http communication between 2 system. </span></strong></p>
<p><span style="color:#000000;"> </span></p>
