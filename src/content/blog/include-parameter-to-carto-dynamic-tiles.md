---
title: "Include parameter to Carto Dynamic Tiles"
pubDate: 2024-10-23
tags: ["geospatial", "carto"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2024/10/23/include-parameter-to-carto-dynamic-tiles/"
---

<p class="wp-block-paragraph">An additional enhancement to include parameter to Carto Dynamic Tiles in previous <a href="https://blogshri.wordpress.com/2024/09/25/how-to-get-the-carto-dynamic-tileset-working/">How to get the Carto Dynamic Tileset working</a></p>

<p class="wp-block-paragraph">Modify the request to get a dynamic tile token. Change compared to the request during the previous post\blog.</p>

<pre class="wp-block-code"><code>curl --location 'https://gcp-us-east1.api.carto.com/v3/tokens' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer &lt;Insert the token from previous request&gt;' \
--data '{
    "grants": &#091;
        {
            "connection_name": "&lt;big query project name&gt;", 
            "source": "SELECT * FROM `&lt;big queryproject&gt;.&lt;big query dataset&gt;.&lt;big query table&gt;` <strong>WHERE &lt;column_name&gt; = @name</strong> <strong>and Limit @limit</strong>"
        }
    ],
    "referers": &#091;],
    "allowed_apis": &#091;"sql"]
}'</code></pre>

<p class="wp-block-paragraph">The subsequent request for dynamic tile needs to be modified as below. Change compared to the request during the previous post\blog.</p>

<pre class="wp-block-code"><code>curl --location 'https://gcp-us-east1.api.carto.com/v3/sql/&lt;connection_name&gt;/query' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer &lt;Insert the token from previous request&gt;' \
--data-raw '{
    "q": "SELECT * FROM `&lt;big queryproject&gt;.&lt;big query dataset&gt;.&lt;big query table&gt;` <strong>WHERE &lt;column_name&gt; = @name</strong> <strong>and Limit @limit</strong>",
    "queryParameters": {"<strong>name</strong>" : "Texas", "<strong>limit</strong>" : 100}
}'</code></pre>
console.log(&#8216;123&#8217;);console.log(&#8216;123&#8217;);
