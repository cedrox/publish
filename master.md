---
layout: page
title: The Guide
eyebrow: Master content
description: The backbone of the site - a structured guide to software quality, from why we test to agent-driven testing.
permalink: /master/
narrow: false
wide: true
lead: A structured path through software quality. Read it top to bottom, or jump to the page you need - each one stands on its own.
---
{%- assign docs = site.master | sort: "order" -%}
{%- assign parts = docs | group_by: "part" -%}
<div class="guide-index">
{%- for part in parts -%}
  <section class="guide-part" aria-labelledby="part-{{ forloop.index }}">
    <h2 id="part-{{ forloop.index }}"><span class="part-num">{{ forloop.index }}</span> {{ part.name }}</h2>
    <div class="card-grid">
    {%- for d in part.items -%}
      <a class="topic-card" href="{{ d.url | relative_url }}">
        <h3>{{ d.title }}</h3>
        <p>{{ d.summary }}</p>
        <span class="text-link" aria-hidden="true">Read →</span>
      </a>
    {%- endfor -%}
    </div>
  </section>
{%- endfor -%}
</div>
