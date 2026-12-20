---
title: "How to get the Carto Dynamic Tileset working"
pubDate: 2024-09-25
tags: ["geospatial", "carto"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2024/09/25/how-to-get-the-carto-dynamic-tileset-working/"
---

<p class="wp-block-paragraph"><strong>Get the token using OAuth token from Carto using the username and password mechanism.</strong></p>

<pre class="wp-block-code"><code>curl --location 'https://auth.carto.com/oauth/token?grant_type=client_credentials' \
--header 'Content-Type: application/json' \
-u username:password \
--data '{
"grant_type": "client_credentials",
"audience": "carto-cloud-native-api"
}'</code></pre>

<p class="wp-block-paragraph"><strong>Use the OAuth access token generated from the above request to create a token for the dynamic query. When generating the token, you must specify the query you will use for the dynamic tile in the source element.</strong></p>

<pre class="wp-block-code"><code>curl --location 'https://gcp-us-east1.api.carto.com/v3/tokens' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer &lt;Insert the token from previous request&gt;' \
--data '{
    "grants": &#091;
        {
            "connection_name": "&lt;big query project name&gt;", 
            "source": "SELECT * FROM `&lt;big queryproject&gt;.&lt;big query dataset&gt;.&lt;big query table&gt;`"
        }
    ],
    "referers": &#091;],
    "allowed_apis": &#091;"sql"]
}'</code></pre>

<p class="wp-block-paragraph"><strong>Use the above token when you request the data for dynamic tiles. The query used in this request should match the query specified in the source element in the above request. If they don&#8217;t match, you will receive an HTTP 403 response.</strong></p>

<pre class="wp-block-code"><code>curl --location 'https://gcp-us-east1.api.carto.com/v3/sql/&lt;connection_name&gt;/query' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer &lt;Insert the token from previous request&gt;' \
--data-raw '{
    "q": "&lt;repeat the query exactly like in the above step&gt;",
    "queryParameters": {}
}'</code></pre>

<p class="wp-block-paragraph"><strong>Link to Carto documentation &#8211; </strong></p>

<p class="wp-block-paragraph"><a href="https://carto.com/blog/dynamic-tiling-for-highly-performant-cloud-native-maps">https://carto.com/blog/dynamic-tiling-for-highly-performant-cloud-native-maps</a></p>

<p class="wp-block-paragraph"><a href="https://api-docs.carto.com/#6977be37-183c-40a5-8442-386d1dcb47d9">https://api-docs.carto.com/#6977be37-183c-40a5-8442-386d1dcb47d9</a></p>
