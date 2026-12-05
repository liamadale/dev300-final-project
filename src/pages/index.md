---
layout: ../layouts/Page.astro
title: The Entry-Level Cybersecurity Paradox
subtitle: Why qualified students can't get a first job in a field that says it needs them
kicker: DEV300 Final Project
authors: [Liam Dale, Michelle Stonecastle]
date: Fall 2026
---

<!--
  Lead paragraph. Styles: "Home page lead" in src/styles/global.css.
  The citation sits in its own Markdown paragraph inside .lede-cite (blank lines around it)
  so rehype-citation still picks it up.
-->
<div class="lede">
<p class="lede-text">Cybersecurity is regularly described as a field with a <mark class="hl">massive worker
shortage</mark>, yet students and recent graduates report that landing a <mark class="hl hl-warn">first
job</mark> is extremely difficult.</p>
<div class="lede-cite">

[@isc2_workforce_2024]

</div>
<p class="lede-sub">This project looks at why the traditional application pipeline is failing
entry-level candidates, and <strong>where the real openings are</strong>.</p>
</div>

<!--
  Resources spotlight: the first tile students see, sending them to the Resources page.
  Styles: "Resources spotlight" in src/styles/global.css.
-->
<div class="metro metro-spotlight" data-animate>
<section class="metro-group metro-cta">
<a class="tile tile-green tile-link tile-spotlight" href="/dev300-final-project/resources/">
<span class="tile-body tile-row">
<span class="tile-glyph" aria-hidden="true">➜</span>
<span class="cta-text">
<span class="spotlight-badge">students: click me!</span>
<span class="cta-head">Looking for your first cybersecurity job?</span>
<span>Our resources page lists the programs, certifications, competitions, and local groups that help most.</span>
</span>
<span class="tile-go" aria-hidden="true">→</span>
</span>
</a>
</section>
</div>

## TL;DR

<!--
  Metro-style tile infographic. Styles: "Home page TL;DR tiles" in src/styles/global.css.
  Script: the second <script> in src/layouts/Base.astro.
  - .live tiles flip to their back face on hover/focus.
  - Sentences with citations must stay as plain Markdown paragraphs (blank line before and
    after), or rehype-citation won't turn [@key] into a citation.
  - Pathway bars: --v is the score as a percent of 50 (score x 2).
-->
<div class="metro" data-animate>
<section class="metro-group">
<p class="metro-title">the problem</p>
<div class="tiles">
<div class="tile tile-wide tile-green live" tabindex="0">
<div class="tile-body">
<div class="face">
<p class="tile-num"><span data-count="4.8" data-decimals="1">4.8</span>M</p>
<p class="tile-label">the worker "shortage" students hear about</p>
</div>
<div class="face face-back">

That's ISC2's estimate of the workforce gap. It is **not a count of job openings**
[@isc2_employers_act_2024].

</div>
</div>
</div>
<div class="tile tile-wide tile-amber live" tabindex="0">
<div class="tile-body">
<div class="face">
<p class="tile-num"><span data-count="31">31</span>%</p>
<p class="tile-label">of security teams have no entry-level staff</p>
</div>
<div class="face face-back">

From ISC2's 2024 study. Students hear the field is desperate for people, but many can't land a
first job [@isc2_employers_act_2024].

</div>
</div>
</div>
</div>
</section>
<section class="metro-group">
<p class="metro-title">why it happens</p>
<div class="tiles">
<div class="tile tile-full tile-cyan" data-replay>
<div class="tile-body">
<p class="tile-num"><span data-count="77">77</span>%</p>
<div class="meter" style="--v:77%" aria-hidden="true"><span class="meter-fill"></span><span class="meter-gap">23% short</span></div>

**The real scarcity is experience.** U.S. jobs asking for 2+ years had only 77% of the workers
they needed [@lightcast_q2_2024].

</div>
</div>
<div class="tile tile-wide tile-slate live" tabindex="0">
<div class="tile-body">
<div class="face">
<p class="tile-glyph" aria-hidden="true">$</p>
<p class="tile-label">tight budgets</p>
</div>
<div class="face face-back">
<p>Teams with little money hire fewer beginners, so entry-level roles are the first to go.</p>
</div>
</div>
</div>
<div class="tile tile-wide tile-slate live" tabindex="0">
<div class="tile-body">
<div class="face">
<p class="tile-glyph" aria-hidden="true">⧗</p>
<p class="tile-label">training costs</p>
</div>
<div class="face face-back">

Beginners take time and money to train before they pay off [@isc2_employers_act_2024].

</div>
</div>
</div>
</div>
</section>
<section class="metro-group">
<p class="metro-title">which pathways scored best</p>
<div class="tiles">
<div class="tile tile-full tile-dark" data-replay>
<div class="tile-body">
<p class="tile-label">decision matrix · weighted score out of 50</p>
<ol class="bars">
<li class="bar bar-top" style="--v:92%"><span class="bar-label">Help desk / IT role</span><span class="bar-track"><span class="bar-fill"></span></span><span class="bar-num" data-count="46">46</span><span class="bar-detail">cost 5 · time 3 · access 5 · track record 5</span></li>
<li class="bar bar-flag" style="--v:80%"><span class="bar-label">PISCES SOC program*</span><span class="bar-track"><span class="bar-fill"></span></span><span class="bar-num" data-count="40">40</span><span class="bar-detail">cost 4 · time 4 · access 5 · track record 3*</span></li>
<li class="bar" style="--v:76%"><span class="bar-label">Certifications</span><span class="bar-track"><span class="bar-fill"></span></span><span class="bar-num" data-count="38">38</span><span class="bar-detail">cost 3 · time 4 · access 5 · track record 3</span></li>
<li class="bar" style="--v:74%"><span class="bar-label">Networking &amp; referrals</span><span class="bar-track"><span class="bar-fill"></span></span><span class="bar-num" data-count="37">37</span><span class="bar-detail">cost 5 · time 3 · access 4 · track record 3</span></li>
<li class="bar" style="--v:74%"><span class="bar-label">Internship</span><span class="bar-track"><span class="bar-fill"></span></span><span class="bar-num" data-count="37">37</span><span class="bar-detail">cost 4 · time 4 · access 3 · track record 4</span></li>
<li class="bar" style="--v:74%"><span class="bar-label">Internal transfer</span><span class="bar-track"><span class="bar-fill"></span></span><span class="bar-num" data-count="37">37</span><span class="bar-detail">cost 5 · time 3 · access 3 · track record 4</span></li>
<li class="bar" style="--v:70%"><span class="bar-label">CTF &amp; home labs</span><span class="bar-track"><span class="bar-fill"></span></span><span class="bar-num" data-count="35">35</span><span class="bar-detail">cost 5 · time 2 · access 5 · track record 2</span></li>
<li class="bar" style="--v:66%"><span class="bar-label">Apprenticeship</span><span class="bar-track"><span class="bar-fill"></span></span><span class="bar-num" data-count="33">33</span><span class="bar-detail">cost 5 · time 4 · access 2 · track record 3</span></li>
<li class="bar" style="--v:40%"><span class="bar-label">Gov / public sector</span><span class="bar-track"><span class="bar-fill"></span></span><span class="bar-num" data-count="20">20</span><span class="bar-detail">cost 3 · time 1 · access 1 · track record 3</span></li>
</ol>
<p class="bars-foot"><span class="bars-hint">hover a bar for its scores (1–5)</span> · *PISCES's track record score is an estimate: there is no national data on it yet.</p>
</div>
</div>
</div>
</section>
<section class="metro-group">
<p class="metro-title">what students can do</p>
<div class="tiles">
<div class="tile tile-green live" tabindex="0">
<div class="tile-body">
<div class="face"><p class="tile-glyph">1</p><p class="tile-label">get an IT job</p></div>
<div class="face face-back"><p>Help desk or IT support, then take on security tasks.</p></div>
</div>
</div>
<div class="tile tile-cyan live" tabindex="0">
<div class="tile-body">
<div class="face"><p class="tile-glyph">2</p><p class="tile-label">earn one cert</p></div>
<div class="face face-back"><p>One well-known certification, such as Security+.</p></div>
</div>
</div>
<div class="tile tile-violet live" tabindex="0">
<div class="tile-body">
<div class="face"><p class="tile-glyph">3</p><p class="tile-label">build proof</p></div>
<div class="face face-back"><p>Hands-on labs and projects you can show an employer.</p></div>
</div>
</div>
<div class="tile tile-amber live" tabindex="0">
<div class="tile-body">
<div class="face"><p class="tile-glyph">4</p><p class="tile-label">network locally</p></div>
<div class="face face-back"><p>Meetups, alumni, and referrals from people you know.</p></div>
</div>
</div>
<div class="tile tile-full tile-slate">
<div class="tile-body tile-row">
<p class="tile-glyph" aria-hidden="true">★</p>
<p><strong>Combine pathways, don't pick just one.</strong> At Bellevue College, the PISCES SOC program is the easiest way to get hands-on practice.</p>
</div>
</div>
</div>
</section>
<section class="metro-group">
<p class="metro-title">what employers can do</p>
<div class="tiles">
<div class="tile tile-wide tile-coral live" tabindex="0">
<div class="tile-body">
<div class="face"><p class="tile-glyph" aria-hidden="true">⚒</p><p class="tile-label">fund apprenticeships</p></div>
<div class="face face-back"><p>Apprenticeships make building experience cheaper for everyone.</p></div>
</div>
</div>
<div class="tile tile-wide tile-violet live" tabindex="0">
<div class="tile-body">
<div class="face"><p class="tile-glyph" aria-hidden="true">✎</p><p class="tile-label">rewrite "entry-level" postings</p></div>
<div class="face face-back"><p>Ask for the skill level you actually accept, not years you won't get.</p></div>
</div>
</div>
</div>
</section>
<section class="metro-group metro-cta">
<a class="tile tile-green tile-link" href="/dev300-final-project/paper/">
<span class="tile-body tile-row">
<span class="tile-glyph" aria-hidden="true">¶</span>
<span class="cta-text"><strong>Read the full paper</strong> for the analysis and evidence.</span>
<span class="tile-go" aria-hidden="true">→</span>
</span>
</a>
</section>
</div>

## Project sections

<!--
  Project-section tiles: same Metro styles as the TL;DR above, plus .tile-link
  ("Project section tiles" in src/styles/global.css). Each tile is a link (raw HTML skips the
  base-path rewrite, so hrefs include /dev300-final-project). The back face
  slides up on hover/focus with the description.
-->
<div class="metro metro-nav" data-animate>
<section class="metro-group">
<nav class="tiles" aria-label="Project sections">
<a class="tile tile-wide tile-green tile-link live" href="/dev300-final-project/paper/">
<span class="tile-body">
<span class="face"><span class="tile-glyph" aria-hidden="true">¶</span><span class="tile-label">paper<span class="tile-go" aria-hidden="true">→</span></span></span>
<span class="face face-back">The written research: root-cause analysis, pathway brainstorm, decision matrix and bias check.</span>
</span>
</a>
<a class="tile tile-wide tile-amber tile-link live" href="/dev300-final-project/interviews/">
<span class="tile-body">
<span class="face"><span class="tile-glyph" aria-hidden="true">☏</span><span class="tile-label">interviews<span class="tile-go" aria-hidden="true">→</span></span></span>
<span class="face face-back">Redacted notes from our interviews with graduates and employers.</span>
</span>
</a>
<a class="tile tile-cyan tile-link live" href="/dev300-final-project/slides/">
<span class="tile-body">
<span class="face"><span class="tile-glyph" aria-hidden="true">▣</span><span class="tile-label">slides<span class="tile-go" aria-hidden="true">→</span></span></span>
<span class="face face-back">The presentation deck. Press <kbd>F</kbd> for fullscreen, <kbd>S</kbd> for speaker notes.</span>
</span>
</a>
<a class="tile tile-coral tile-link live" href="/dev300-final-project/video/">
<span class="tile-body">
<span class="face"><span class="tile-glyph" aria-hidden="true">▶</span><span class="tile-label">video<span class="tile-go" aria-hidden="true">→</span></span></span>
<span class="face face-back">The recorded section of our presentation.</span>
</span>
</a>
<a class="tile tile-slate tile-link live" href="/dev300-final-project/sources/">
<span class="tile-body">
<span class="face"><span class="tile-glyph" aria-hidden="true">❝</span><span class="tile-label">sources<span class="tile-go" aria-hidden="true">→</span></span></span>
<span class="face face-back">Every source we cite, in APA format.</span>
</span>
</a>
<a class="tile tile-violet tile-link live" href="/dev300-final-project/resources/">
<span class="tile-body">
<span class="face"><span class="tile-glyph" aria-hidden="true">➜</span><span class="tile-label">resources<span class="tile-go" aria-hidden="true">→</span></span></span>
<span class="face face-back">Programs, certifications, and local groups for students.</span>
</span>
</a>
</nav>
</section>
</div>
