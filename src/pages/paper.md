---
layout: ../layouts/Page.astro
title: The Entry-Level Cybersecurity Paradox
subtitle: Written section
kicker: Paper
authors: [Liam Dale, Michelle Stonecastle]
institution: Bellevue College
course: DEV300
instructor: Pete Ophoven
date: December 7, 2026
toc: true
asciiHero: true
---

<!--
How to cite: write [@key] using a key from references.bib.
Example: [@isc2_workforce_2024] or [@bls_infosec_analysts; @cyberseek].
The reference list appears where [^ref] is, at the bottom of the page.
-->

Public workforce reports and academic recruiting messages routinely describe cybersecurity as a
field facing an acute labor shortage. In 2024, ISC2 estimated a global gap of 4.8 million
security professionals [@isc2_workforce_2024], and its 2025 study found that skill gaps now
outpace raw staffing shortages [@securityinfowatch_2025]. Yet graduates entering the U.S. job
market face a sharp contradiction: genuine entry-level positions are scarce, and many degree
holders cannot secure a first security role.

This paper examines the systemic causes behind that entry-level paradox and evaluates realistic
pathways into the field for U.S. community college and university graduates. Combining national
workforce data, structured problem-solving methods, and seven field interviews with graduates
and employers, our research shows that the hiring gap is driven by tight budgets, onboarding risk,
and broken screening practices rather than a lack of student ability. Closing this gap requires
action on both sides: employers must lower the cost and risk of training beginners, while
graduates must move beyond cold online applications toward combined pathways built on general IT
work, verifiable hands-on proof, and local networks.

## Problem statement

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

1. **Root-cause analysis (Problem).** After writing the problem statement, we each drew a fishbone
   diagram to sort the possible causes into six categories. Liam's used AI shift, Screening, Demand
   data, Access, Funding, and Requirements; Michelle's used employer hiring practices, mentorship
   and training, tech and AI disruption, macroeconomic conditions, labor market dynamics, and
   professional access. We then merged both diagrams into one combined map, with the category tags
   in the 5 Whys below following Liam's six labels. We ran a 5 Whys chain and checked each step
   against survey data using inductive and deductive reasoning so we solved the real problem
   instead of a symptom.
2. **Divergent and lateral thinking (Idea Generation).** Next we brainstormed every pathway into
   the field we could find, from networking and apprenticeships to home labs and internal transfers.
   In this step we used lateral thinking and held off on judging ideas so that unusual options
   would not be thrown out too early.
3. **Convergent thinking and logical reasoning (Analysis and Decision).** We then narrowed the list
   with a weighted decision matrix. Each pathway was scored from 1 to 5 on cost, time,
   accessibility, and track record (how often it has led to a first security job), and each score
   was multiplied by the weight of its criterion. We used logical reasoning to compare which
   combinations best fit the evidence, and the pathways with the highest totals became our
   recommendations.
4. **Bias check (Reflection).** Finally, we looked back at our own process for the biases covered
   in Module 02, especially survivorship bias, since graduates who landed jobs may be easier to
   reach and more willing to talk than those still looking. This step shows where our conclusions
   are weaker and should be read with care.

**Data sources.** Most of our numbers come from industry workforce research: ISC2's yearly
Cybersecurity Workforce Studies and related reports on hiring, early-career staff, and AI
adoption; ISACA's _State of Cybersecurity_ survey; and Lightcast's labor-market data on how many
workers are available for jobs that ask for experience. An independent Boston Consulting Group
and Global Cybersecurity Forum report similarly found that only 72% of cybersecurity roles are
filled globally despite nearly $200 billion in annual spending [@bcg_gcf_2024]. We also used
CyberSeek [@cyberseek] and the U.S. Bureau of Labor Statistics [@bls_infosec_analysts] for job
market and pay data, and the White House's report on the Federal Cybersecurity Apprenticeship
Sprint as an example of a pathway in practice. All sources are listed on the [Sources](/sources/)
page.

### Interviews with graduates, employers, and industry insiders

Surveys tell us what is happening across the industry, but not what happens to graduates of our
own program or what local employers and insiders run into on the hiring side. To fill that gap, we
combined interviews with graduates of the Bellevue College cybersecurity program (asking each the
same five questions about their starting point, career path, what helped them get hired, and how
well the program prepared them) with five informal conversations with employers, managers, and
public-sector insiders. Their answers let us check the survey findings against real experience and
the "track record" scores in the decision matrix. Who we talked to, the full question
list, and how we used the answers are on the [Interviews](/interviews/) page.

## Root-cause analysis

### Fishbone diagram

<div class="side-by-side">

![Liam's fishbone diagram with six cause categories (AI shift, Screening, Demand data, Access, Funding, Requirements) leading to the problem: qualified students and new grads can't land a first cybersecurity job.](../assets/fishbone-diagram.png)
**Liam's**

![Michelle's fishbone diagram with six cause categories (Employer Hiring Practices, Mentorship and Training Deficit, Tech and AI Disruption, Macroeconomic Conditions, Labor Market Dynamics, Professional Access and Verification) leading to the problem: despite reported talent shortages, new grads can't break in, and entry-level staff are just 5% of the workforce.](../assets/fishbone-diagram-michelle.png)
**Michelle's**

</div>

_Contributing causes of the entry-level paradox, each sorted into six categories. Figures in
Michelle's diagram are from ISC2's 2025 workforce study_ [@isc2_workforce_2025].

#### Combined team fishbone diagram

![Combined fishbone diagram with six cause categories (AI shift, Screening, Demand data, Access, Funding, Requirements) merging both Module 06 analyses and field interviews into the agreed U.S. graduate entry-level hiring problem.](../assets/fishbone-diagram-combined.png)

_Combined root-cause map unifying both Module 06 diagrams, 2025 workforce data, and field
interview findings._

### 5 Whys

1. **Why can't qualified beginners get hired?** Few entry roles exist. In ISC2's 2024 study, 31% of
   survey participants said their security teams had no entry-level professionals, and hiring
   managers (62% of whom had open roles) focused on mid- to advanced-level hires
   [@isc2_employers_act_2024]. By 2025, entry- and junior-level staff made up just 5% of the
   active security workforce, compared with 39% mid-to-senior staff and over 50% managers or
   executives [@isc2_workforce_2025]. _(Funding, Requirements)_
2. **Why are there so few entry roles?** Teams are short on budget. In 2024, 39% of participants
   named lack of budget as the top reason for shortages, and 38% had experienced hiring freezes
   [@isc2_employers_act_2024]. In 2025, 36% of security teams faced budget cuts, 24% had layoffs,
   and 49% of large companies (10,000+ staff) kept hiring freezes in place
   [@isc2_workforce_2025]. _(Funding)_
3. **Why does budget pressure fall on beginners?** Beginners take time and money to train. In
   ISC2's early-career research, 56% of hiring managers said entry-level staff need 4–9 months of
   training to work on their own, and 45% spent $1,000–$4,999 to train each one
   [@isc2_early_career_2025]. Nearly three in five (58%) worried about junior staff leaving
   [@isc2_hiring_trends_2025]. At the same time, 47% of practitioners felt overwhelmed by daily
   workloads, so instead of training beginners, companies outsourced work (20%), used third-party
   providers (19%), or hired contractors (17%), while 40% already automated Tier-1 alert sorting
   and log checks [@isc2_workforce_2025]. Looking ahead, 52% expect AI to reduce the need for
   entry-level staff [@isc2_ai_adoption_2025].
   _(Funding, AI shift, Access)_
4. **Why don't employers train beginners anyway?** Fewer are trying, and most hire from general IT
   jobs rather than school programs. Only 29% of companies trained non-security staff for security
   roles in 2025, down from 41% the year before [@isaca_state_2025]. In ISC2's 2025 workforce
   study, 25% of teams lacked the time or resources to train staff, and across the field 56%
   entered through an IT job while only 10% came straight from cybersecurity education
   [@isc2_workforce_2025]. Meanwhile, cybersecurity degree completions surged 35% over five years
   [@bouchrika_2026], increasing competition for the small pool of entry-level openings.
   _(Demand data, Access)_
5. **Why does that story persist?** The 4.8 million "gap" is "not an estimate of current job
   openings" but the difference between the staff organizations say they need and the staff
   available [@isc2_employers_act_2024]. It hides that the real scarcity is experience: U.S. jobs
   asking for 2+ years of experience had only 77% of the workers they needed [@lightcast_q2_2024].
   Career tools add to the confusion: O*NET OnLine [@onet_online_2024] and Washington's Career
   Bridge [@career_bridge_wa] file security jobs inside the broader information technology field
   rather than treating cybersecurity as its own career field, which makes it harder for students
   and counselors to see which specific roles actually hire beginners.
   _(Demand data, Requirements)_

## Divergent thinking: pathways into the field

In this step we listed every way into the field we could think of, without judging whether each
one was realistic. We used divergent thinking for volume and lateral thinking to look beyond
standard job boards, placing obvious routes next to less common ones before narrowing them down in
the decision matrix below.

### Already available to Bellevue College students

![Close-up of a laptop keyboard lit in blue by its screen in a dark room.](../assets/photo-keyboard.jpg)

_Programs like PISCES put students in front of real SOC tools while they are still in school.
Photo: Unsplash._

These are the options closest to hand for our classmates, so we list them first.

- **[PISCES](https://pisces-intl.org/) Security Operations Center (SOC) program:** open to every
  Bellevue College cybersecurity major. Students work as unpaid analysts for a non-profit security
  operations center, using real monitoring tools such as Elasticsearch, OpenSearch, and Kibana,
  along with real network traffic logs from Suricata and Malcolm. It is the easiest option for
  students to reach, and it gives them real SOC experience to put on a resume.
- **Internships and jobs shared by department heads:** program leaders such as Evan Drake pass
  along internship and job openings directly to students. These are strong entry points for
  students who have the time to take them on, and who qualify, while still at Bellevue College or
  right at graduation.
- **On-campus IT jobs:** student help desk, lab assistant, or tutoring roles in IT courses.
- **Instructors and classmates as contacts:** asking faculty for introductions, and staying in
  touch with classmates who get hired first.

### Through IT work

- Help desk or IT support role, then moving into security
- Network technician or system administrator role
- Taking on security tasks inside a current IT job (patching systems, reviewing user access, and
  handling phishing reports)
- Internal transfer from IT or another department into the security team
- Managed service provider (MSP) jobs, where one technician supports security and IT for many
  small businesses at once

### Through credentials, degrees, and career-mapping tools

- Entry-level certifications such as CompTIA Security+, ISC2 Certified in Cybersecurity (CC), or
  CySA+
- Vendor certifications (Microsoft, AWS, Cisco, Splunk)
- Bellevue College's associate and bachelor's cybersecurity degrees
- Transferring to a four-year school or a scholarship program such as CyberCorps Scholarship for
  Service (SFS)
- Bootcamps and free online training (Google Cybersecurity Certificate, TryHackMe, Hack The Box)
- Career-mapping tools such as [CyberSeek](https://www.cyberseek.org/) [@cyberseek] and
  [O*NET OnLine](https://www.onetonline.org/) [@onet_online_2024] to match specific target roles (such as security
  analyst, incident responder, or compliance analyst) instead of applying broadly to every
  "cybersecurity" posting

### Through hands-on proof

- Capture-the-flag (CTF) competitions and the
  [National Cyber League (NCL)](https://nationalcyberleague.org/)
- The [Collegiate Cyber Defense Competition (CCDC)](https://www.ccdc.io/), including its regional
  round for our area, the [Pacific Rim CCDC (PRCCDC)](https://prccdc.com/)
- A home lab, with write-ups posted to a portfolio or GitHub
- Bug bounty programs (getting paid or credited to find and report real software flaws)
- Contributing to open-source security tools

### Through people and local word-of-mouth

- Networking and referrals from people already in the field, which is essential when small firms
  stop posting jobs online to avoid automated application floods
- Local groups and conferences: ISSA, OWASP, BSides Seattle, DEF CON groups, and Women in
  CyberSecurity (WiCyS)
- Mentorship programs
- LinkedIn outreach and informational interviews (short conversations to learn how a role works,
  not to ask for a job on the spot)

### Through structured and regional Washington programs

- Registered apprenticeships, such as Apprenti in the Seattle area
- [WorkSource Seattle-King County](https://www.worksourceskc.org/) [@worksourceskc_2023] and Washington's
  [Career Bridge](https://careerbridge.wa.gov/) [@career_bridge_wa] for local job placement, paid training programs,
  and apprenticeship grants (note: Career Bridge and O*NET OnLine do not treat
  cybersecurity as its own career category, so students and workforce counselors should search for
  specific job titles such as "Information Security Analysts")
- Internships and co-ops
- Government and public-sector jobs (city, county, state, federal)
- Defense contractors that require Security+ for Department of Defense (DoD) roles
- Military service in a cyber role

### Less common and lateral routes

- Volunteering to handle basic security setup for a non-profit, church, or small local business
- Freelance IT and security setup for local small businesses
- Moving from a nearby field (compliance, audit, fraud, legal, or physical security) into
  Governance, Risk, and Compliance (GRC), the rules and auditing side of cybersecurity
- Security awareness training or technical writing roles
- Starting at a security vendor in sales engineering or customer support
- Teaching or teacher-assistant work in IT courses
- Creating security content (blog, YouTube, or a newsletter) to build a public track record
- Taking a security role in an industry that struggles to hire, such as healthcare, utilities,
  or local government

## Convergent thinking: decision matrix

### The matrix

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

### Weights

Accessibility and track record each get a weight of 3, because our audience is
community college students. A pathway only helps them if they can actually get into it and if it
actually leads to jobs. Cost and time each get a weight of 2. They matter, but a student can save
up or wait longer, while a pathway that is closed to them or rarely works can't be fixed by effort.

### How we scored

_Cost_ is scored high when the pathway is free or pays the student (help desk
jobs, apprenticeships, internships). _Time_ is scored high when it can lead to a security role
within months, not years. _Accessibility_ is scored high when a student without a bachelor's degree
or experience can start it today. _Track record_ comes mainly from ISC2's 2025 workforce study, in
which 56% of professionals entered security through IT experience while only 6% entered through
certifications and 3% through internships or apprenticeships [@isc2_workforce_2025], and from
hiring-manager data on where employers source entry-level staff [@isc2_hiring_trends_2025].
PISCES has no national data, and neither graduate we interviewed had taken part in it, so its
track record score of 3 is a cautious middle estimate rather than a measured result. Our interviews
did not change any scores: neither graduate had yet landed a dedicated security role, but both
named competitions and networking as what helped most, which supports keeping those pathways in a
combined plan.

### Results

Help desk and other IT roles came out clearly on top (46). They pay, they are open to
beginners, and they are the most common way professionals entered the field. Bellevue College's
PISCES program came second (40). It costs nothing, every cybersecurity major can join it while
still in school, and it gives real SOC experience within months. It lost a point on cost only
because it is unpaid, and its track record score is our most uncertain one. Certifications,
networking, internships, and internal transfers form a close middle group (37–38). Apprenticeships
scored well on cost and time but lost points because slots are scarce. Government programs
ranked last, because recent changes have made them slow and hard for community college students to
get into. Because the middle group is so close, the matrix does not point to one pathway that is
enough on its own. Instead, it supports combining pathways: an IT job, plus one certification such as Security+, plus networking
and hands-on practice. For Bellevue College students, PISCES is the easiest place to get that
hands-on practice.

![Screenshot of a BSides Seattle 2026 talk. The slide, titled "Examples of Communities," shows the logos of OWASP, ISSA, NCCoE, SLCISO, and The CISO Society, next to a video of the speaker.](../assets/photo-bsides-2026.png)

_Local conferences like BSides Seattle point newcomers to communities where networking happens.
Screenshot: BSides Seattle 2026._

## Bias check

### Survivorship bias

Most graduates who are willing to talk about their job search are people who eventually made it
into IT or security work. Graduates who gave up after dozens of silent rejections are much harder
to find and less eager to revisit a painful search. If we only look at what worked for people who
got hired, ordinary steps like earning Security+ or attending a meetup can look like a guarantee
when plenty of other applicants did the same steps and still got screened out.

### Other biases

Several Module 02 biases also affect our evidence and scoring:

- **Selection and convenience bias:** Our interviews came from personal networks, local Washington
  contacts, and Bellevue College circles rather than a random national sample. A small business
  that quit public job boards or municipal staff pulling 60-hour weeks reflect real local
  pressures, yet they do not speak for every employer.
- **Confirmation bias:** As cybersecurity students watching our own classmates struggle to get
  hired, it is easy to focus on data that blames employers and ignore real employer constraints. To
  counter that, we actively checked employer-side problems like automated application floods,
  training costs, and client security risks.
- **Survey sponsor bias:** Much of our national data comes from ISC2 and ISACA, which are
  professional organizations that sell memberships and certifications. Their reports are credible
  industry benchmarks, yet they naturally frame workforce problems around formal credentials and
  training budgets.
- **Weighting subjectivity:** We weighted accessibility (×3) and track record (×3) higher than
  cost (×2) and time (×2) because community college students cannot use pathways closed to
  beginners. Someone switching careers with savings or an existing tech job might weight those
  criteria differently.
- **Self-reporting bias:** Both industry surveys and informal interviews rely on what people choose
  to share. Hiring managers may understate how heavily automated filters screen out beginners, while
  job seekers may downplay dead ends or plain luck when looking back on how they got hired.

### How these limit our conclusions

Because of these biases, our decision matrix is a practical planning guide for Bellevue College
students rather than a scientific prediction of who will get hired. Our local conversations act as
a reality check on national surveys rather than proof of national hiring rates. That is also why
we recommend combining low-cost, accessible steps instead of betting everything on one certificate
or cold online applications.

## Findings and recommendations

Our root-cause analysis and decision matrix point to three coordinated actions for employers,
educators, and students:

### Solutions

1. **Make building experience cheaper and protect mentoring time:** Apprenticeships are a
   longstanding solution to shortages of experienced workers. IT and cybersecurity jobs are usually
   seen as traditional tech roles, even though they have more in common with the trades. Paid
   apprenticeships backed by colleges, employers, and state or federal grants can lower the cost of
   hiring beginners and set aside protected mentoring hours so overloaded senior staff (47% of whom report feeling overwhelmed
   [@isc2_workforce_2025]) can train new hires without falling behind. For example, in 2022 the
   Federal Cybersecurity Apprenticeship Sprint led to over 7,000 apprentices being hired
   [@whitehouse_apprenticeship_2022]. _(Funding, Requirements, Access)_
2. **Fix entry-level postings and automated resume filters:** Many cybersecurity positions posted
   require CISSP or CISA certifications, which are out of reach for beginners since both require
   about five years of experience [@isc2_hiring_trends_2025]. Despite this, many hiring managers
   still end up considering applicants who do not meet those high standards
   [@isc2_hiring_trends_2025]. Job postings should be updated to reflect the skill level employers
   actually accept, and automated resume filters should look for hands-on lab work, basic
   scripting, and entry certifications instead of auto-rejecting anyone without a prior IT title.
   Unchecked automated screening also carries legal risk, as shown by a May 2025 federal
   collective-action ruling against Workday over alleged AI hiring bias [@holland_knight_2025].
   _(Requirements, Screening)_
3. **Train students to work alongside AI tools and combine pathways:** Programs and employers
   should teach new analysts how to check and supervise AI-driven alert tools (student SOC programs
   such as PISCES are a natural place for this) rather than treating AI as a simple replacement for junior staff. For students, get an
   IT-related job (help desk, network technician), lean into security-related tasks if available,
   get one well-recognized certification like CompTIA Security+, build hands-on proof (a
   portfolio, competitions, a home lab), and participate in local networking as much as possible
   (visit conferences, job fairs, and meetups). _(Access, AI shift, Screening)_

## Conclusion

The entry-level cybersecurity hiring gap is driven by employer training costs, onboarding risk,
automated resume filters, and floods of automated online applications. National workforce data,
checked against seven local interviews, suggests that no single credential or cold online application
reliably opens the first door. For Bellevue College students and peers entering the field, the
most dependable strategy is stacking paid general IT experience, verifiable hands-on practice such
as the PISCES SOC program or home labs, one respected certification, and local referrals. At the
same time, lasting industry progress depends on employers and educators expanding paid
apprenticeships, protecting senior mentoring time, and aligning entry-level job postings with
actual beginner capabilities.

## References

The sources cited in this paper are listed below. For every source we used across the project,
see the [Sources](/sources/) page.

[^ref]

## Appendix A: Team Member Roles and Contributions

| Team Member | Roles | Key Contributions and Deliverables |
| :--- | :--- | :--- |
| **Liam Dale** | Web Architecture and Deployment Lead; Quantitative and Decision Matrix Lead; Presentation Deck Lead and Co-Presenter | Built and deployed the project website, presentation slides, automatic APA citation system, and publishing workflow; completed an individual Module 06 Fishbone diagram, 5 Whys causal chain, and primary workforce research (ISC2, ISACA, Lightcast, White House); drafted the initial paper outline, Weighted Decision Matrix, and home-page visual summary; interviewed two Bellevue College cybersecurity graduates; rewrote the slide deck and added the image lightbox and side-by-side Fishbone layout; finalized the decision matrix scoring and edited the recorded presentation. |
| **Michelle Stonecastle** | Project Planning and Research Strategy Lead; Field Research and Qualitative Lead; Root-Cause Synthesis and Quality Assurance Lead; Co-Presenter | Built the 20-step upfront action plan, Part 1 project plan, and 3-layer project scope; completed an individual Module 06 Fishbone diagram, 5 Whys causal chain, and primary workforce research (`ISC2 2025`, `SANS 2026`, `CyberSeek`, `BLS`); compiled the 40+ source `docs/SOURCE_VAULT.md` (APA 7 and Chicago 18th Edition) and verified citations; built the combined team Fishbone diagram (`fishbone-diagram-combined.png`) and expanded Divergent Thinking pathways; authored the Master Interview Question Guide (`Appendix C`) and conducted five Fall 2026 employer and insider interviews plus peer observations (`interviews.md`); drafted the Bias Check (including self-reporting bias) and Findings summary, and co-delivers the presentation; designed reusable prompt workflows, structured Markdown checklists, and compliance and rubric audit gates to prevent drift and verify drafts, citations, and deliverables across the project. |

## Appendix B: Individual Reflections

### Michelle Stonecastle

When I started my Bachelor of Applied Science (BAS) in Cybersecurity, school and industry headlines promised millions of open jobs, yet classmates, working IT staff, and recent graduates described barriers everywhere. Digging into NIST, ISACA, and ISC2 studies alongside our interviews showed why: massive floods of online applications and bots push employers toward automated filters, ghost postings, and mid-level requirements instead of entry-level hiring. Building our problem statement, combining both Fishbone diagrams, and running the 5 Whys and Bias Check forced me to slow down and see the problem from the employer side too, not just blame hiring tools. Working with a proactive accountability partner also taught me how to split work cleanly and rely on structured Markdown checklists and audits to keep a large project aligned. Going forward, I know mass-applying online wastes time; instead, I am focusing my job search on networking, word of mouth, hands-on portfolio projects, and selective applications to roles I genuinely want.

### Liam Dale

I think this project went well, though I feel that I may have rushed parts of it, especially given the differences in our problem statements that we had to resolve. I learned more about communicating clearly with a teammate and pushing a project out the door. I could have done a better job at providing more time and space to let our ideas get thoroughly tested, but overall I feel that we provided a useful paper and recording for students who are still attending Bellevue College, which was the ultimate goal.

## Appendix C: Interview Questionnaires

Before conducting field conversations, we built a full exploratory question bank covering Bellevue College graduates, general employers, small-business owners, security leaders, and working professionals. Each conversation drew on the subset of questions relevant to that person's role, and our redacted field notes are published on [Interviews](/interviews/).
