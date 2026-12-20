---
title: "Lazy loading not happening in case of One to One relationship sharing Primary Key"
pubDate: 2013-07-06
tags: ["java", "hibernate"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2013/07/06/there-was-issue-developer-was-facing-where-the/"
---

<p>There was issue developer was facing, where the relationship between 2 entity was defined to be lazy loaded. Base on the hibernate show sql logs, it was observed that the entity was being eager loaded.</p>
<p>It fired my curiosity and i got involved. To explain the exact scenario i use example from &#8220;Hibernate make easy by Cameron Wallace McKenzie&#8221;.</p>
<p>The relationship between the entity was one to one mapping. It was parent child relationship. So the parent entity was Exam, defined something like this &#8211;&gt;</p>
<p>@Entity<br />
@Table(name = &#8220;exam&#8221;)<br />
public class <strong>Exam</strong> {</p>
<p style="padding-left:30px;">&#8230;&#8230;&#8230;.</p>
<p style="padding-left:30px;"><strong>@OneToOne(cascade=CascadeType.ALL, fetch=FetchType.LAZY)</strong><br />
<strong>@PrimaryKeyJoinColumn</strong><br />
public ExamDetail getDetail() {<br />
return detail;</p>
<p style="padding-left:30px;">&#8230;&#8230;&#8230;.</p>
<p>}</p>
<p>There was exam details child entity defined as &#8211;&gt;</p>
<p>@Entity<br />
@Table(name = &#8220;exam_detail&#8221;)<br />
public class <strong>ExamDetail</strong> {</p>
<p style="padding-left:30px;">&#8230;&#8230;&#8230;.</p>
<p style="padding-left:30px;"><strong>@OneToOne(mappedBy = &#8220;detail&#8221;, cascade = CascadeType.ALL)</strong><br />
public Exam getExam() {<br />
return exam;<br />
}</p>
<p style="padding-left:30px;">&#8230;&#8230;&#8230;.</p>
<p>}</p>
<p>Now in such case when the exam object is loaded by the hibernate, along with it exam detail object also get loaded.</p>
<p><em>Session session = HibernateUtil.beginTransaction();</em><br />
<em> Exam exam = (Exam) session.get(Exam.class, 1);</em></p>
<p>For the above following is output in the log.</p>
<p><em>Hibernate: select exam0_.id as id0_0_, exam0_.shortName as shortName0_0_ from exam exam0_ where exam0_.id=?</em><br />
<em> Hibernate: select examdetail0_.id as id1_1_, examdetail0_.fullName as fullName1_1_, examdetail0_.numberOfQuestions as numberOf3_1_1_, examdetail0_.passingPercentage as passingP4_1_1_, exam1_.id as id0_0_, exam1_.shortName as shortName0_0_ from exam_detail examdetail0_ left outer join exam exam1_ on examdetail0_.id=exam1_.id where examdetail0_.id=?</em></p>
<p><strong><em>This may sound wrong since we have define exam detail to be lazy loaded.</em></strong> But once we understand how hibernate operates, this become obvious and clear. <em><strong>Hibernate typically does lazy loading using proxy objects. So it creates proxy object and loads the proxy with actual object when we first reference the attribute or variable or property of that object.  Thats lazy loading, loading when we actual use the object.</strong></em></p>
<p><em><strong>In above parent children relationship, the parent entity can exist without child entity which means, the exam can exist without exam details records. So when hibernate loads exam entity it does not know whether to populate the exam detail entity within exam, with proxy or null. Hibernate can only make that decision once it loads exam details.</strong></em></p>
<p><em><strong>Solutions 1</strong></em></p>
<p><em><strong>One work around would be to define the relationship as mandatory. Which means that each exam records should have exam details record. This makes things straight forward for hibernate, it always loads the exam details entity within exam as proxy. because exam details can never be null.</strong></em></p>
<p>We can change the relationship between exam and exam details to be mandatory by changing the notation as follows</p>
<p>@OneToOne(cascade=CascadeType.ALL, fetch=FetchType.LAZY, <strong>optional=false</strong>)<br />
@PrimaryKeyJoinColumn<br />
public ExamDetail getDetail() {</p>
<p>The Code &#8211;&gt;</p>
<p><em>Session session = HibernateUtil.beginTransaction();</em><br />
<em> Exam exam = (Exam) session.get(Exam.class, 1);</em><br />
<em> System.out.println(exam.getShortName());</em><br />
<em> exam.getDetail().getFullName();</em><br />
<em> session.getTransaction().commit();</em></p>
<p>Gives following out &#8211;&gt;</p>
<p><em>Hibernate: select exam0_.id as id0_0_, exam0_.shortName as shortName0_0_ from exam exam0_ where exam0_.id=?</em><br />
<em> SCJA</em><br />
<em> Hibernate: select examdetail0_.id as id1_1_, examdetail0_.fullName as fullName1_1_, examdetail0_.numberOfQuestions as numberOf3_1_1_, examdetail0_.passingPercentage as passingP4_1_1_, exam1_.id as id0_0_, exam1_.shortName as shortName0_0_ from exam_detail examdetail0_ left outer join exam exam1_ on examdetail0_.id=exam1_.id where examdetail0_.id=?</em></p>
<p><em><strong>Solution 2</strong></em></p>
<p><em><strong>Other solution is not sharing the Primary between the parent and child entities and define a separate column in the exam table to link the parent and child table. In this case the exam table looks something like this.</strong></em></p>
<p>id int(11)<br />
shortName varchar(255)<br />
detail_id int(11)</p>
<p><strong></strong><em><strong>In this case hibernate can look at detail_id column to figure out, if the exam detail entity within exam entity, should be populated with null or proxy. </strong></em></p>
<p><em><strong>If detail_id is null then exam detail entity within exam object will be null. Conversely if <em><strong>detail_id is not null then exam detail entity within exam object will be proxy.</strong></em></strong></em></p>
<p>The annotation on the java object would look like</p>
<p><em>@OneToOne(cascade=CascadeType.ALL, fetch=FetchType.LAZY)</em><br />
<em> @JoinColumn(name = &#8220;detail_id&#8221;)</em><br />
<em> public ExamDetail getDetail() {</em></p>
<p>The code &#8211;&gt;</p>
<p><em>Session session = HibernateUtil.beginTransaction();</em><br />
<em> Exam exam = (Exam) session.get(Exam.class, 1);</em><br />
<em> System.out.println(exam.getShortName());</em><br />
<em> exam.getDetail().getFullName();</em><br />
<em> session.getTransaction().commit();</em></p>
<p>Give following output &#8211;&gt;</p>
<p><em>Hibernate: select exam0_.id as id0_0_, exam0_.detail_id as detail3_0_0_, exam0_.shortName as shortName0_0_ from exam exam0_ where exam0_.id=?</em><br />
<em>SCJA</em><br />
<em>Hibernate: select examdetail0_.id as id1_1_, examdetail0_.fullName as fullName1_1_, examdetail0_.numberOfQuestions as numberOf3_1_1_, examdetail0_.passingPercentage as passingP4_1_1_, exam1_.id as id0_0_, exam1_.detail_id as detail3_0_0_, exam1_.shortName as shortName0_0_ from exam_detail examdetail0_ left outer join exam exam1_ on examdetail0_.id=exam1_.detail_id where examdetail0_.id=?</em><br />
<em>Hibernate: select exam0_.id as id0_0_, exam0_.detail_id as detail3_0_0_, exam0_.shortName as shortName0_0_ from exam exam0_ where exam0_.detail_id=?</em></p>
<p><em><strong>Based on the context solution 1 or 2 may work for you. In some case neither solutions will work, and you will have live with eager loading, but aleast you know why it is eager loading 🙂</strong></em></p>
