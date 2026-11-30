---
layout: page
title: Blog
eyebrow: Articles
description: Articles on test automation, quality gates, API testing, exploratory testing with AI, and vibe-coding-era quality.
permalink: /blog/
narrow: false
wide: true
lead: Field notes on testing, quality gates and AI-assisted engineering, from 2024 to today.
scripts:
  - blog.js
---
{%- assign all_tags = site.posts | map: "tags" | join: "," | split: "," | uniq | sort -%}
<div class="filter-bar" role="group" aria-label="Filter articles by tag">
  <button type="button" class="chip chip-toggle" data-tag="" aria-pressed="true">All</button>
  {%- for tag in all_tags -%}
    {%- if tag != "" -%}
    <button type="button" class="chip chip-toggle" data-tag="{{ tag | downcase }}" aria-pressed="false">{{ tag }}</button>
    {%- endif -%}
  {%- endfor -%}
</div>

{%- assign by_year = site.posts | group_by_exp: "p", "p.date | date: '%Y'" -%}
<div id="blog-list">
{%- for year in by_year -%}
  <section class="year-group" data-year="{{ year.name }}">
    <h2 class="year-heading">{{ year.name }}</h2>
    <div class="card-grid">
      {%- for post in year.items -%}
        {% include post-card.html post=post %}
      {%- endfor -%}
    </div>
  </section>
{%- endfor -%}
</div>
<p class="muted" id="blog-empty" hidden>No articles with this tag yet.</p>
