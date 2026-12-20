---
title: "Optimizing fetches in hibernate"
pubDate: 2014-01-30
tags: ["java", "hibernate"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2014/01/30/optimizing-insertupdates-and-fetch-in-hibernate/"
---

<p><span style="text-decoration:underline;color:#000000;"><strong>Optimizing fetches </strong></span></p>
<p><span style="color:#000000;">(the next article will be on <a href="https://blogshri.wordpress.com/2014/01/30/optimizing-insert-update-in-hibernate/">optimizing updates</a>)</span></p>
<p><span style="color:#000000;">This helps in case of one to many, or many to many entity relationship. If one has lazy loading turned on, typically hibernate load the actual child (many end of entity relation) only when the get method is called. This is behavior is desired in most cases. The downside is very time the get method is involves, we make second call to database to fetch that entity (if it no already in hibernate cache).</span></p>
<p><span style="color:#000000;">I take simple example for illustration, we have user and address entities, user can have one or more addresses.</span></p>
<p><span style="color:#000000;">I have this code</span></p>
<p><span style="color:#808080;">Query query = session.createQuery(&#8220;from User&#8221;);</span><br />
<span style="color:#808080;"> List&lt;User&gt; users = (List&lt;User&gt;)query.list();</span></p>
<p><span style="color:#808080;">for (User user : users) {</span><br />
<span style="color:#808080;"> List&lt;Address&gt; addresses = user.getAddress();</span><br />
<span style="color:#808080;"> for (Address address :addresses) {</span></p>
<p><span style="color:#808080;">// do some processing the on the address.</span></p>
<p><span style="color:#808080;">}</span><br />
<span style="color:#808080;"> }</span></p>
<p><span style="color:#000000;">If I have show sql property turned on in hibernate i see following</span></p>
<p><span style="color:#808080;">Hibernate: select user0_.id as id0_, user0_.email_address as email2_0_, user0_.last_access_time as last3_0_, user0_.login_name as login4_0_, user0_.password as password0_, user0_.registration_date as registra6_0_, user0_.verified as verified0_ from users user0_</span></p>
<p><span style="color:#808080;">Hibernate: select address0_.user_id as user4_1_, address0_.id as id1_, address0_.id as id1_0_, address0_.address as address1_0_, address0_.index1 as index3_1_0_, address0_.user_id as user4_1_0_ from address address0_ where address0_.user_id=?</span><br />
<span style="color:#808080;"> &#8216;</span><br />
<span style="color:#808080;"> &#8216;</span><br />
<span style="color:#808080;"> &#8216; repeat till all address related to all users are read.</span><br />
<span style="color:#808080;"> &#8216;</span><br />
<span style="color:#808080;"> &#8216;</span><br />
<span style="color:#808080;"> Hibernate: select address0_.user_id as user4_1_, address0_.id as id1_, address0_.id as id1_0_, address0_.address as address1_0_, address0_.index1 as index3_1_0_, address0_.user_id as user4_1_0_ from address address0_ where address0_.user_id=?</span></p>
<p><span style="color:#ff0000;">This is not optimal in this case, think of how many times we will be going to database to fetch all the addresses.</span></p>
<p>One way to optimize this to use batch size annotation,</p>
<p><span style="color:#808080;">@Cascade( {CascadeType.ALL, CascadeType.DELETE_ORPHAN})</span><br />
<span style="color:#808080;"> @OneToMany(mappedBy = &#8220;user&#8221;, fetch = FetchType.LAZY)</span><br />
<span style="color:#808080;"> @JoinColumn(name=&#8221;user_id&#8221;)</span><br />
<span style="color:#ff0000;"> <em>@org.hibernate.annotations.BatchSize(size=4) // added this annotation later.</em></span><br />
<span style="color:#808080;"> public List&lt;Address&gt; getAddress() {</span><br />
<span style="color:#808080;"> return address;</span><br />
<span style="color:#808080;"> }</span></p>
<p><span style="color:#000000;">The same code now executes with following output</span></p>
<p><span style="color:#808080;">Hibernate: select user0_.id as id0_, user0_.email_address as email2_0_, user0_.last_access_time as last3_0_, user0_.login_name as login4_0_, user0_.password as password0_, user0_.registration_date as registra6_0_, user0_.verified as verified0_ from users user0_</span></p>
<p><span style="color:#808080;">Hibernate: select address0_.user_id as user4_1_, address0_.id as id1_, address0_.id as id1_0_, address0_.address as address1_0_, address0_.index1 as index3_1_0_, address0_.user_id as user4_1_0_ from address address0_ where address0_.user_id in <span style="color:#ff0000;"><em>(?, ?, ?, ?)</em></span></span><br />
<span style="color:#808080;"> Hibernate: select address0_.user_id as user4_1_, address0_.id as id1_, address0_.id as id1_0_, address0_.address as address1_0_, address0_.index1 as index3_1_0_, address0_.user_id as user4_1_0_ from address address0_ where address0_.user_id in <span style="color:#ff0000;"><em>(?, ?, ?, ?)</em></span></span></p>
<p><span style="color:#000000;">So in this case, we go fetch addresses for 4 user ids at time. 4 because our fetch size is 4. I have this at individual entity to entity mapping level, you can also set it globally using hibernate property</span></p>
<p><span style="color:#ff0000;">&lt;prop key=&#8221;hibernate.default_batch_fetch_size&#8221;&gt;4&lt;/prop&gt;</span></p>
<p>I would advise when performing this at global level, make sure this does not have adverse effect your applications memory foot print.</p>
