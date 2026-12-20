---
title: "Airflow Sensors vs. Deferrable Operators: How to Wait Without Wasting Workers"
pubDate: 2026-11-14
tags: ["airflow", "python"]
category: technical
originalUrl: "https://blogshri.wordpress.com/2026/11/14/airflow-sensors-vs-deferrable-operators-how-to-wait-without-wasting-workers/"
---

<p class="wp-block-paragraph">Many data pipelines need to wait: for a file to land, a partner API to finish a job, or a long-running process to report back. Airflow gives you a few ways to do this, and the choice affects how much capacity your cluster burns while doing nothing.</p>

<h3 class="wp-block-heading">The problem with waiting</h3>

<p class="wp-block-paragraph">A classic sensor is a task that checks a condition repeatedly until it’s true. By default, it does this in <strong>poke mode</strong>, which holds a worker slot for the entire wait. If a sensor polls an API every 30 minutes for up to 7 days, it occupies a slot for all 7 days while doing real work for a few milliseconds at a time.</p>

<p class="wp-block-paragraph">Multiply that by dozens of concurrent jobs and your workers fill up with tasks that are mostly asleep. That’s also how you end up with memory pressure and a queue full of tasks waiting for slots that are being held by sensors.</p>

<h3 class="wp-block-heading">Option 1: Sensor in reschedule mode</h3>

<p class="wp-block-paragraph">In <code>mode="reschedule"</code>, the sensor checks the condition, then <strong>releases its worker slot</strong> and sleeps until the next poke. The scheduler brings it back at the next interval.</p>

<p class="wp-block-paragraph">python</p>

<div class="wp-block-code">
	<div class="cm-editor">
		<div class="cm-scroller">
			
<pre>
<code><div class="cm-line">@task.sensor(</div><div class="cm-line">    poke_interval=30 * 60,        # every 30 minutes</div><div class="cm-line">    timeout=7 * 24 * 60 * 60,     # give up after 7 days</div><div class="cm-line">    mode=&quot;reschedule&quot;,</div><div class="cm-line">)</div><div class="cm-line">def wait_for_job(job_id: str) -&gt; PokeReturnValue:</div><div class="cm-line">    status = get_status(job_id)</div><div class="cm-line">    return PokeReturnValue(is_done=(status == &quot;SUCCEEDED&quot;))</div></code></pre>
		</div>
	</div>
</div>

<p class="wp-block-paragraph"><strong>Pros:</strong></p>

<ul class="wp-block-list">
<li>Simple, with no extra infrastructure</li>

<li>Frees the worker between checks</li>

<li>Works on any Airflow setup</li>
</ul>

<p class="wp-block-paragraph"><strong>Cons:</strong></p>

<ul class="wp-block-list">
<li>Every poke is a fresh task start, which adds scheduler and database overhead</li>

<li>At large scale (hundreds or thousands of waiting tasks), that overhead adds up</li>
</ul>

<h3 class="wp-block-heading">Option 2: Deferrable operators</h3>

<p class="wp-block-paragraph">A deferrable sensor hands the waiting to a separate Airflow component called the <strong>triggerer</strong>. The task suspends itself, frees its worker slot, and the triggerer watches for the condition using Python <code>asyncio</code>. When the condition is met, the task resumes on a worker.</p>

<p class="wp-block-paragraph">python</p>

<div class="wp-block-code">
	<div class="cm-editor">
		<div class="cm-scroller">
			
<pre>
<code><div class="cm-line">wait = HttpSensor(</div><div class="cm-line">    task_id=&quot;wait_for_job&quot;,</div><div class="cm-line">    http_conn_id=&quot;my_api&quot;,</div><div class="cm-line">    endpoint=&quot;jobs/{{ ti.xcom_pull(&apos;submit_job&apos;) }}&quot;,</div><div class="cm-line">    response_check=lambda r: r.json()[&quot;status&quot;] == &quot;SUCCEEDED&quot;,</div><div class="cm-line">    poke_interval=30 * 60,</div><div class="cm-line">    timeout=7 * 24 * 60 * 60,</div><div class="cm-line">    deferrable=True,</div><div class="cm-line">)</div></code></pre>
		</div>
	</div>
</div>

<p class="wp-block-paragraph"><strong>Pros:</strong></p>

<ul class="wp-block-list">
<li>Thousands of waits can share a single triggerer process</li>

<li>No worker slot used while waiting</li>

<li>Lower scheduler load than reschedule mode</li>
</ul>

<p class="wp-block-paragraph"><strong>Cons:</strong></p>

<ul class="wp-block-list">
<li>Requires a running triggerer (most managed services provide one)</li>

<li>Needs a provider version that supports <code>deferrable=True</code></li>

<li>Custom logic means writing your own trigger class, which is more involved</li>
</ul>

<h3 class="wp-block-heading">Side-by-side</h3>

<figure class="wp-block-table"><table class="has-fixed-layout"><tbody><tr><th class="has-text-align-left" data-align="left"></th><th class="has-text-align-left" data-align="left">Poke</th><th class="has-text-align-left" data-align="left">Reschedule</th><th class="has-text-align-left" data-align="left">Deferrable</th></tr><tr><td class="has-text-align-left" data-align="left">Holds a worker slot while waiting</td><td class="has-text-align-left" data-align="left">Yes</td><td class="has-text-align-left" data-align="left">No</td><td class="has-text-align-left" data-align="left">No</td></tr><tr><td class="has-text-align-left" data-align="left">Needs a triggerer</td><td class="has-text-align-left" data-align="left">No</td><td class="has-text-align-left" data-align="left">No</td><td class="has-text-align-left" data-align="left">Yes</td></tr><tr><td class="has-text-align-left" data-align="left">Best for</td><td class="has-text-align-left" data-align="left">Short waits (seconds to minutes)</td><td class="has-text-align-left" data-align="left">Long waits, modest volume</td><td class="has-text-align-left" data-align="left">Long waits, high volume</td></tr><tr><td class="has-text-align-left" data-align="left">Setup effort</td><td class="has-text-align-left" data-align="left">Lowest</td><td class="has-text-align-left" data-align="left">Low</td><td class="has-text-align-left" data-align="left">Medium</td></tr></tbody></table></figure>

<h3 class="wp-block-heading">How to choose</h3>

<ul class="wp-block-list">
<li><strong>Wait is short (under a few minutes):</strong> poke mode is fine.</li>

<li><strong>Wait is long, but you only have a handful of them:</strong> reschedule mode is the pragmatic choice.</li>

<li><strong>Wait is long and you have many running at once:</strong> use deferrable.</li>

<li><strong>An existing deferrable sensor already covers your system</strong> (S3, many cloud services, HTTP): use it. Writing a custom trigger is only worth it when nothing off the shelf fits.</li>
</ul>

<h3 class="wp-block-heading">Gotchas worth knowing</h3>

<ol start="1" class="wp-block-list">
<li><strong>Retries restart the clock.</strong> On a sensor, retries can silently stretch a 7-day timeout into much longer. Keep retries low or at zero.</li>

<li><strong>Check your other timeouts.</strong> An <code>execution_timeout</code>, a <code>dagrun_timeout</code>, or a platform limit shorter than your wait will cut it off early.</li>

<li><strong>Plan for timeouts.</strong> Decide what should happen when the wait expires: fail, skip with <code>soft_fail=True</code>, or clean up with a downstream task using <code>trigger_rule="one_failed"</code>.</li>

<li><strong>Prefer callbacks when you can.</strong> If the external system can call you when it’s done, triggering a DAG through Airflow’s REST API beats polling entirely.</li>
</ol>

<h3 class="wp-block-heading">Bottom line</h3>

<p class="wp-block-paragraph">Sensors and deferrable operators solve the same problem at different scales. Start with reschedule mode because it’s simple and works everywhere. Move to deferrable when the number of concurrent waits grows, or when worker slots become scarce. Either way, avoid leaving long waits in poke mode, because that’s where the real waste happens.</p>

<p class="wp-block-paragraph"></p>
