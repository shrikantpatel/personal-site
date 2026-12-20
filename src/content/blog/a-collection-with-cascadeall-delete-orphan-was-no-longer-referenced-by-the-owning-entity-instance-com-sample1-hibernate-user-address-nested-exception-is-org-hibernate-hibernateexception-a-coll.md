---
title: "A collection with cascade=”all-delete-orphan” was no longer referenced by the owning entity instance"
pubDate: 2013-05-12
tags: ["java", "hibernate"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2013/05/12/a-collection-with-cascadeall-delete-orphan-was-no-longer-referenced-by-the-owning-entity-instance-com-sample1-hibernate-user-address-nested-exception-is-org-hibernate-hibernateexception-a-coll/"
---

<p><em><strong>A collection with cascade=&#8221;all-delete-orphan&#8221; was no longer referenced by the owning entity instance: com.sample1.hibernate.User.address; nested exception is org.hibernate.HibernateException: A collection with cascade=&#8221;all-delete-orphan&#8221; was no longer referenced by the owning entity instance: com.sample1.hibernate.User.address</strong></em></p>
<p><em><strong>You probably see this error in one to many relationship in hibernate.</strong></em></p>
<p><em><strong>Lets say we have one to many relationship between the 2 entity.</strong></em></p>
<p><em><strong>User has one or more address.</strong></em></p>
<p><strong><em>User is defined as &#8211;&gt;</em></strong></p>
<p>public void setAddress(List&lt;Address&gt; address) { this.address = address; }</p>
<p>@Cascade( {CascadeType.ALL, CascadeType.DELETE_ORPHAN})<br />
@OneToMany(mappedBy = &#8220;user&#8221;, fetch = FetchType.LAZY)<br />
@JoinColumn(name=&#8221;user_id&#8221;)<br />
public List&lt;Address&gt; getAddress() { return address; }</p>
<p><strong><em>Address is defined as &#8211;&gt;</em></strong></p>
<p>@ManyToOne(fetch = FetchType.LAZY)<br />
@JoinColumn(name = &#8220;user_id&#8221;)<br />
public User getUser() { return user; }</p>
<p>public void setUser(User user)  { this.user = user; }</p>
<p><em><strong>Use case is we want to delete all the existing addresses for the user and add a new set of addresses to the user. So wrote below code to achieve this.</strong></em></p>
<p>User user = loadUserByLogin(&#8220;shri&#8221;);</p>
<p>// remove all the existing addresses.<br />
user.getAddress().clear();</p>
<p>// add new address<br />
Address newAddress = new Address();<br />
newAddress.setIndex1(6L);<br />
newAddress.setUser(user);<br />
newAddress.setAddress(&#8220;test&#8221;);<br />
saveAddress(newAddress);</p>
<p>List&lt;Address&gt; addresses = new ArrayList&lt;Address&gt;();<br />
addresses.add(newAddress);<br />
user.setAddress(addresses);<br />
saveUser(user);</p>
<p><strong style="font-style:italic;">When the transaction commits, you see said error in the log. </strong><strong>There couple of ways you will be able to fix this &#8211;&gt;</strong></p>
<p><strong style="font-style:italic;">1. Instead of attaching new address list to the user, Add the addresses to existing address list that are already associated with user. </strong></p>
<p>// remove all the existing addresses.<br />
user.getAddress().clear();</p>
<p>// add new address<br />
Address newAddress = new Address();<br />
//newAddress.setId(2L); // required for oracle //ORA-01400: cannot insert NULL into (&#8220;SPATEL&#8221;.&#8221;ADDRESS&#8221;.&#8221;ID&#8221;)<br />
newAddress.setIndex1(8L);<br />
newAddress.setUser(user);<br />
newAddress.setAddress(&#8220;test&#8221;);<br />
saveAddress(newAddress);</p>
<p>List&lt;Address&gt; addresses = new ArrayList&lt;Address&gt;();<br />
addresses.add(newAddress);<br />
user.getAddress().addAll(addresses);<br />
saveUser(user);</p>
<p><em><strong>2. Link the address to user, but do not linking from user to address. Initial I thought this was wierd, but if you read way hibernate internal works, this will make sense.</strong></em></p>
<p>// remove all the existing addresses.<br />
user.getAddress().clear();</p>
<p>// add new address<br />
Address newAddress = new Address();<br />
newAddress.setIndex1(7L);<br />
newAddress.setUser(user);<br />
newAddress.setAddress(&#8220;test&#8221;);<br />
saveAddress(newAddress);</p>
<p>saveUser(user);</p>
