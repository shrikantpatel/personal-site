---
title: "org.apache.kafka.common.errors.GroupAuthorizationException: Not authorized to access group: XXX"
pubDate: 2017-06-12
tags: ["kafka", "java"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2017/06/12/org-apache-kafka-common-errors-groupauthorizationexception-not-authorized-to-access-group-xxx/"
---

<p>The other day my team ran into below issue. I did debugging to help them resolve this. The error was straight forward, issue with Authorization ie ACL (Access Control List) are not correctly setup.</p>
<p>[shri@xxxxx config]# /opt/kafka_2.11-0.10.1.1/bin/kafka-console-consumer.sh &#8211;bootstrap-server xxxxx:9093 &#8212;<strong>topic topic1</strong> &#8211;consumer.config /opt/kafka_2.11-0.10.1.1/config/consumer-ssl.properties &#8211;from-beginning<br />
[2017-06-08 23:06:15,290] WARN Error while fetching metadata with correlation id 1 : {topic1=UNKNOWN_TOPIC_OR_PARTITION} (org.apache.kafka.clients.NetworkClient)<br />
[2017-06-08 23:06:15,292] ERROR Unknown error when running consumer: (kafka.tools.ConsoleConsumer$)<br />
<em><strong>org.apache.kafka.common.errors.GroupAuthorizationException: Not authorized to access group: group1</strong></em></p>
<p>The way to debug issue,</p>
<p><strong>1. List the ACL for the topic ie topic1 and consumer group ie group1</strong></p>
<p>Current ACLs for resource `Topic:topic1`:<br />
User:CN=consumer.shri.com,OU=IT,O=XXX<em><strong>,L=Austin</strong></em>,ST=TX,C=US has Allow permission for operations: Describe from hosts: *<br />
User:CN=producer.shri.com,OU=IT,O=XXX,L=Austin,ST=TX,C=US has Allow permission for operations: Describe from hosts: *<br />
User:CN=consumer.shri.com,OU=IT,O=XXX,L=Austin,ST=TX,C=US has Allow permission for operations: Read from hosts: *<br />
User:CN=producer.shri.com,OU=IT,O=XXX,L=Austin,ST=TX,C=US has Allow permission for operations: Write from hosts: *</p>
<p>Current ACLs for resource `Group:group1`:<br />
User:CN=consumer.shri.com,OU=IT,O=XXX,L=Dallas,ST=TX,C=US has Allow permission for operations: Read from hosts: *</p>
<p><strong>2. List the certificate (keystore) being used by the consumer. As you can see there is minor difference in ACL setup for topic and group and cert being used by the consumer. ACL had location as Austin, while cert had location as Atlanta. We change cert to match what was in the ACL, that resolve the error.</strong></p>
<p>The JKS subject is<br />
[spatel@xxxxx config]# keytool -v -list -keystore test.jks<br />
Certificate[1]:<br />
Owner: CN=consumer.shri.com, OU=IT, O=XXX Inc., <em><strong>L=Atlanta</strong></em>, ST=TX, C=US</p>
<p>So its simple setup issue, make sure all the configuration and setup line up correctly.</p>
