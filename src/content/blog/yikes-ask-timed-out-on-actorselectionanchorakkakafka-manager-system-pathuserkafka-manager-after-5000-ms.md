---
title: "Yikes! Ask timed out on [ActorSelection[Anchor(akka://kafka-manager-system/), Path(/user/kafka-manager)]] after [5000 ms]"
pubDate: 2016-08-07
tags: ["kafka"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2016/08/07/yikes-ask-timed-out-on-actorselectionanchorakkakafka-manager-system-pathuserkafka-manager-after-5000-ms/"
---

<p>I am looking at Yahoo Kafka manager as admin console for my kafka cluster. I followed the instruction on the github repo to build the artificat. (But skipped the running instruction section.)</p>
<p>My local environment is windows.</p>
<p>shrik@DESKTOP-GLB3R08 C:\kafka-manager-1.3.0.7\bin<br />
&gt; kafka-manager.bat</p>
<p>i got the kafka manager ui at <a href="http://localhost:9000" rel="nofollow">http://localhost:9000</a>, but i tried to add kafka cluster i got the below error on the screen</p>
<p><strong>Yikes!</strong> Ask timed out on [ActorSelection[Anchor(akka://kafka-manager-system/), Path(/user/kafka-manager)]] after [5000 ms]</p>
<p>and following error in log file</p>
<p>[warn] o.a.c.ConnectionState &#8211; Connection attempt unsuccessful after 61188 (greater than max timeout of 60000). Resetting connection and trying again with a new connection.<br />
[info] o.a.z.ZooKeeper &#8211; Initiating client connection, connectString=kafka-manager-zookeeper:2181 sessionTimeout=60000 watcher=org.apache.curator.ConnectionState@628bc91a<br />
[error] a.a.OneForOneStrategy &#8211; exception during creation<br />
akka.actor.ActorInitializationException: exception during creation<br />
at akka.actor.ActorInitializationException$.apply(Actor.scala:166) ~[com.typesafe.akka.akka-actor_2.11-2.3.14.jar:na]<br />
at akka.actor.ActorCell.create(ActorCell.scala:596) ~[com.typesafe.akka.akka-actor_2.11-2.3.14.jar:na]<br />
at akka.actor.ActorCell.invokeAll$1(ActorCell.scala:456) ~[com.typesafe.akka.akka-actor_2.11-2.3.14.jar:na]</p>
<p><strong>The issue was i did not have zookeeper host configured correctly.</strong></p>
<p>There 2 ways you can set this either by command line</p>
<p><strong>kafka-manager -Dkafka-manager.zkhosts=&#8221;localhost:2181&#8243; -Dhttp.port=9999</strong></p>
<p>or</p>
<p><strong>via application.conf property file.</strong><br />
<strong> kafka-manager.zkhosts=&#8221;kafka-manager-zookeeper:2181&#8243; # this is default value, change it to point to zk instance.</strong></p>
<p><em>(-Dhttp.port parameter is port number for Kafka manager application, so it will run on 9999, instead default port of 9000).</em></p>
<p>&nbsp;</p>
