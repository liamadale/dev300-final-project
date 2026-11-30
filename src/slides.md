<!--
Presentation slides (reveal.js).
- A line with just --- starts a new slide.
- Lines after "Note:" on a slide are speaker notes (press S while presenting).
- Citations like [@key] are NOT processed on slides; write short sources by hand, e.g. (ISC2, 2024).
- Year letters (2024a, 2025b) match the paper's reference list. Update both together.
-->

<p class="kicker">DEV300 Final Project</p>

# The Entry-Level Cybersecurity Paradox

Liam Dale & Michelle Stonecastle

---

## The paradox

- A reported global gap of 4.8 million professionals (ISC2, 2024a)
- Yet about a third of organizations had no entry-level security staff (ISC2, 2024b)
- Students struggle to land a first job

Note:
Open with the contrast: students hear the field is short millions of workers, then can't find a first job. ISC2's 2025 study shifted its focus from headcount to gaps in specific skills (SecurityInfoWatch, 2025). We come back to what the 4.8 million number really means in the 5 Whys.

---

## Problem statement

The traditional application pipeline is breaking down for entry-level candidates.

- **Who:** students and recent graduates, including our classmates
- **What:** no first job after years of study and tuition; some leave the field
- **Where:** the U.S. entry-level cybersecurity job market
- **When:** on applying for a first security role

Note:
This is personal: we are both cybersecurity students at Bellevue College. Someone who applies to dozens of jobs and hears nothing may decide they aren't good enough, even when the real barrier is the job market.

---

## Root causes: fishbone

- **Funding:** budget cuts, hiring freezes, training time
- **Requirements:** CISSP/CISA on junior postings
- **Demand data:** the "gap" isn't a count of real jobs
- **Screening:** keyword filters, application floods
- **Access:** few hands-on labs, jobs filled by referral
- **AI shift:** AI absorbing Tier 1 tasks

Note:
These are the six categories in our fishbone diagram, with examples from each. The full diagram is in the paper. CISSP and CISA both require about five years of experience, so they are out of reach for beginners (ISC2, 2025a).

---

## Root causes: 5 Whys

<div class="compact">

1. **Why can't beginners get hired?** Few entry roles: 31% said their teams had no entry-level staff (ISC2, 2024b)
2. **Why so few roles?** 39% named lack of budget as the top reason for staff shortages (ISC2, 2024b)
3. **Why does that hit beginners?** 56% of hiring managers said they typically need 4–9 months of training (ISC2, 2025b)
4. **Why not train them anyway?** Only 29% of enterprises trained non-security staff for security roles, down from 41% (ISACA, 2025)
5. **Why does the shortage story persist?** The 4.8 million gap isn't a count of job openings (ISC2, 2024b). It hides the real scarcity, **experience**: U.S. jobs asking for 2+ years had only 77% of the workers they needed (Lightcast, n.d.)

</div>

Note:
Why 2: 38% had also experienced hiring freezes (ISC2, 2024b).
Why 3: 45% of hiring managers spent $1,000 to $4,999 to train each entry-level hire (ISC2, 2025b). 58% were concerned about attrition among entry- and junior-level staff (ISC2, 2025a). 52% of practitioners expect AI to reduce the need for entry-level staff (ISC2, 2025c).
Why 5: The gap is the difference between the staff organizations say they need and the staff available. The "shortage" story suggests talent can be bought ready-made.

---

## Pathways we found

<div class="compact">

- **At Bellevue College:** PISCES SOC program, shared internships, campus IT jobs
- **IT work:** help desk, network or sysadmin roles, internal transfers
- **Credentials:** Security+, ISC2 CC, vendor certifications, degrees
- **Hands-on proof:** CTFs, NCL, CCDC, home labs, open source
- **People:** referrals, mentors, ISSA, OWASP, BSides Seattle
- **Structured programs:** apprenticeships, internships, government, military
- **Unconventional:** non-profit volunteering, moving into GRC, vendor support roles

</div>

Note:
We listed every route without judging it; the decision matrix narrows the list. In PISCES, students work as unpaid analysts for a non-profit security operations center, using real tools and real network monitoring logs. It is open to every Bellevue College cybersecurity major.

---

## What ranked highest

<div class="compact">

| Pathway | Score (out of 50) |
|---|:-:|
| **Help desk / IT-adjacent role** | **46** |
| PISCES SOC program (Bellevue College) | 40* |
| Certifications | 38 |
| Networking and referrals | 37 |
| Internship | 37 |
| Internal transfer | 37 |
| CTF competitions and home labs | 35 |
| Apprenticeship | 33 |
| Government / public sector programs | 20 |

<p>* Uses a placeholder track record score.</p>

</div>

Note:
We scored each pathway from 1 to 5. Cost and time have a weight of 2; accessibility and track record have a weight of 3, because a pathway only helps if students can get into it and it leads to jobs.
Track record comes mainly from ISC2's 2025 workforce study: 56% of professionals entered security through IT experience, 6% through certifications, and 3% through internships or apprenticeships (ISC2, 2025d). We also used hiring-manager data (ISC2, 2025a).
The middle scores are close, so the matrix supports combining pathways. PISCES has no national data, so its track record score of 3 is a placeholder. [Update scores once interview answers are tallied.]

---

## What could bias our results

- **Survivorship bias:** graduates who landed jobs may be easier to reach and more willing to talk than those still looking

_[Other Module 02 biases and how they limit our conclusions]_

Note:
[Finish this slide once the paper's bias check is written.]

---

## Recommendations: students

Combine pathways instead of relying on one:

- Get an IT job and take on security tasks
- Earn one well-known certification, such as Security+
- Build hands-on proof: PISCES, competitions, a home lab
- Network locally at conferences and job fairs

Note:
Help desk and network technician jobs are good places to start. PISCES is the easiest way for Bellevue College students to get hands-on practice.

---

## Recommendations: employers

- **Make building experience cheaper:** a 2022 federal apprenticeship sprint led to 7,000+ apprentices being hired (White House, 2022)
- **Fix postings and screening filters:** match them to the skill level employers actually accept (ISC2, 2025a)

Note:
IT and cybersecurity have more in common with the trades than with the traditional tech roles they're usually seen as, so apprenticeships can help. Many postings ask for CISSP or CISA, yet many hiring managers still consider applicants who don't meet those standards (ISC2, 2025a).
If asked why apprenticeships ranked low in our matrix: slots are scarce, so few students can get into one now. This recommendation is about employers using them more.

---

## Sources

<div class="sources">

- ISACA. (2025). *New ISACA study: Despite understaffed cybersecurity teams, fewer enterprises are training staff for security roles.*
- ISC2. (2024a). *ISC2 Cybersecurity Workforce Study 2024.*
- ISC2. (2024b). *Employers must act as cybersecurity workforce growth stalls and skills gaps widen.*
- ISC2. (2025a). *2025 cybersecurity hiring trends.*
- ISC2. (2025b). *ISC2 research reveals organizations must amend early career hiring practices to strengthen teams.*
- ISC2. (2025c). *ISC2 research reveals cybersecurity teams are taking a cautious approach to AI adoption.*
- ISC2. (2025d). *2025 ISC2 cybersecurity workforce study.*
- Lightcast. (n.d.). *The Lightcast quarterly cybersecurity talent report: Q2 2024.*
- SecurityInfoWatch. (2025). *Cybersecurity skills gaps now outpace headcount shortages.*
- U.S. Bureau of Labor Statistics. *Information Security Analysts.*
- White House. (2022). *Fact sheet: Biden-Harris administration accomplishes cybersecurity apprenticeship sprint.*

</div>
