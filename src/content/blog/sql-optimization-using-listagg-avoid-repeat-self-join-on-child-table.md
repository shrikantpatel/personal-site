---
title: "SQL optimization using LISTAGG – Avoid repeat self join on child table."
pubDate: 2017-05-26
tags: ["sql"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2017/05/26/sql-optimization-using-listagg-avoid-repeat-self-join-on-child-table/"
---

<p>I have scenario where there is OBJECTS table and it has child table ATTRIBUTES. The each row in OBJECTS can have different sets (ie different count, and types) of ATTRIBUTES.  (To make it easy to understand, i keep the tables simple).</p>
<p>CREATE TABLE objects<br />
(<br />
id INT,<br />
name VARCHAR2(256),<br />
PRIMARY KEY (id)<br />
);</p>
<p>CREATE TABLE attributes<br />
(<br />
id INT,<br />
object_id INT,<br />
name VARCHAR2(256),<br />
value VARCHAR2(256),<br />
PRIMARY KEY (id),<br />
CONSTRAINT fk_order FOREIGN KEY (object_id) REFERENCES objects(id)<br />
);</p>
<p>INSERT into objects values(1, &#8216;toy&#8217;);<br />
INSERT into attributes values(1, 1, &#8216;color&#8217;, &#8216;blue&#8217;);<br />
INSERT into attributes values(2, 1, &#8216;weight&#8217;, &#8216;2lb&#8217;);<br />
INSERT into attributes values(3, 1, &#8216;price&#8217;, &#8216;$25&#8217;);</p>
<p>&nbsp;</p>
<p>INSERT into objects values(1, &#8216;food&#8217;);<br />
INSERT into attributes values(2, 1, &#8216;weight&#8217;, &#8216;2lb&#8217;);<br />
INSERT into attributes values(3, 1, &#8216;price&#8217;, &#8216;$25&#8217;);</p>
<p>Now we want list each OBJECT and corresponding attribute like.</p>
<table class="u-Report" summary="Results from query 4">
<tbody>
<tr>
<th id="ID">ID</th>
<th id="NAME">NAME</th>
<th id="COLOR">COLOR</th>
<th id="WEIGHT">WEIGHT</th>
<th id="PRICE">PRICE</th>
</tr>
<tr>
<td headers="ID">1</td>
<td headers="NAME">toy</td>
<td headers="COLOR">blue</td>
<td headers="WEIGHT">2lb</td>
<td headers="PRICE">$25</td>
</tr>
</tbody>
</table>
<p>SELECT<br />
o.id id,<br />
o.name name,<br />
a1.value color,<br />
a2.value weight,<br />
a3.value price<br />
FROM<br />
objects o,<br />
attributes a1,<br />
attributes a2,<br />
attributes a3<br />
WHERE<br />
(o.id = a1.object_id and a1.name=&#8217;color&#8217;)<br />
AND        (o.id = a2.object_id and a2.name=&#8217;weight&#8217;)<br />
AND       (o.id = a3.object_id and a3.name =&#8217;price&#8217;)</p>
<p><em>This worked and gave us the required output. When i looked at this in code review i had some concerns with this approach. The ATTRIBUTES table is self joined 3 time and if  developer needed more attributes then he\she would have to rejoin ATTRIBUTES table that many more times. In production attribute table would have thousands of rows, this will turn into performance issue.</em></p>
<p><em>If we had this data in de-normalized form we would not have run into this issue. De-normalizing 2 tables is minor change, but in actual scenario it was connected to lot of other data, the de-normalization would lead to cascading effort. So i approached our DBA to pick their brains on this. He suggest use of LISTAGG, and with his help optimized query looked like below. </em></p>
<p>select object_attr.id,<br />
object_attr.name<br />
LISTAGG(object_attr.value, &#8216;|&#8212;-|&#8217;) WITHIN GROUP (ORDER BY object_attr.attr_name) attribute<br />
from (select o.id, o.name, a.name attr_name, a.value<br />
from objects o,<br />
attributes a<br />
where a.name in (&#8216;color&#8217;,&#8217;weight&#8217;,&#8217;price&#8217;)<br />
and o.id = a.object_id<br />
) object_attr<br />
GROUP BY object_attr.id, object_attr.name<br />
ORDER BY object_attr.id</p>
<table class="u-Report" summary="Results from query 1">
<tbody>
<tr>
<th id="ID">ID</th>
<th id="NAME">NAME</th>
<th id="ATTRIBUTE">ATTRIBUTE</th>
</tr>
<tr>
<td headers="ID">1</td>
<td headers="NAME">toy</td>
<td headers="ATTRIBUTE">blue|&#8212;-|$25|&#8212;-|2lb</td>
</tr>
</tbody>
</table>
<p>Explain plan for self joining un-optimized query was</p>
<p>Operation                            Node Cost             Cost CPU           Cost I/O         Cost Optimizer            Cardinality        Bytes Position          Partition Start       Partition Stop              Partition Id<br />
SELECT STATEMENT       0.0 %                      <span style="color:#ff0000;">1160</span>                  <span style="color:#ff0000;"> 107,161,454</span>          1150                           ALL_ROWS                  39                            34671                1160</p>
<p>Explain plan for optimized query was</p>
<p>Operation                           Node Cost              Cost CPU             Cost I/O         Cost Optimizer             Cardinality          Bytes Position         Partition Start         Partition Stop        Partition Id<br />
SELECT STATEMENT       0.0 %                     <span style="color:#ff0000;">391</span>                       <span style="color:#ff0000;">47,603,589</span>               387                            ALL_ROWS                193                              61374                        391</p>
<p>As always, with time we updated the query to get more attributes from ATTRIBUTES Table. The un-optimized query&#8217;s CPU and IO cost would have gone up exponentially with each new attribute fetch, but in our optimized query cost was pretty much constant. We had to do little more to parse the attribute field in java.</p>
