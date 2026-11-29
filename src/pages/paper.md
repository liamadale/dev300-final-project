---
layout: ../layouts/Page.astro
title: The Entry-Level Cybersecurity Paradox
subtitle: Written section
kicker: Paper
authors: [Liam Dale, Michelle Stonecastle]
date: Fall 2026
toc: true
---

<!--
How to cite: write [@key] using a key from references.bib.
Example: [@isc2_workforce_2024] or [@bls_infosec_analysts; @cyberseek].
The reference list appears where [^ref] is, at the bottom of the page.
-->

## Problem statement

Cybersecurity is regularly described as a field with a massive worker shortage. ISC2's 2024
Cybersecurity Workforce Study estimated a global gap of 4.8 million professionals
[@isc2_workforce_2024], and ISC2's 2025 study shifted its focus to gaps in specific skills rather
than headcount [@securityinfowatch_2025].

> **Problem statement:** Students at U.S. community colleges and universities preparing for
> cybersecurity careers are told the field is short millions of workers, yet when they apply to
> entry-level postings after graduating, many can't land a first security role. About a third of
> organizations in ISC2's 2024 study had no entry-level security staff at all
> [@isc2_employers_act_2024]. As a result, graduates who have invested years of study and tuition
> are left without a starting job and questioning whether to stay in the field.

- **Who:** students and recent graduates, including Bellevue College classmates
- **What:** no first job after years of study and tuition; some leave the field
- **Where:** the U.S. entry-level cybersecurity job market
- **When:** on applying for a first security role

![A LinkedIn logo glowing on a laptop screen above a backlit keyboard in a dark room.](../assets/photo-linkedin.jpg)

_For many students, the job search starts and stalls on sites like LinkedIn. Photo: Unsplash._

### Why this matters to us

This problem is personal. We are both cybersecurity students at Bellevue College, and so are many of
our classmates. We chose this field partly because we kept hearing that employers couldn't find
enough people.

If that message doesn't match what happens when we apply, the time and tuition we are spending now
may not lead to the careers we were promised. The cost is more than money, too. A student who sends
out dozens of applications and hears nothing back may decide they aren't good enough and leave the
field, even though the real barrier was the job market, not their skills.

Understanding why the entry-level door is so hard to open, and which pathways actually get people
through it, can help us and our classmates plan the next few years:

- which jobs to take while still in school
- which certifications are worth paying for
- where to spend our limited time building experience

## Methods

We used four methods from the course, in order, so that each step builds on the one before it.
Together they move from **Problem → Idea Generation → Analysis → Decision → Reflection**.

1. **Root-cause analysis (Problem).** After writing the problem statement, we used a fishbone
   diagram to sort the possible causes into six categories: AI shift, Screening, Demand data,
   Access, Funding, and Requirements. We then ran a 5 Whys chain to follow the main cause down to
   its root, backing each answer with survey data. This step makes sure we are solving the real
   problem and not just a symptom of it.
2. **Divergent thinking (Idea Generation).** Next we brainstormed every pathway into the field we
   could find, from networking and apprenticeships to home labs and internal transfers. In this
   step we held off on judging ideas so that unusual options would not be thrown out too early.
3. **Convergent thinking (Analysis and Decision).** We then narrowed the list with a weighted
   decision matrix. Each pathway was scored from 1 to 5 on cost, time, accessibility, and track
   record (how often it has led to a first security job), and each score was multiplied by the
   weight of its criterion. The pathways with the highest totals became our recommendations.
4. **Bias check (Reflection).** Finally, we looked back at our own process for the biases covered
   in Module 02, especially survivorship bias, since graduates who landed jobs may be easier to
   reach and more willing to talk than those still looking. This step shows where our conclusions
   are weaker and should be read with care.

**Data sources.** Most of our numbers come from industry workforce research: ISC2's yearly
Cybersecurity Workforce Studies and related reports on hiring, early-career staff, and AI
adoption; ISACA's _State of Cybersecurity_ survey; and Lightcast's labor-market data on how many
workers are available for jobs that ask for experience. We also used CyberSeek and the U.S. Bureau
of Labor Statistics for job market and pay data, and the White House's report on the Federal
Cybersecurity Apprenticeship Sprint as an example of a pathway in practice. All sources are listed
on the [Sources](/sources/) page.

### Interviews with Bellevue College graduates

![Black-and-white photo of two people talking at a table with laptops open.](../assets/photo-interview.jpg)

_Our interviews added first-hand experience that published surveys can't capture. Photo:
Unsplash._

Surveys tell us what is happening across the industry, but not what happens to graduates of our
own program. To fill that gap, we collected our own first-hand data by interviewing graduates of
the Bellevue College cybersecurity program, whether they had moved into security, were still
looking, or had gone a different direction.

- **Who we talked to:** _[number] graduates, who finished the program between [years]. [How many]
  now work in security, [how many] in IT, and [how many] are still looking or work outside the
  field._
- **How we found them:** _[e.g. LinkedIn, instructors, the program's alumni network, personal
  contacts]._
- **How the interviews ran:** _[format, e.g. video call or in person], about [length] minutes each,
  between [dates]._

We asked every graduate the same five questions so their answers could be compared:

1. **Starting point:** What IT or work experience did you have before or during the program, and
   what security role were you aiming for?
2. **Career path:** What has your path looked like since graduating, and what has the job search
   been like?
3. **What helped:** Which helped most: your degree, certifications, internships, projects, or
   people you knew? Did certifications make a noticeable difference?
4. **Entry-level postings:** Did you ever feel underqualified for roles labeled entry-level? What
   were those postings actually asking for?
5. **Preparation and advice:** How well did the program prepare you for the work and the
   interviews, and what advice would you give a current student?

**How we used the interviews.** Their answers did two jobs in our analysis. First, they let us
check whether the survey findings, such as entry-level postings that ask for years of experience,
matched what our graduates actually ran into. Second, they fed into the "track record" criterion in
the decision matrix, alongside the national survey data: a pathway scored higher when more of the
graduates we interviewed said it helped them get hired.

## Root-cause analysis

### Fishbone diagram

![Fishbone diagram with six cause categories (AI shift, Screening, Demand data, Access, Funding, Requirements) leading to the problem: qualified students and new grads can't land a first cybersecurity job.](../assets/fishbone-diagram.png)

_Contributing causes of the entry-level paradox, grouped into six categories._

### 5 Whys

1. **Why can't qualified beginners get hired?** Few entry roles exist. 31% of survey participants
   said their security teams had no entry-level professionals, and hiring managers (62% of whom had
   open roles) were focusing on mid- to advanced-level hires [@isc2_employers_act_2024].
   _(Funding, Requirements)_
2. **Why are there so few entry roles?** Teams are budget-constrained. 39% of participants named a
   lack of budget as the top reason for cybersecurity staff shortages, and 38% had experienced
   hiring freezes [@isc2_employers_act_2024]. _(Funding)_
3. **Why does budget pressure fall on beginners?** Beginners take time and money to train. 56% of
   hiring managers said entry-level staff typically need 4–9 months of training to handle tasks
   independently, and 45% spent $1,000–$4,999 to train each one [@isc2_early_career_2025]. 58% were
   concerned about attrition among entry- and junior-level staff [@isc2_hiring_trends_2025], and 52%
   of practitioners expect AI to reduce the need for entry-level staff [@isc2_ai_adoption_2025].
   _(Funding, AI shift)_
4. **Why don't employers train beginners anyway?** Fewer are trying. Just 29% of enterprises
   trained non-security staff to move into security roles, compared with 41% the year before
   [@isaca_state_2025]. The "shortage" story suggests talent can be bought ready-made.
   _(Demand data)_
5. **Why does that story persist?** The most-cited number, the 4.8 million "gap," is "not an
   estimate of current job openings" but the difference between the staff organizations say they
   need and the staff available [@isc2_employers_act_2024]. It hides that the real scarcity is
   experience: U.S. jobs asking for 2+ years of experience had only 77% of the workers they needed
   [@lightcast_q2_2024]. _(Demand data)_

## Divergent thinking: pathways into the field

In this step we listed every way into the field we could think of, without judging whether each
one was realistic. The goal was quantity: obvious routes sit next to unusual ones, and the decision
matrix below narrows them down.

### Already available to Bellevue College students

![Close-up of a laptop keyboard lit in blue by its screen in a dark room.](../assets/photo-keyboard.jpg)

_Programs like PISCES put students in front of real SOC tools while they are still in school.
Photo: Unsplash._

These are the options closest to hand for our classmates, so we list them first.

- **[PISCES](https://pisces-intl.org/) SOC program:** open to every Bellevue College cybersecurity major. Students work as
  unpaid analysts for a non-profit security operations center (SOC), using real SOC tools such as
  Elasticsearch, OpenSearch, and Kibana, and real network monitoring logs from Suricata and
  Malcolm. It is the easiest option for students to reach, and it gives them actual SOC
  experience to put on a résumé.
- **Internships and jobs shared by department heads:** program leaders such as Evan Drake pass
  along internship and job openings to students. These are strong entry points for students who
  have the time to take them on, and who qualify, while still at BC or right at graduation.
- **On-campus IT jobs:** student help desk, lab assistant, or tutoring roles in IT courses.
- **Instructors and classmates as contacts:** asking faculty for introductions, and staying in
  touch with classmates who get hired first.

### Through IT work

- Help desk or IT support role, then moving into security
- Network technician or system administrator role
- Taking on security tasks inside a current IT job (patching, access reviews, phishing reports)
- Internal transfer from IT or another team into the security team
- Managed service provider (MSP) jobs, where one technician covers many small clients

### Through credentials and education

- Entry-level certifications such as CompTIA Security+, ISC2 CC, or CySA+
- Vendor certifications (Microsoft, AWS, Cisco, Splunk)
- Bellevue College's associate and bachelor's cybersecurity degrees
- Transferring to a four-year school or a scholarship program such as CyberCorps SFS
- Bootcamps and free online training (Google certificate, TryHackMe, Hack The Box)

### Through hands-on proof

- Capture-the-flag (CTF) competitions and the
  [National Cyber League (NCL)](https://nationalcyberleague.org/)
- The [Collegiate Cyber Defense Competition (CCDC)](https://www.ccdc.io/), including its regional
  round for our area, the [Pacific Rim CCDC (PRCCDC)](https://prccdc.com/)
- A home lab, with write-ups posted to a portfolio or GitHub
- Bug bounty programs
- Contributing to open-source security tools

### Through people

- Networking and referrals from people already in the field
- Local groups and conferences: ISSA, OWASP, BSides Seattle, DEF CON groups, WiCyS
- Mentorship programs
- LinkedIn outreach and informational interviews

### Through structured programs

- Registered apprenticeships, such as Apprenti in the Seattle area
- Internships and co-ops
- Government and public sector jobs (city, county, state, federal)
- Defense contractors that need Security+ for DoD roles
- Military service in a cyber role

### Unconventional routes

- Volunteering to handle security for a non-profit, church, or small business
- Freelance IT and security setup for local small businesses
- Moving from a nearby field (compliance, audit, fraud, legal, or physical security) into
  governance, risk, and compliance (GRC) roles
- Security awareness training or technical writing roles
- Starting at a security vendor in sales engineering or customer support
- Teaching or TA work in IT courses
- Creating security content (blog, YouTube, or a newsletter) to build a public reputation
- Taking a security role in an industry that struggles to hire, such as healthcare, utilities,
  or local government

## Convergent thinking: decision matrix

Each pathway is scored 1–5 on each criterion (5 is best). The weighted score is the sum of
score × weight.

| Pathway | Cost (×2) | Time (×2) | Accessibility (×3) | Track record (×3) | Weighted score |
|---|:-:|:-:|:-:|:-:|:-:|
| Help desk / IT-adjacent role | 5 | 3 | 5 | 5 | **46** |
| PISCES SOC program (Bellevue College) | 4 | 4 | 5 | 3 | **40** |
| Certifications | 3 | 4 | 5 | 3 | **38** |
| Networking and referrals | 5 | 3 | 4 | 3 | **37** |
| Internship | 4 | 4 | 3 | 4 | **37** |
| Internal transfer | 5 | 3 | 3 | 4 | **37** |
| CTF competitions and home labs | 5 | 2 | 5 | 2 | **35** |
| Apprenticeship | 5 | 4 | 2 | 3 | **33** |
| Government / public sector programs | 3 | 1 | 1 | 3 | **20** |

_The highest possible score is 50._

**Weights.** Accessibility and track record each get a weight of 3, because our audience is
community college students. A pathway only helps them if they can actually get into it and if it
actually leads to jobs. Cost and time each get a weight of 2. They matter, but a student can save
up or wait longer, while a pathway that is closed to them or rarely works can't be fixed by effort.

**How we scored.** _Cost_ is scored high when the pathway is free or pays the student (help desk
jobs, apprenticeships, internships). _Time_ is scored high when it can lead to a security role
within months, not years. _Accessibility_ is scored high when a student without a bachelor's degree
or experience can start it today. _Track record_ comes mainly from ISC2's 2025 workforce study, in
which 56% of professionals entered security through IT experience while only 6% entered through
certifications and 3% through internships or apprenticeships [@isc2_workforce_2025], and from
hiring-manager data on where employers source entry-level staff [@isc2_hiring_trends_2025].
PISCES has no national data, so its track record score of 3 is a placeholder until we hear from
the graduates who took part in it. _[Adjust track record scores once interview answers are
tallied.]_

**Results.** Help desk and other IT roles came out clearly on top (46). They pay, they are open to
beginners, and they are the most common way professionals entered the field. Bellevue College's
PISCES program came second (40). It costs nothing, every cybersecurity major can join it while
still in school, and it gives real SOC experience within months. It lost a point on cost only
because it is unpaid, and its track record score is our most uncertain one. Certifications,
networking, internships, and internal transfers form a close second group (37–38). Apprenticeships
scored well on cost and track record but lost points because slots are scarce. Government programs
ranked last, because recent changes have made them slow and hard for community college students to
get into. Because the second group is so close, the matrix does not point to one winner. Instead, it
supports combining pathways: an IT job, plus one certification such as Security+, plus networking
and hands-on practice. For Bellevue College students, PISCES is the easiest place to get that
hands-on practice.

![Screenshot of a BSides Seattle 2026 talk. The slide, titled "Examples of Communities," shows the logos of OWASP, ISSA, NCCoE, SLCISO, and The CISO Society, next to a video of the speaker.](../assets/photo-bsides-2026.png)

_Local conferences like BSides Seattle point newcomers to communities where networking happens.
Screenshot: BSides Seattle 2026._

## Bias check

_[Our interviewees mostly broke into the field successfully. Discuss survivorship bias and any
other Module 02 biases, and how they limit our conclusions.]_

## Findings and recommendations

_[Summarize the root causes and the recommended pathways. Link to the [Pathways](/pathways/)
page.]_

### Solutions

1. **Make building experience cheaper:** Apprenticeships are a longstanding solution to shortages
   of experienced workers. IT and cybersecurity jobs are usually seen as traditional tech roles,
   even though they have more in common with the trades. Apprenticeships can make getting
   experience easier for beginners and lower the cost of hiring skilled workers by increasing how
   many are available. For example in 2022, the Federal Cybersecurity Apprenticeship Sprint led to
   over 7,000 apprentices being hired [@whitehouse_apprenticeship_2022].
   _(Funding, Requirements, Access)_
2. **Fix entry-level postings and screening filters:** Many cybersecurity positions posted require
   CISSP or CISA certifications, which are out of reach for beginners since both require about five
   years of experience [@isc2_hiring_trends_2025]. Despite this, many hiring managers still end up
   considering applicants who do not meet those high standards [@isc2_hiring_trends_2025]. Job
   postings should be updated to reflect the skill level employers actually accept.
   _(Requirements, Screening)_
3. **Solutions for students:** Get an IT-related job (help desk, network technician), lean into
   security-related tasks if available, get one well-recognized certification like CompTIA
   Security+, build hands-on proof (a portfolio, competitions, a home lab) and participate in local
   networking as much as possible (visit conferences, job fairs, etc.).
   _(Access, AI shift, Screening)_

## References

[^ref]
