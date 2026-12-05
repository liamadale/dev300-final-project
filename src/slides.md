<!--
Presentation slides (reveal.js).
- A line with just --- starts a new slide.
- Lines after "Note:" on a slide are speaker notes (press S while presenting).
- Citations like [@key] are NOT processed on slides; write short sources by hand, e.g. (ISC2, 2024).
- Year letters (2024a, 2025b) match the paper's reference list. Update both together.
- Shortcodes, replaced in src/pages/slides.astro (see the comment there):
    colon, fa-NAME, colon       a Font Awesome solid icon, e.g. fa-user-graduate
    fishbone in double braces   URL of src/assets/fishbone-diagram.png (Liam's)
    fishbone-michelle in double braces   URL of src/assets/fishbone-diagram-michelle.png
    reflection-art in braces    the artwork in src/assets/reflection-art.svg
- Raw HTML blocks must not contain blank lines, or Markdown will split them.
- Each slide's .step line names where it sits in Problem → Idea Generation → Analysis → Decision → Reflection.
-->

<p class="kicker">DEV300 Final Project</p>

# The Entry-Level Cybersecurity Paradox

Liam Dale & Michelle Stonecastle

<p class="ai-credit">AI assistance: Anthropic, Claude Opus 5.5 · Google, Gemini 4 Neon</p>

Note:
Both of us introduce ourselves here.

---

<p class="step"><span class="step-n">01</span> Problem</p>

## Problem statement

<blockquote class="problem">
<p>Students at U.S. community colleges and universities preparing for cybersecurity careers are told the field is <mark>short millions of workers</mark>, yet when they apply to entry-level postings after graduating, <mark>many can't land a first security role</mark>. About a third of organizations in ISC2's 2024 study had <mark>no entry-level security staff at all</mark>. As a result, graduates who have invested years of study and tuition are left without a starting job and questioning whether to stay in the field.</p>
<cite>(ISC2, 2024a; ISC2, 2024b)</cite>
</blockquote>
<div class="wwww">
<div>:fa-user-graduate:<b>Who</b><span>Students and recent grads, including our classmates</span></div>
<div>:fa-circle-exclamation:<b>What</b><span>No first job after years of study; some leave the field</span></div>
<div>:fa-map-location-dot:<b>Where</b><span>The U.S. entry-level cybersecurity job market</span></div>
<div>:fa-calendar-day:<b>When</b><span>On applying for a first security role</span></div>
</div>

Note:
This is personal: we are both cybersecurity students at Bellevue College. Someone who applies to dozens of jobs and hears nothing may decide they aren't good enough, even when the real barrier is the job market.
The 4.8 million "gap" comes from ISC2's 2024 workforce study (ISC2, 2024a). The one-third with no entry-level staff: 31% (ISC2, 2024b).

---

## Our process

<div class="process">
<div class="proc"><span class="proc-n">01</span>:fa-magnifying-glass:<b>Problem</b><em>Root-cause analysis</em><span>Fishbone diagram + 5 Whys</span></div>
<div class="proc"><span class="proc-n">02</span>:fa-code-branch:<b>Idea Generation</b><em>Divergent thinking</em><span>Brainstormed 36 pathways</span></div>
<div class="proc"><span class="proc-n">03</span>:fa-scale-balanced:<b>Analysis</b><em>Convergent thinking + interviews</em><span>Weighted decision matrix · 7 interviews with grads and employers</span></div>
<div class="proc"><span class="proc-n">04</span>:fa-flag-checkered:<b>Decision</b><em>Recommendations</em><span>For students and employers</span></div>
<div class="proc"><span class="proc-n">05</span>:fa-eye:<b>Reflection</b><em>Bias check</em><span>What could skew our results</span></div>
</div>
<p class="process-foot">:fa-database: Evidence: ISC2, ISACA and Lightcast workforce research, plus interviews with Bellevue College graduates, employers, and industry insiders</p>

Note:
Four methods from the course, in order, each building on the one before: root-cause analysis (fishbone and 5 Whys), divergent thinking, convergent thinking with a weighted decision matrix, and a bias check from Module 02.

---

<p class="step"><span class="step-n">01</span> Problem · Root-cause analysis</p>

## Fishbone diagram

<div class="fishbones">
<figure><img class="fishbone" src="{{fishbone}}" alt="Liam's fishbone diagram with six cause categories (AI shift, Screening, Demand data, Access, Funding, Requirements) leading to the problem: qualified students and new grads can't land a first cybersecurity job."><figcaption>Liam's</figcaption></figure>
<figure><img class="fishbone" src="{{fishbone-michelle}}" alt="Michelle's fishbone diagram with six cause categories (Employer Hiring Practices, Mentorship and Training Deficit, Tech and AI Disruption, Macroeconomic Conditions, Labor Market Dynamics, Professional Access and Verification) leading to the problem: despite reported talent shortages, new grads can't break in, and entry-level staff are just 5% of the workforce."><figcaption>Michelle's</figcaption></figure>
</div>

Note:
We sorted the possible causes into six categories. CISSP and CISA both require about five years of experience, so they are out of reach for beginners (ISC2, 2025a). The 5 Whys on the next slide follows the main cause down to its root.

---

<p class="step"><span class="step-n">01</span> Problem · Root-cause analysis</p>

## 5 Whys

<ol class="whys">
<li>:fa-user-slash:<div><b>Why can't beginners get hired?</b><span>Few entry roles: <strong>31%</strong> of teams had no entry-level staff <cite>(ISC2, 2024b)</cite></span></div></li>
<li>:fa-sack-dollar:<div><b>Why so few roles?</b><span>Budgets: <strong>39%</strong> named lack of budget as the top cause of staff shortages <cite>(ISC2, 2024b)</cite></span></div></li>
<li>:fa-hourglass-half:<div><b>Why does that hit beginners?</b><span>Training: <strong>56%</strong> of hiring managers say new hires need 4–9 months <cite>(ISC2, 2025b)</cite></span></div></li>
<li>:fa-chalkboard-user:<div><b>Why not train them anyway?</b><span>Fewer try: <strong>29%</strong> of enterprises trained staff for security roles, down from 41% <cite>(ISACA, 2025)</cite></span></div></li>
<li>:fa-chart-pie:<div><b>Why does the shortage story persist?</b><span>The 4.8M "gap" is not a count of job openings <cite>(ISC2, 2024b)</cite></span></div></li>
</ol>
<div class="root">:fa-key:<span><b>Root cause:</b> the real scarcity is <mark>experience</mark>. U.S. jobs asking for 2+ years had only <strong>77%</strong> of the workers they needed <cite>(Lightcast, n.d.)</cite></span></div>

Note:
Why 2: 38% had also experienced hiring freezes (ISC2, 2024b).
Why 3: 45% of hiring managers spent $1,000 to $4,999 to train each entry-level hire (ISC2, 2025b). 58% were concerned about attrition among entry- and junior-level staff (ISC2, 2025a). 52% of practitioners expect AI to reduce the need for entry-level staff (ISC2, 2025c).
Why 5: The gap is the difference between the staff organizations say they need and the staff available. The "shortage" story suggests talent can be bought ready-made.

---

<p class="step"><span class="step-n">02</span> Idea Generation · Divergent thinking</p>

## Brainstorm: every way in

<p class="lede">We listed <b>36 pathways in 7 groups</b> without judging any of them. These are some of them.</p>
<div class="notes-board">
<div class="sticky s-green">:fa-school:<b>At Bellevue College</b><span>PISCES SOC program · shared internships · campus IT jobs</span></div>
<div class="sticky s-cyan">:fa-headset:<b>IT work</b><span>Help desk · sysadmin · MSPs · internal transfer</span></div>
<div class="sticky s-amber">:fa-certificate:<b>Credentials</b><span>Security+ · ISC2 CC · vendor certs · degrees</span></div>
<div class="sticky s-violet">:fa-flag:<b>Hands-on proof</b><span>CTFs · NCL · CCDC · home labs · open source</span></div>
<div class="sticky s-cyan">:fa-people-group:<b>People</b><span>Referrals · mentors · ISSA · OWASP · BSides Seattle</span></div>
<div class="sticky s-amber">:fa-building-columns:<b>Structured programs</b><span>Apprenticeships · internships · government · military</span></div>
<div class="sticky s-green">:fa-shuffle:<b>Unconventional</b><span>Non-profit volunteering · GRC · vendor support</span></div>
</div>

Note:
Quantity first: obvious routes sit next to unusual ones, and the decision matrix narrows the list. In PISCES, students work as unpaid analysts for a non-profit security operations center, using real tools and real network monitoring logs. It is open to every Bellevue College cybersecurity major. The full list is in the paper.

---

<p class="step"><span class="step-n">03</span> Analysis · Convergent thinking</p>

## Weighted decision matrix

<div class="rank">
<div class="rank-legend"><span><i class="sw c-cost"></i>Cost ×2</span><span><i class="sw c-time"></i>Time ×2</span><span><i class="sw c-access"></i>Accessibility ×3</span><span><i class="sw c-track"></i>Track record ×3</span><span class="rank-max">out of 50</span></div>
<div class="rank-row top" style="--r:0"><span class="rank-label">Help desk / IT-adjacent role</span><div class="rank-track"><div class="rank-bar" style="--t:46"><span class="seg c-cost" style="--v:10" data-tip="Cost 5 × 2">10</span><span class="seg c-time" style="--v:6" data-tip="Time 3 × 2">6</span><span class="seg c-access" style="--v:15" data-tip="Accessibility 5 × 3">15</span><span class="seg c-track" style="--v:15" data-tip="Track record 5 × 3">15</span></div></div><span class="rank-total" data-count="46" data-delay="250">46</span></div>
<div class="rank-row" style="--r:1"><span class="rank-label">PISCES SOC program*</span><div class="rank-track"><div class="rank-bar" style="--t:40"><span class="seg c-cost" style="--v:8" data-tip="Cost 4 × 2">8</span><span class="seg c-time" style="--v:8" data-tip="Time 4 × 2">8</span><span class="seg c-access" style="--v:15" data-tip="Accessibility 5 × 3">15</span><span class="seg c-track" style="--v:9" data-tip="Track record 3 × 3 (estimate)">9</span></div></div><span class="rank-total" data-count="40" data-delay="340">40</span></div>
<div class="rank-row" style="--r:2"><span class="rank-label">Certifications</span><div class="rank-track"><div class="rank-bar" style="--t:38"><span class="seg c-cost" style="--v:6" data-tip="Cost 3 × 2">6</span><span class="seg c-time" style="--v:8" data-tip="Time 4 × 2">8</span><span class="seg c-access" style="--v:15" data-tip="Accessibility 5 × 3">15</span><span class="seg c-track" style="--v:9" data-tip="Track record 3 × 3">9</span></div></div><span class="rank-total" data-count="38" data-delay="430">38</span></div>
<div class="rank-row" style="--r:3"><span class="rank-label">Networking and referrals</span><div class="rank-track"><div class="rank-bar" style="--t:37"><span class="seg c-cost" style="--v:10" data-tip="Cost 5 × 2">10</span><span class="seg c-time" style="--v:6" data-tip="Time 3 × 2">6</span><span class="seg c-access" style="--v:12" data-tip="Accessibility 4 × 3">12</span><span class="seg c-track" style="--v:9" data-tip="Track record 3 × 3">9</span></div></div><span class="rank-total" data-count="37" data-delay="520">37</span></div>
<div class="rank-row" style="--r:4"><span class="rank-label">Internship</span><div class="rank-track"><div class="rank-bar" style="--t:37"><span class="seg c-cost" style="--v:8" data-tip="Cost 4 × 2">8</span><span class="seg c-time" style="--v:8" data-tip="Time 4 × 2">8</span><span class="seg c-access" style="--v:9" data-tip="Accessibility 3 × 3">9</span><span class="seg c-track" style="--v:12" data-tip="Track record 4 × 3">12</span></div></div><span class="rank-total" data-count="37" data-delay="610">37</span></div>
<div class="rank-row" style="--r:5"><span class="rank-label">Internal transfer</span><div class="rank-track"><div class="rank-bar" style="--t:37"><span class="seg c-cost" style="--v:10" data-tip="Cost 5 × 2">10</span><span class="seg c-time" style="--v:6" data-tip="Time 3 × 2">6</span><span class="seg c-access" style="--v:9" data-tip="Accessibility 3 × 3">9</span><span class="seg c-track" style="--v:12" data-tip="Track record 4 × 3">12</span></div></div><span class="rank-total" data-count="37" data-delay="700">37</span></div>
<div class="rank-row" style="--r:6"><span class="rank-label">CTFs and home labs</span><div class="rank-track"><div class="rank-bar" style="--t:35"><span class="seg c-cost" style="--v:10" data-tip="Cost 5 × 2">10</span><span class="seg c-time" style="--v:4" data-tip="Time 2 × 2">4</span><span class="seg c-access" style="--v:15" data-tip="Accessibility 5 × 3">15</span><span class="seg c-track" style="--v:6" data-tip="Track record 2 × 3">6</span></div></div><span class="rank-total" data-count="35" data-delay="790">35</span></div>
<div class="rank-row" style="--r:7"><span class="rank-label">Apprenticeship</span><div class="rank-track"><div class="rank-bar" style="--t:33"><span class="seg c-cost" style="--v:10" data-tip="Cost 5 × 2">10</span><span class="seg c-time" style="--v:8" data-tip="Time 4 × 2">8</span><span class="seg c-access" style="--v:6" data-tip="Accessibility 2 × 3">6</span><span class="seg c-track" style="--v:9" data-tip="Track record 3 × 3">9</span></div></div><span class="rank-total" data-count="33" data-delay="880">33</span></div>
<div class="rank-row" style="--r:8"><span class="rank-label">Government / public sector</span><div class="rank-track"><div class="rank-bar" style="--t:20"><span class="seg c-cost" style="--v:6" data-tip="Cost 3 × 2">6</span><span class="seg c-time" style="--v:2" data-tip="Time 1 × 2">2</span><span class="seg c-access" style="--v:3" data-tip="Accessibility 1 × 3">3</span><span class="seg c-track" style="--v:9" data-tip="Track record 3 × 3">9</span></div></div><span class="rank-total" data-count="20" data-delay="970">20</span></div>
<p class="rank-foot">Each pathway scored 1–5 per criterion, times its weight. * PISCES track record is an estimate (no national data). Track record from ISC2 (2025d) and ISC2 (2025a).</p>
</div>

Note:
We scored each pathway from 1 to 5. Cost and time have a weight of 2; accessibility and track record have a weight of 3, because a pathway only helps if students can get into it and it leads to jobs. Hover a segment to see its raw score.
Track record comes mainly from ISC2's 2025 workforce study: 56% of professionals entered security through IT experience, 6% through certifications, and 3% through internships or apprenticeships (ISC2, 2025d). We also used hiring-manager data (ISC2, 2025a).
The middle scores are close (37–38), so the matrix supports combining pathways rather than picking one winner. Our interviews didn't change any scores, but both graduates credited competitions and networking, which supports combining pathways.

---

<p class="step"><span class="step-n">03</span> Analysis · Interviews</p>

## What we heard

<p class="lede">7 conversations, one pattern: <b>the jobs exist, but beginners can't get in.</b></p>
<div class="emp">
<div class="emp-card">:fa-user-graduate:<b>2 recent graduates</b><span>Bellevue College cybersecurity program</span><ul class="heard"><li>Applications went unanswered or were rejected with no reason given</li><li>Competitions, conferences and networking helped most</li><li>Neither felt the program prepared them for the job search</li></ul><em>Backs: Build hands-on proof · Network locally</em></div>
<div class="emp-card">:fa-building:<b>5 employers and insiders</b><span>Small vendor, large tech, city government, mortgage</span><ul class="heard"><li>One small vendor got <strong>~2,000 applicants in 48 hours</strong>, then hired by referral only</li><li>Teams work 50–60 hour weeks but have no time to train new hires</li><li>Hiring freezes keep postings up while roles go unfilled</li></ul><em>Backs: Apprenticeships · Fixing postings</em></div>
</div>
<p class="deck-foot">:fa-comments: Full interviews: liamadale.github.io/dev300-final-project/interviews/</p>

Note:
Graduates and employers described the same gap from opposite sides. Graduates send applications that get no answer; employers are swamped by bot and unqualified applicants, so they stop posting publicly and hire people they already know. That's why networking and hands-on proof matter so much in our student recommendations. Employers also told us they're understaffed but have no time to train beginners, which is the case for apprenticeships.
All names and employers are redacted. Survivorship bias applies here too (see the bias slide).

---

<p class="step"><span class="step-n">04</span> Decision · Students</p>

## Recommendations: students

<p class="lede">Don't rely on one pathway. <b>Stack them:</b></p>
<div class="recipe">
<div class="rec">:fa-headset:<b>Get an IT job</b><span>Help desk or network technician, then take on security tasks</span><em>Ranked #1 · 46/50</em></div>
<i class="plus">+</i>
<div class="rec">:fa-certificate:<b>Earn one cert</b><span>A well-known one, such as CompTIA Security+</span><em>38/50</em></div>
<i class="plus">+</i>
<div class="rec">:fa-terminal:<b>Build hands-on proof</b><span>PISCES, CTFs and competitions, a home lab</span><em>PISCES #2 · 40/50</em></div>
<i class="plus">+</i>
<div class="rec">:fa-handshake:<b>Network locally</b><span>Conferences, BSides Seattle, ISSA, job fairs</span><em>37/50</em></div>
</div>

Note:
Help desk and network technician jobs are good places to start: 56% of professionals entered security through IT experience (ISC2, 2025d). PISCES is the easiest way for Bellevue College students to get hands-on practice.

---

<p class="step"><span class="step-n">04</span> Decision · Employers</p>

## Recommendations: employers

<div class="emp">
<div class="emp-card">:fa-helmet-safety:<b>Make building experience cheaper</b><span>Treat cybersecurity like a trade: hire apprentices and train them.</span><p class="emp-stat"><strong>7,000+</strong> apprentices hired after the 2022 federal apprenticeship sprint <cite>(White House, 2022)</cite></p><em>Addresses: Funding · Requirements · Access</em></div>
<div class="emp-card">:fa-filter:<b>Fix postings and screening filters</b><span>Match job ads to the skill level employers actually accept.</span><p class="emp-stat">Junior postings ask for <strong>CISSP / CISA</strong>, which need ~5 years of experience <cite>(ISC2, 2025a)</cite></p><em>Addresses: Requirements · Screening</em></div>
</div>

Note:
IT and cybersecurity have more in common with the trades than with the traditional tech roles they're usually seen as, so apprenticeships can help. Many postings ask for CISSP or CISA, yet many hiring managers still consider applicants who don't meet those standards (ISC2, 2025a).
If asked why apprenticeships ranked low in our matrix: slots are scarce, so few students can get into one now. This recommendation is about employers using them more.

---

<p class="step"><span class="step-n">05</span> Reflection · Bias check</p>

## What could bias our results

<div class="bias-main">:fa-eye-slash:<span><b>Survivorship bias:</b> graduates who landed jobs may be easier to reach and more willing to talk than those still looking, so what "worked" may look more reliable than it is.</span></div>
<div class="write-ins">
<div class="write-in"><p class="who">:fa-pen: Liam</p><p>I spent a lot of time participating in extracurricular activities. I will favor them more than other options, which might provide a distorted view.</p></div>
<div class="write-in"><p class="who">:fa-pen: Michelle</p><p><strong>Self-reporting and selection bias:</strong> local contacts and informal interviews reveal real hiring friction, yet they act as a reality check rather than proof of national hiring rates.</p></div>
</div>

Note:
Each of us presents our own bias here.

---

<p class="step"><span class="step-n">05</span> Reflection · Our quarter</p>

## Looking back

<div class="reflect">
<div class="reflect-art-wrap">{{reflection-art}}</div>
<div class="write-ins stacked">
<div class="write-in"><p class="who">:fa-pen: Liam</p><ul>
<li>Worked independently, checked each other's work.</li>
<li>Siloed at the beginning of the quarter, collaborated better towards the end.</li>
<li>Both of us were very responsive. However, text communication sometimes muddied inflection.</li>
</ul></div>
<div class="write-in"><p class="who">:fa-pen: Michelle</p><ul>
<li><strong>Slowing down assumptions:</strong> Applying each course method alongside research and interviews shifted me from blaming hiring tools to seeing employer constraints, bot floods, and training costs.</li>
<li><strong>Checking biases and evidence:</strong> Running the Bias Check and verifying sources taught me to question my own assumptions before jumping to conclusions.</li>
<li><strong>Learning through teamwork:</strong> Working independently first, then leapfrogging milestones and reviewing each other's work kept us learning together without copying and pasting or duplicating effort.</li>
</ul></div>
</div>
</div>
<p class="deck-foot">:fa-book: Full sources: liamadale.github.io/dev300-final-project/sources/</p>

Note:
Each of us talks about our own experience of the quarter and of making this project.

---

<p class="kicker">DEV300 Final Project</p>

# Thanks for watching

Liam Dale & Michelle Stonecastle

<p class="ai-credit">Paper, interviews and sources: liamadale.github.io/dev300-final-project/</p>

Note:
Thank the audience and take questions.
