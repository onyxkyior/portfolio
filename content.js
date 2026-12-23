// This is the only file you need to edit.
// Change the text between the quotes and save. Anything still in [brackets] is hidden until you fill it in.

window.SITE = {
  name: "Jessica Ogwuru",
  firstName: "Jessica",
  whatIDo: "a marketer who builds products",
  role: "MS Business Analytics student at SMU Cox",
  statement: "I find the real problem, prototype a fix, and let the data tell me if it works.",
  timeZone: "America/Chicago",
  // The "I'm probably..." line under your name, for each day. Dallas time, 0 to 24 (8.5 = 8:30 AM, 13.5 = 1:30 PM).
  // Each line: [from, to, what you're probably doing]. Keep it to 2 or 3 words.
  week: {
    Mon: [
      [0, 1, "still coding"],
      [1, 7, "fast asleep"],
      [7, 8.5, "sipping matcha"],
      [8.5, 13.5, "running analytics at Hegi"],
      [13.5, 14, "lunch break"],
      [14, 15, "coding an AI tool"],
      [15, 16, "at the gym"],
      [16, 17, "meeting classmates"],
      [17, 18, "finishing an assignment"],
      [18, 22, "at SMU Cox"],
      [22, 23, "cooking dinner"],
      [23, 24, "watching Netflix"]
    ],
    Tue: [
      [0, 1, "watching anime"],
      [1, 7, "fast asleep"],
      [7, 8.5, "making smoothies"],
      [8.5, 13.5, "running analytics at Hegi"],
      [13.5, 14, "lunch break"],
      [14, 15, "hitting the books"],
      [15, 16, "at the gym"],
      [16, 17, "practicing a presentation"],
      [17, 18, "meeting classmates"],
      [18, 22, "at SMU Cox"],
      [22, 23, "cooking dinner"],
      [23, 24, "watching YouTube"]
    ],
    Wed: [
      [0, 1, "debugging an app"],
      [1, 7, "fast asleep"],
      [7, 8.5, "sipping matcha"],
      [8.5, 13.5, "running analytics at Hegi"],
      [13.5, 14, "lunch break"],
      [14, 15, "building a dashboard"],
      [15, 16, "at the gym"],
      [16, 17, "finishing an assignment"],
      [17, 18, "practicing a presentation"],
      [18, 22, "at SMU Cox"],
      [22, 23, "cooking dinner"],
      [23, 24, "watching Netflix"]
    ],
    Thu: [
      [0, 1, "one more episode"],
      [1, 7, "fast asleep"],
      [7, 8.5, "making smoothies"],
      [8.5, 13.5, "running analytics at Hegi"],
      [13.5, 14, "lunch break"],
      [14, 15, "hitting the books"],
      [15, 16, "at the gym"],
      [16, 17, "meeting classmates"],
      [17, 18, "finishing an assignment"],
      [18, 22, "at SMU Cox"],
      [22, 23, "cooking dinner"],
      [23, 24, "clearing my desk"]
    ],
    Fri: [
      [0, 1, "watching gamers stream"],
      [1, 7, "fast asleep"],
      [7, 8.5, "sleeping in"],
      [8.5, 10, "sleeping in"],
      [10, 13.5, "at brunch"],
      [13.5, 14, "watching a documentary"],
      [14, 15, "out thrifting"],
      [15, 16, "at the gym"],
      [16, 17, "painting something"],
      [17, 18, "digging through vinyl"],
      [18, 22, "out with friends"],
      [22, 23, "out with friends"],
      [23, 24, "watching a podcast"]
    ],
    Sat: [
      [0, 1, "out with friends"],
      [1, 7, "fast asleep"],
      [7, 8.5, "sleeping in"],
      [8.5, 9, "sleeping in"],
      [9, 13.5, "coding my apps"],
      [13.5, 14, "comic book hunting"],
      [14, 15, "out thrifting"],
      [15, 16, "on a trail"],
      [16, 17, "playing The Sims"],
      [17, 18, "painting something"],
      [18, 22, "watching anime"],
      [22, 23, "watching gamers stream"],
      [23, 24, "out with friends"]
    ],
    Sun: [
      [0, 1, "at the movies"],
      [1, 7, "fast asleep"],
      [7, 8.5, "sleeping in"],
      [8.5, 9, "sleeping in"],
      [9, 13.5, "painting something"],
      [13.5, 14, "watching a podcast"],
      [14, 15, "digging through vinyl"],
      [15, 16, "on a walk"],
      [16, 17, "playing The Sims"],
      [17, 18, "meal prepping"],
      [18, 22, "watching anime"],
      [22, 23, "at the movies"],
      [23, 24, "at the movies"]
    ]
  },
  intro: "Marketer by instinct, product builder by habit. Here's the work, filed neatly for once.",
  status: "Looking for product strategy, product management and innovation roles from summer 2027. Open to relocating",
  location: "Dallas, TX", // only used for the clock; the site does not say where you live
  email: "jogwuru@smu.edu",
  phone: "708 625-6917",
  linkedin: "https://www.linkedin.com/in/jessica-ogwuru/",
  github: "https://github.com/onyxkyior",
  tableau: "[Tableau Public profile link]",
  resumePdf: "resume.pdf",
  // Pictures of each resume page, shown in the pop-up when someone clicks your name or Resume.
  resumeImages: ["images/resume-1.jpg"],
  // Words in the "probably" line that become links.
  autoLinks: { "SMU Cox": "https://smu.edu/cox/msba", "Hegi": "https://www.smu.edu/provost/saes/academic-support/hegi-career-center" },
  // Your photo. It shows when visitors hover your name, and in About.
  photo: "images/me/headshot.jpg",
  // Suggested questions in the "Ask about Jessica" chat.
  chatStarters: ["What is Jessica looking for?", "What did Jessica own on the AvalonBay project?", "What tools does Jessica use most?", "What is Studio Onyx?"],

  // One folder per category. "category" on each project must match a folder name.
  folders: [
    { name: "Consumer Insights & Marketing", short: "Consumer Insights", color: "#43b8f5" },
    { name: "Analytics & Product Innovation", short: "Analytics & Product", color: "#ffc93c" },
    { name: "Business Strategy & Consulting", short: "Strategy & Consulting", color: "#36c97c" },
    { name: "Certifications", short: "Certifications", color: "#e85d75",
      note: "In progress: Google Project Management (toward the PMP), HubSpot Reporting, and Qualtrics XM Fundamentals training." },
    { name: "Creative", short: "Creative", color: "#8fd3c7",
      note: "Side projects I build because I got curious. Some turn into tools, some are just fun.",
      peek: ["images/creative/paper-crumpled.jpg", "images/creative/paper-note.jpg", "images/creative/paper-bin.jpg"] },
    { name: "Studio Onyx", short: "Studio Onyx", color: "#1c1c1c", goTo: "#studio", peek: ["images/onyx/black-joy.png", "images/onyx/mandys-beauty.png", "images/onyx/tn-logo.png"] }
  ],

  // Your main projects, in the order shown. The first one gets the big featured spot.
  // role: what YOU did on a team project. linkLabel: the button text.
  // stat: one short result shown big on the card (a number a recruiter sees first).
  work: [
    {
      "title": "AvalonBay: Who Wants a Better One-Bedroom?",
      "stat": "3,140 renters, 3 segments, 1 plan",
      "shows": "New product concept, segmentation, pricing strategy, opportunity sizing",
      "color": "#e9d9b6",
    "category": "Consumer Insights & Marketing",
      "tools": [
        "Latent class analysis",
        "R",
        "Market segmentation",
        "Naive Bayes",
        "Product strategy"
      ],
      "problem": "Which one-bedroom renters should AvalonBay target, and what should it build for them? Data: 3,140 renters surveyed on 17 apartment design choices.",
      "opportunity": "Most renters in the survey wanted more than a standard one-bedroom but valued different upgrades, so one product could serve two groups if it was marketed two ways.",
      "vision": "Avalon Enhanced Living: one upgraded one-bedroom, priced through a test before it is built at scale.",
      "validation": "Projected value only, nothing has been built. The $0, $50 and $100 premium test is designed to prove demand before a pilot, and the typing tool was checked on 628 holdout renters it had never seen.",
      "did": "Narrowed 17 design features to the 7 that best separate renters (Cramer's V), compared 2 to 5 segment models, and chose 3 on BIC and stability. Built a 4-question typing tool that places a new renter in a segment.",
      "result": "Three segments: Selective Upgraders (49%), Space Maximizers (32%) and Practical Standard (19%). 81% of renters fall in the two priority segments, so the strategy is one enhanced apartment, Avalon Enhanced Living, marketed two ways: kitchen and storage for Selective Upgraders, the enclosed den and balcony for Space Maximizers. A controlled test of $0, $50 and $100 monthly premiums measures lease conversion, days to lease and concessions. Starting inventory hypothesis: 80% enhanced, 20% standard. At $50 a month and 95% occupancy, every 100 enhanced units add about $57K in annual gross rent, before construction costs. The plan is Validate, Test, then Pilot, each step earning the next. The typing tool was right for 75.8% of 628 holdout renters.",
      "role": "Owned the strategy section (slides 20 to 25: what AvalonBay should build, how to market it, cost and inventory, the Validate, Test, Pilot plan and the executive ask) and built the 4-question renter typing tool. Team of 4.",
      "image": "images/avalonbay.jpg",
      "gallery": ["images/avalonbay-slide-21.jpg", "images/avalonbay-slide-22.jpg", "images/avalonbay-slide-23.jpg", "images/avalonbay-slide-24.jpg", "images/avalonbay-slide-25.jpg"],
      "galleryStyle": "slides",
      "link": "demos/avalonbay-typing-tool.html",
      "linkLabel": "Try the typing tool",
      "embed": ""
    },
    {
      "title": "American Airlines Capacity Planning",
      "stat": "Dallas first: 10 routes, ~2.5M more seats in 2027",
      "image": "images/aa-4-recommendation.jpg",
      "gallery": ["images/aa-1-recovery.jpg", "images/aa-2-vs-southwest.jpg", "images/aa-3-2027-capacity.jpg", "images/aa-4-recommendation.jpg"],
      "galleryStyle": "slides",
      "shows": "Market intelligence, competitive benchmarking, strategic problem framing, executive dashboards",
      "color": "#c9d7e6",
    "category": "Analytics & Product Innovation",
      "tools": [
        "Tableau",
        "Alteryx",
        "Python",
        "BTS data",
        "Competitive intelligence"
      ],
      "problem": "How much capacity will American need at its hubs in 2027, and how does it compare with Southwest on shared routes?",
      "opportunity": "Where American already outperforms Southwest is where new seats are most likely to fill, so the shared-route comparison points to where to grow first.",
      "did": "Compiled 2019 to 2025 BTS data covering 387 American and 222 Southwest airports. Co-built interactive Tableau dashboards on post-COVID hub recovery, shared-route seat utilization and 2027 capacity needs.",
      "result": "Ten hubs carried 104.6% of 2019 passengers in 2025, but only 6 of 10 were back above 2019. American beat Southwest's load factor on 42 of 46 Dallas shared routes (91.3%), versus 81 of 120 elsewhere. Ten routes need about 2.5M more seats in 2027 to hold an 85% load factor. Recommendation: add 2027 summer capacity on those 10 routes first, led from DFW.",
      "role": "Owned the data end to end. Pulled the BTS data, cleaned it in Alteryx and checked it with AI tools, then shared it so classmates could build their own analyses. Wrote the strategy questions for all 3 dashboards, built the second dashboard, and used Python to merge all 3 dashboards' data into one packaged workbook.",
      "link": "https://public.tableau.com/app/profile/lynne.berka/viz/Team5-DataVis/Dashboard1HubRecovery",
      "linkLabel": "Open in Tableau Public",
      "embed": "https://public.tableau.com/views/Team5-DataVis/Dashboard1HubRecovery"
    },
    {
      "title": "Gartner Case Competition: From AI Pilots to Enterprise Value",
      "stat": "$1.8M in stalled pilots cut",
      "shows": "Financial modeling, scoring and prioritization, executive storytelling",
      "color": "#d6e2c8",
    "category": "Business Strategy & Consulting",
      "tools": [
        "Consulting",
        "Financial modeling",
        "Excel",
        "AI governance"
      ],
      "problem": "A government agency paused new AI spending after its pilots stalled. 38% of its $5.8M AI budget was non-performing or redundant. What should it keep, fix or stop?",
      "did": "Scored 9 pilots on five tests (mission value, risk, adoption, scalability, ROI) and sorted them into scale, remediate, consolidate or stop. Co-designed an 18-month roadmap and governance model, and built a 3-year TCO model.",
      "result": "Recommended stopping or suspending $1.8M of pilots and moving budget toward training, which got $180K against $4.05M on software. The model pays back in Year 4 with a $456K net benefit.",
      "role": "Built the full 48-slide deck. Scored the 9 pilots in Excel, co-designed the roadmap and governance model, and modeled the 3-year TCO. Team project.",
      "image": "images/gartner-cover.jpg",
      "link": "files/Gartner-AI-Case-Jessica-Ogwuru.pdf",
      "linkLabel": "Download the full deck (PDF)",
      "embed": ""
    },
    {
      "title": "Hegi Match: Internship Matching for SMU",
      "stat": "Live, still improving",
      "graduated": true,
      "shows": "Problem discovery, product vision, MVP development, stakeholder approval",
      "color": "#c9d6f0",
    "category": "Analytics & Product Innovation",
      "tools": [
        "Python",
        "FastAPI",
        "Claude API",
        "Microsoft Azure",
        "GitHub Actions CI/CD"
      ],
      "problem": "Hegi staff place students into internships by hand across several programs, each with its own rules, so matching takes time and good fits get missed.",
      "opportunity": "Staff were used to the manual process and hadn't flagged it as a problem. Once I described what a matching tool could do, they saw the unmet need right away.",
      "vision": "One place where staff load a program's rules, jobs and resumes and get a placement plan for the whole cohort, not one student at a time.",
      "validation": "Shown to Hegi staff and approved by Hegi leadership, then deployed. No usage numbers yet; SMU has not approved it for real student records.",
      "did": "Built an app that reads Hegi's raw files, works out which program they belong to and places students by that program's rules. It compares the job list with a catalog of resumes, uses cohort-wide optimization so the whole group is placed well, and flags positions that look mostly clerical. Anyone can add jobs several ways, so it fits any recruiting process.",
      "result": "Live on Microsoft Azure with automated deploys through GitHub Actions, and approved by Hegi leadership. A public demo runs on made-up students and positions; staff sign in to a separate workspace.",
      "role": "Designed and built it on my own, with AI as my coding partner.",
      "image": "images/hegi-match-live.jpg",
      "link": "https://hegimatch-smu.northcentralus.cloudapp.azure.com/",
      "linkLabel": "Try the live demo",
      "embed": ""
    },
    {
      "title": "Pony Funds: Scholarship Finder for SMU Students",
      "shows": "Product discovery, eligibility filtering, conversational search, data integrity testing",
      "color": "#efc9bf",
    "category": "Analytics & Product Innovation",
      "tools": [
        "Python",
        "Streamlit",
        "MySQL",
        "SQL",
        "Gemini API",
        "UX/UI"
      ],
      "problem": "SMU funding is spread across admissions pages, department emails and other sites, so students can't tell what they qualify for.",
      "opportunity": "Students don't need more listings, they need to know which ones fit them. Filtering by eligibility answers that directly.",
      "did": "Built a live web app on a 27-table MySQL database (2 views, 5 triggers) holding 64 real SMU funding records and 447 programs. Students filter by class year and program, save and track awards, or drop in a resume to get matches. An Ask the Catalog feature has Gemini write one checked, read-only SQL query.",
      "result": "Every listing links to its official source. Missing amounts and deadlines show as \"Not published\" instead of a guess.",
      "role": "Built the entire app on my own with AI-assisted development. The idea came from teammate Raissa Umwali, and we each gathered half the data.",
      "image": "images/pony-funds.jpg",
      "link": "https://ponyfunds-smu.streamlit.app/",
      "linkLabel": "Open the live app",
      "embed": ""
    },
    {
      "title": "Pony Funds RAG: AI Answers With Sources",
      "stat": "Right passage found for 38 of 40 questions, up from 25",
      "shows": "RAG (retrieval-augmented generation), semantic search, testing and improving AI",
      "color": "#efc9bf",
      "category": "Analytics & Product Innovation",
      "tools": ["RAG", "Semantic search", "ChromaDB", "Gemini API", "Python", "MySQL"],
      "problem": "How do you let students ask an AI about scholarships without it making up an award, a deadline or a GPA rule?",
      "did": "Built the AI side of Pony Funds so it looks things up before it answers. SQL finds the awards that fit the student, semantic search in ChromaDB finds the closest passages in meaning from 8 funding guides, and Gemini is told to explain using only those, with a label pointing to each source. It goes past a basic chatbot: it handles follow-up questions, matches a dropped-in resume without saving it, and still returns the awards and links if the AI is down.",
      "result": "The first version matched words, and testing showed the limit: \"Can I reuse the same personal statement everywhere?\" missed the guide's own passage on essays. After the move to semantic search, the right passage was in the top 3 for 38 of 40 test questions, up from 25.",
      "role": "Built the app on my own with AI-assisted development. The idea for Pony Funds came from teammate Raissa Umwali, and we each gathered half the data.",
      "next": "Testing with real student questions, and grading the written answers, not only the lookup.",
      "image": "images/pony-funds-rag.jpg",
      "link": "https://ponyfunds-smu.streamlit.app/",
      "linkLabel": "Open the live app",
      "link2": "files/Pony-Funds-RAG-Case-Study-Jessica-Ogwuru.pdf",
      "link2Label": "Read the 1-page case study",
      "embed": ""
    },
    {
      "title": "AvalonBay Renter Typing Tool",
      "stat": "75.8% right on 628 holdout renters",
      "shows": "Predictive classification, turning a model into a tool people can use",
      "category": "Consumer Insights & Marketing",
      "tools": ["Naive Bayes", "HTML/JavaScript", "Segmentation"],
      "problem": "Once AvalonBay knows its three renter segments, how does a leasing team tell which segment a new renter belongs to?",
      "did": "Turned the segmentation model into a short web tool. A renter answers 4 questions, one about rent budget and three about apartment features, and the tool places them in a segment.",
      "result": "Correct for 75.8% of 628 holdout renters. Anyone can try it in about a minute.",
      "role": "Built the tool myself as part of the AvalonBay team project.",
      "image": "images/avalonbay-floorplan.jpg",
      "link": "demos/avalonbay-typing-tool.html",
      "linkLabel": "Try the typing tool"
    },
    {
      "title": "Metro Cable & Wireless: Taking Phone Sales Online",
      "stat": "$13.1K in new online sales",
      "shows": "Digital transformation, e-commerce product launch, customer data, email automation",
      "category": "Consumer Insights & Marketing",
      "tools": ["WordPress", "WooCommerce", "HubSpot", "MailPoet", "Canva", "JavaScript", "Excel"],
      "problem": "A tech hardware supplier sold everything over the phone, with no online store and customer records spread across calls.",
      "opportunity": "About 15,000 customers already knew the business, but there was no way to browse or reorder without a phone call.",
      "vision": "A store customers could shop on their own, backed by one customer database the team could market to.",
      "did": "Rebuilt the sales workflow on WordPress and WooCommerce with an Excel customer database. Digitized 100+ products with Canva and JavaScript and set up automated emails in MailPoet and HubSpot.",
      "result": "100+ products online, a database of about 15,000 customers, and $13.1K in online sales.",
      "role": "Marketing Systems Lead. Did this work on my own.",
      "image": "images/onyx/metro-cable-site.png",
      "link": "https://metrocableandwireless.com",
      "linkLabel": "Visit the website"
    },
    {
      "title": "Violet Stays: Pricing Two Airbnbs",
      "stat": "$40.7K booked, 5.0 from 69 reviews",
      "next": "A booking and pricing dashboard built from my own listing data: bookings, reviews, and each month's highs and lows, plus how my pricing changes moved them.",
      "shows": "Market intelligence, pricing strategy, demand analysis, guest experience",
      "category": "Business Strategy & Consulting",
      "tools": ["Revenue management", "Pricing", "Excel", "Market research"],
      "problem": "How do you keep two short-term rentals booked and priced right through slow seasons and big local events?",
      "opportunity": "Demand in Dallas and Frisco swings with seasons and local events, so a flat nightly price leaves money on the table in busy weeks and empty nights in slow ones.",
      "did": "Tracked booking trends, local events and seasonality, and used them to set pricing, promotions and how each listing was positioned.",
      "result": "$40.7K in booking value over 12 months, 80% occupancy, and a 5.0 rating across 69 guest reviews.",
      "role": "Founder. Ran both homes, The Vibe Vault in Dallas and Zen Oasis in Frisco, and made every pricing decision.",
      "image": "images/violet-stays.jpg",
      "gallery": ["images/violet-vibe-vault.jpg", "images/violet-zen-oasis.jpg"],
      "link": ""
    },
    {
      "title": "Star Care Solutions: Launching a Care Company",
      "stat": "9 referral contracts from 30 facilities",
      "shows": "Business development, service design, digital intake, stakeholder relationships",
      "category": "Business Strategy & Consulting",
      "tools": ["Business development", "Recruiting", "Operations", "Canva", "Web design"],
      "problem": "A new in-home care company needs referrals and caregivers before it can serve a single family.",
      "opportunity": "Healthcare facilities need somewhere reliable to send patients who need care at home, and families need an easy first step to ask for it.",
      "vision": "A care company that facilities trust for referrals, with a simple intake website so families can reach out on their own.",
      "did": "Reached out to 30 healthcare facilities, made 3 targeted flyers and an intake website, and ran caregiver recruiting, licensing, payroll and client intake.",
      "result": "9 referral contracts. 80 caregivers screened, 15 shortlisted and 5 hired.",
      "role": "Founder and Executive Director.",
      "image": "images/onyx/star-care.png",
      "link": "https://starcarellc.com",
      "linkLabel": "Visit the website"
    },
    {
      "title": "Hegi Center Student KPI Dashboard",
      "stat": "75 students tracked in one view",
      "shows": "Cleaning and joining data from two systems, KPI design, dashboards",
      "category": "Analytics & Product Innovation",
      "tools": ["Advanced Excel", "Canvas data", "12Twenty data", "Dashboards"],
      "problem": "The career center tracked student engagement in two systems that didn't agree, so it was hard to see who was falling behind.",
      "did": "Reconciled Canvas and 12Twenty data for 75 students and built an Excel KPI dashboard that segments engagement.",
      "result": "Staff can see engagement by segment and spot students at risk of dropping off. Student data stays private, so there is no public view.",
      "role": "Built it on my own as Graduate Assistant, Internship Programs & Data Analytics.",
      "image": "",
      "link": ""
    },
    // ---- Certifications and licenses, from the resume. Optional: add "image" (certificate screenshot) and "link" (verify page). ----
    { "category": "Certifications", "license": true, "title": "Life, Accident, Health & HMO Agent License", "issuer": "Texas Department of Insurance", "state": "Texas",
      "problem": "Texas General Lines Agent license for life, accident, health and HMO insurance. Useful for roles that require it, such as wealth management and insurance.", "tools": ["Licensed: Life", "Accident & Health", "HMO"],
      "image": "images/cert-license-tx-lah.jpg", "link": "", "linkLabel": "" },
    { "category": "Certifications", "title": "Google Analytics Certification", "issuer": "Google",
      "problem": "Setting up tracking, reading reports and measuring campaign results in Google Analytics.", "tools": ["Google Analytics", "Web analytics"],
      "image": "images/cert-google-analytics.jpg", "link": "[verify link]", "linkLabel": "Verify this certificate" },
    { "category": "Certifications", "title": "HubSpot Inbound Marketing", "issuer": "HubSpot Academy",
      "problem": "Inbound marketing: attracting, converting and keeping customers with content, email and a CRM.", "tools": ["HubSpot", "Inbound marketing", "CRM"],
      "image": "images/cert-hubspot-inbound.jpg", "link": "[verify link]", "linkLabel": "Verify this certificate" },
    { "category": "Certifications", "title": "Passport Market Research Certification", "issuer": "Euromonitor International",
      "problem": "Market and industry research with Euromonitor's Passport database.", "tools": ["Market research", "Euromonitor Passport"],
      "image": "images/cert-passport-market-research.jpg", "link": "[verify link]", "linkLabel": "Verify this certificate" },
    { "category": "Certifications", "title": "Microsoft Office Specialist", "issuer": "Microsoft",
      "problem": "Certified skills in Microsoft Office.", "tools": ["Excel", "Microsoft Office"],
      "image": "images/cert-microsoft-office-specialist.jpg", "link": "[verify link]", "linkLabel": "Verify this certificate" },
    { "category": "Certifications", "title": "HTML & Web Development",
      "problem": "Building web pages with HTML and CSS.", "tools": ["HTML", "CSS"],
      "image": "images/cert-html-web-development.jpg", "link": "[verify link]", "linkLabel": "Verify this certificate" },
    {
      "title": "This Portfolio, Repositioned for Product Roles",
      "stat": "One brief, every line checked",
      "shows": "Positioning, requirements, fact-checking, iteration",
      "color": "#e6e9f2",
      "category": "Creative",
      "tools": ["Positioning", "Copywriting", "JavaScript", "Python", "AI pair coding"],
      "problem": "This site and my resume were written for analyst roles. In December 2026 I narrowed my direction to product strategy, product management and innovation. How do you reposition everything without redesigning it or claiming anything that isn't true?",
      "did": "Wrote a detailed brief: the roles I want, the workflow I enjoy, what to emphasize for each project, and hard rules (one page, same design, no invented metrics or methods, no em dashes). Then reviewed every line against it. The hero, status and About now speak to product work. Studio Onyx moved into Experience. The Hegi Match, Pony Funds, AvalonBay, American Airlines, Metro, Violet Stays and Star Care cases gained the opportunity, the product vision and how each was validated, only where there was evidence. The resume was rebuilt around product skills and a Product Portfolio section, still on one page.",
      "result": "A site and resume that tell one product story: how I find a problem, shape a product around it and check it against evidence. Every claim was checked against what actually happened, and anything not yet proven stayed out.",
      "role": "Set the direction, wrote the brief, answered every fact question and approved what went live. Built with AI as my coding partner.",
      "next": "Keep the site current as new product work ships, and add my winter product management certificates once they're finished.",
      "image": "images/creative/repositioned.jpg",
      "link": "resume.pdf",
      "linkLabel": "See the resume"
    },
    {
      "title": "Paper Physics: The Idea Bin",
      "stat": "Real paper, filmed and measured. Now on version 2",
      "shows": "Attention to detail, research, testing, iteration and acting on feedback",
      "color": "#eef2ef",
      "category": "Creative",
      "tools": [
            "JavaScript",
            "Python",
            "3D rendering",
            "Physics simulation",
            "AI pair coding"
      ],
      "problem": "Can a crumpled idea on a screen feel like real paper? It should crumple, fly, drop, bounce and open back up the way a real sheet does.",
      "did": "Filmed real paper balls being crumpled, tossed and opened, and checked every version against them. Each sheet is a lined page with my handwriting, folded along random creases and rendered in 3D. The physics come from real paper-ball numbers: about 5 g, 7 cm across, a top falling speed near 5.5 m/s and a soft bounce. The trash can has solid walls, so a ball only goes in or out over the rim.",
      "result": "Idea balls you can toss, sink in the can, or click to unfold into a readable note. Labels shift so they never overlap, and balls settle instead of spinning forever. It took several rounds: the first versions looked like dented playdough.",
      "update": "Version 2 (December 2026). I reviewed version 1 like a user and didn't like what I saw. The opened note looked cloudy and gray, like paper pulled from a flooded basement. The writing was navy and the text was small. I redesigned it as flat off-white notebook paper with just a few light creases, graphite pencil writing and bigger text. Each note now turns over to a back side with the longer version and the fine print. I swapped fake doodles for space saved for my own sketches, and added a small handwritten close. I also cut the bin to a handful of current ideas and fixed a bug where a tap on a phone closed the note right after it opened. Labels now sit above the can and open the note when tapped.",
      "role": "Mine from idea to final call: the reference videos, every review round and the judgment on what looked real. Built with AI as my coding partner.",
      "next": "My own sketches on the notes, and keeping the bin current as ideas graduate into folders.",
      "image": "images/creative/paper-bin.jpg",
      "gallery": [{ "src": "images/creative/paper-note.jpg", "caption": "Version 2: clean paper, graphite pencil, bigger writing" }, { "src": "images/creative/paper-back.jpg", "caption": "Version 2: every note turns over to a back side" }, { "src": "images/creative/paper-note-before.jpg", "caption": "Version 1, before my review: cloudy paper and small navy writing" }, "images/creative/paper-unfold-frames.jpg", "images/creative/paper-crumpled.jpg", "images/creative/paper-opening.jpg"],
      "galleryStyle": "slides",
      "link": "#ideas",
      "linkLabel": "Toss one yourself",
      "link2": "files/Idea-Bin-v2-PRD-Jessica-Ogwuru.pdf",
      "link2Label": "Read the 1-page PRD",
      "embed": ""
    }
  ],

  // Studio Onyx, your creative studio. Shown as its own white section, in its own style.
  // size: "wide" (big landscape), "half" (two side by side) or "tall" (portrait, three across).
  studio: {
    name: "Studio Onyx",
    motto: "Your vision. My mission.",
    since: "Since 2022",
    email: "jogwuru@smu.edu",
    stats: [
      { value: "11", label: "clients" },
      { value: "7+", label: "industries" },
      { value: "21K", label: "TikTok followers, grown from zero" }
    ],
    volumes: [
      {
        vol: "Vol. 1", name: "Capture",
        line: "Campaigns, events and pitches I built from the ground up: community initiatives, corporate commissions and creative experiments.",
        items: [
          { size: "wide", title: "Black Joy", kind: "Event hosting", text: "A year-long initiative with a theme of Black Joy, developed by the Black Student Coalition board, which I co-founded and served as Vice President.", image: "images/onyx/black-joy.png" },
          { size: "tall", title: "Models Wanted ASAP", kind: "Event hosting", text: "A modeling audition to cast an upcoming fashion show that celebrated Black excellence with Black models, designers and crew.", image: "images/onyx/asap.jpg", video: "video/asap.mp4" },
          { size: "half", title: "Equity Residential Chicago Campaign", kind: "Pitch", text: "A campaign montage commissioned by Equity Residential, promoting its plans to expand into the Chicagoland area.", image: "images/onyx/equity-residential.jpg", video: "video/equity-residential.mp4" },
          { size: "half", title: "Talkz Wit Tobyz", kind: "Pitch", text: "A podcast call to action for a YouTube creator, showing the host, the show and how often new episodes drop.", image: "images/onyx/talkz.jpg", video: "video/talkz.mp4" },
          { size: "wide", title: "Autumn Fest", kind: "Event hosting", text: "A pre-Halloween festival with game trucks, tailgates and free refreshments. Entry cost a can of food, a school supply or a toy, which kicked off our drive to fill backpacks for kids in the area.", image: "images/onyx/autumn-fest.png" },
          { size: "tall", title: "FCG Member Social", kind: "Event hosting", text: "A networking night for FCG members with professionals from Accenture, EY, Boeing, Deloitte and more. Students practiced elevator pitches and made real connections. The free food helped.", image: "images/onyx/fcg.jpg", video: "video/fcg.mp4" }
        ]
      },
      {
        vol: "Vol. 2", name: "Create",
        line: "Websites, brand identities and mockups, where design, strategy and storytelling meet.",
        items: [
          { size: "wide", title: "Metro Cable & Wireless", kind: "Brand mockup + website", text: "Mockups for Hardware Boys, a tech hardware supplier, and the Metro Cable & Wireless website I recoded. 100+ products online and $13.1K in online sales.", image: "images/onyx/metro-cable-site.png", link: "https://metrocableandwireless.com/" },
          { size: "tall", title: "Star Care Solutions", kind: "Brand + website", text: "The caregiving company I founded to bring affordable in-home care to families across Dallas. I made the brand, flyers and website.", image: "images/onyx/star-care.png", link: "https://starcarellc.com/" },
          { size: "half", title: "T.N. Signature Realty", kind: "Brand + website", text: "A real estate hospitality company. I designed the logo, photographed and staged the property, and built the website.", image: "images/onyx/tn-logo.png", fit: "contain", bg: "#1d1f1c", link: "https://nosignaturerealty.wixsite.com/tobstar" },
          { size: "half", title: "The HQ by Tutu Adeniran", kind: "Website", text: "A blog and bio site for a speaker who helps organizations rebuild trust, inclusion and integrity at work.", image: "images/onyx/the-hq.png", fit: "contain", bg: "#ffffff", link: "https://testingto.my.canva.site/tutu" }
        ]
      },
      {
        vol: "Vol. 3", name: "Edit",
        line: "Print, promo and editorial design.",
        items: [
          { size: "tall", title: "Mandy's Beauty", kind: "Promo flyer", text: "A flyer for a limited-time special. Clean and bold, elevated without losing the warmth of a local beauty brand.", image: "images/onyx/mandys-beauty.png" },
          { size: "tall", title: "Nomso Cuts", kind: "Service menu", text: "The service menu for my barber business: clear layout, fair prices and every service in one place.", image: "images/onyx/nomso-cuts.png" },
          { size: "tall", title: "Lynn University", kind: "Editorial layout", text: "A commissioned sports article layout for Lynn University athletics. I handled the visual direction and editorial structure.", image: "images/onyx/lynn.jpg", fit: "contain", bg: "#ffffff" }
        ]
      }
    ],
    story: { title: "21K followers, no ads", text: "An anime and humor TikTok I grew from zero by testing formats and watching what people shared. 21K followers and 1.6M likes." }
  },

  // In the works: a curated set of ideas (seven for now; keep it small). Visitors toss them around and click to open.
  // When one is finished, move it into "work" (e.g. Creative or Analytics & Product) and it gets a folder. Nothing moves on its own.
  // "label" is the short name written on the ball.
  // "ball" and "unfold" are made by career/paper-sim/build.py: clean notebook paper with the title in pencil,
  // crumpled into the ball and opened again. Rebuild if you change a title. Everything else is live text laid on the lines.
  // Writing on the note: "hook" (first thought), "notes" (3 short lines), "first" (smallest prototype), "stage".
  //   stage is one of: "idea", "sketch", "prototype", "done". It gets circled on the note.
  //   Back of the note (visitors tap "turn over"): "more" (the longer version), "aside" (a margin note), "fine" (fine print).
  //   In any line, ~~word~~ is crossed out and __word__ is underlined in pencil.
  // "doodle": a photo of your own sketch (e.g. "images/doodles/mybrain.png"). Until you add one, no doodle shows.
  ideas: [
    {
      title: "My Brain",
      label: "My Brain",
      category: "Personal AI, human and AI interaction",
      hook: "What if an AI could organize my thoughts the way __I__ do?",
      notes: [
        "one chat where ChatGPT, Claude and Gemini work as a team",
        "each task goes to the model that fits it best",
        "it remembers my projects, so I never repeat myself"
      ],
      first: "a dashboard where you can watch tasks pass between agents",
      stage: "prototype",
      status: "Exploring, prototype in progress",
      more: "My ideas live in ChatGPT, Claude, Gemini and my notes app, and none of them talk to each other. I want one playful, personal place that sends each task to the right tool and keeps every project's context, so I can go from idea to research to doing without starting over.",
      aside: "an extension of my brain, ~~not~~ never another productivity app",
      fine: "An experiment in progress, not a finished product.",
      tools: ["AI models", "Agents", "Task routing"],
      ball: "images/balls/crumple-mybrain.webp",
      unfold: { path: "images/unfold/mybrain/f", fit: 0.9222, line: 2 }
    },
    {
      title: "The Sims, but better",
      label: "Sims, but better",
      category: "Game design, player experience",
      hook: "I love The Sims. I also notice ~~everything~~ a lot.",
      notes: [
        "before and after redesigns of moments that bug me",
        "new mechanics and quality of life fixes",
        "clickable mockups and short animations of each one"
      ],
      first: "one annoying interaction, redesigned and animated",
      stage: "idea",
      status: "Concept exploration",
      more: "I want to design the features I wish existed without becoming a full-time mod developer. Each one starts with a real frustration from playing, then a better interface and a short demo of how it would feel. Some could grow into real mods someday.",
      aside: "no mod skills required (yet)",
      fine: "An independent fan concept. Not affiliated with or endorsed by Electronic Arts or Maxis.",
      tools: ["Game design", "UX", "Mockups"],
      ball: "images/balls/crumple-sims.webp",
      unfold: { path: "images/unfold/sims/f", fit: 0.9083, line: 2 }
    },
    {
      title: "Under the Hood",
      label: "Under the Hood",
      category: "Game design, interactive learning",
      hook: "What if figuring out what's wrong with a car felt like a __game__?",
      notes: [
        "a warning light comes on and you hear a weird noise",
        "you follow the clues instead of getting the answer",
        "a garage to poke around in, with harder levels"
      ],
      first: "a dashboard with a few warning lights and one mystery",
      stage: "idea",
      status: "Early concept",
      more: "Players learn how a car works by investigating: clickable warning lights, engine sounds, decision trees and a garage full of parts. Each symptom comes with what it might mean, and the game gives feedback on your reasoning. Browser first, then maybe Roblox.",
      aside: "the check engine light, but make it fun",
      fine: "An educational game idea. Not a substitute for a real mechanic.",
      tools: ["Game design", "Simulation", "Decision trees"],
      ball: "images/balls/crumple-underhood.webp",
      unfold: { path: "images/unfold/underhood/f", fit: 0.8301, line: 2 }
    },
    {
      title: "Operation: Play",
      label: "Operation: Play",
      category: "Game design, educational simulation",
      hook: "What if learning anatomy felt like playing a __game__?",
      notes: [
        "a body you can explore, one system at a time",
        "pick the right tool, then go step by step",
        "feedback on every choice, explained as you play"
      ],
      first: "a small anatomy explorer or one simple procedure",
      stage: "idea",
      status: "Early concept",
      more: "I want complex subjects to feel approachable and rewarding to explore: puzzle solving, simulation and short explanations built into the play, with cases that get trickier. I'll test single mechanics on their own before picking an engine. Roblox is an option, not the plan.",
      aside: "steady hands not required",
      fine: "A proposed educational game. Not medical training or clinical guidance.",
      tools: ["Game design", "Simulation", "Learning design"],
      ball: "images/balls/crumple-operation.webp",
      unfold: { path: "images/unfold/operation/f", fit: 0.9699, line: 2 }
    },
    {
      title: "Reimagining WorkInTexas",
      label: "WorkInTexas",
      category: "UX research, product strategy, prototyping",
      hook: "Texas's job site should make finding work ~~harder~~ easier. Discovery is done.",
      notes: [
        "audit the public site and log every pain point",
        "compare it with other state and private job sites",
        "redesign search, register and apply"
      ],
      first: "a clickable search, register and apply flow",
      stage: "sketch",
      status: "Discovery done, prototype next",
      more: "My own audit and redesign concept of WorkInTexas.com. I document what slows job seekers down, back every claim with evidence or label it an assumption, and then prototype search, register and apply in React with made-up data. No invented numbers: where a baseline is missing, it says so.",
      aside: "Every finding gets a label: verified, assumption or hypothesis.",
      fine: "An independent concept. Unofficial and not affiliated with or endorsed by the Texas Workforce Commission. Uses made-up data only.",
      tools: ["UX research", "Product strategy", "React", "TypeScript"],
      link: "https://github.com/onyxkyior/workintexas-reimagined",
      linkLabel: "Follow the work on GitHub",
      ball: "images/balls/crumple-workintexas.webp",
      unfold: { path: "images/unfold/workintexas/f", fit: 0.9699, line: 3 }
    },
    {
      title: "Summer '26",
      label: "Summer '26",
      category: "Interactive series, storytelling, learning",
      hook: "What if a comedy show taught you English and you ~~studied~~ barely noticed?",
      notes: [
        "five friends stuck in summer English, which they passed",
        "they sneak into the media room to make a movie",
        "you pick the words, and your choices move the story"
      ],
      first: "a playable slice of episode 1",
      stage: "prototype",
      status: "Prototype in progress",
      more: "An animated comedy-drama made in The Sims 4. Mr. English runs the program and the whole empty campus, and the students think he lives in the walls. Each ten-minute episode has about two learning moments, all optional, never a vocab quiz.",
      aside: "Mr. English can see you. Only you.",
      fine: "An original series in development. A fan project, not affiliated with Electronic Arts or Maxis.",
      tools: ["Storytelling", "Interactive design", "The Sims 4"],
      ball: "images/balls/crumple-summer26.webp",
      unfold: { path: "images/unfold/summer26/f", fit: 0.7971, line: 2 }
    },
    {
      title: "The Last Drop",
      label: "The Last Drop",
      category: "Product and packaging design, UX",
      hook: "Why is it so hard to use the last of something I already paid for?",
      notes: [
        "it started with my Hempz lotion: the pump quit, lotion still inside",
        "show the problem, then redesign the package",
        "weigh waste, accessibility and cost"
      ],
      first: "a 3D before and after of the bottle",
      stage: "idea",
      status: "Concept exploration",
      more: "I don't need to manufacture anything. I want to show how I'd approach it as a product strategist: what's frustrating, what could change, and why it works for customers and the brand. Maybe a new bottle shape, a different pump, or a way to reach what's left.",
      aside: "part one of a series on everyday annoyances",
      fine: "An independent redesign concept. Not physically tested, and not affiliated with Hempz.",
      tools: ["Product design", "3D mockups", "UX"],
      ball: "images/balls/crumple-lastdrop.webp",
      unfold: { path: "images/unfold/lastdrop/f", fit: 1.0681, line: 2 }
    }
  ],

  // Old ideas, off the public page. Kept here (and their images stay in images/) in case one comes back.
  ideasArchive: [
    {
      title: "Airbnb Pricing Dashboard",
      label: "Airbnb dashboard",
      note: "A dashboard built from my own Violet Stays data: bookings, reviews, and each month's highs and lows. I'm changing my pricing now, so it will show what the change actually did.",
      status: "Starting now",
      tools: ["Tableau", "Excel", "Pricing analysis"],
      ball: "images/balls/crumple-airbnb.webp",
      unfold: { path: "images/unfold/airbnb/f", fit: 0.9083 }
    },
    {
      title: "Qualtrics Results Tool",
      label: "Qualtrics tool",
      note: "Drop in any Qualtrics survey export and get the results back: response counts, key splits and charts, ready to share. No analyst needed.",
      status: "Planned",
      tools: ["Qualtrics", "Python", "Survey analysis"],
      ball: "images/balls/crumple-qualtrics.webp",
      unfold: { path: "images/unfold/qualtrics/f", fit: 0.8301 }
    },
    {
      title: "Student Engagement Tracker",
      label: "Engagement tracker",
      note: "Drop in a Canvas gradebook and see which students are engaged and who is falling behind. It grows out of the KPI dashboard I built at the Hegi Career Center.",
      status: "Planned",
      tools: ["Canvas data", "Excel", "Dashboards"],
      ball: "images/balls/crumple-engagement.webp",
      unfold: { path: "images/unfold/engagement/f", fit: 0.9699 }
    },
    {
      title: "My Brain",
      label: "My Brain",
      note: "My second brain, as a web app. I drop in an idea from anywhere, even a TikTok, and it connects the idea to my other notes and builds on it with me.",
      status: "Building now",
      tools: ["JavaScript", "Vercel", "Gemini API", "GitHub"],
      ball: "images/balls/crumple-mybrain.webp",
      unfold: { path: "images/unfold/mybrain/f", fit: 0.9222 }
    },
    {
      title: "New Certifications",
      label: "New certs",
      note: "In progress this winter: Google Project Management (a first step toward the PMP) and HubSpot Reporting, plus Qualtrics XM Fundamentals training. I skip certificates that repeat what my master's already teaches.",
      status: "In progress",
      tools: ["Project management", "HubSpot", "Qualtrics"],
      ball: "images/balls/crumple-certs.webp",
      unfold: { path: "images/unfold/certs/f", fit: 1.0681 }
    }
  ],

  // Notes beside the bin as it fills up: "at" = how many ideas are in the bin. Remove a line to turn it off.
  binNotes: [
    { at: 4, text: "Bin's full. Time to take out the trash, or finish one and file it." },
    { at: 5, text: "Wow, good thing there's no deadline, huh?" }
  ],

  // Every ball in the bin is a real idea above. Leave this empty so there are no blank balls.
  scraps: [],

  // Handwritten note beside the About heading.
  aboutNote: "The person behind the folders, and where I've put in the hours.",

  about: "I'm a creative who's always generating ideas and teaching myself something new. I notice when something is slow, confusing or leaving money on the table, and I want to fix it. So I talk to the people stuck with the problem, sketch what better looks like, build a working version and test it against real data. Hegi Match started that way, and so did most of what's in these folders.",

  skills: {
    "Product": ["Product discovery", "Requirements gathering", "Prototyping", "MVP development", "Product validation", "Market intelligence", "Pricing tests"],
    "Analytics": ["SQL", "Python", "R", "Tableau", "Power BI", "Alteryx", "Advanced Excel", "Access", "Qualtrics", "Google Analytics"],
    "AI & automation": ["RAG with semantic search and labeled sources (Pony Funds)", "Multi-agent systems (My Brain routes work across Gemini, Claude and OpenAI)", "AI agents and automation workflows", "AI apps on the Gemini API (the Ask about Jessica chat)", "AI matching (Hegi Match)", "semantic search with embeddings", "training and running models on my own GPU", "AI-checked data pipelines (Alteryx)"],
    "Build": ["Microsoft Azure", "GitHub Actions (CI/CD)", "Vercel", "FastAPI", "Streamlit", "MySQL", "JavaScript", "HTML/CSS", "Salesforce", "HubSpot"],
    "Design": ["Figma", "Canva", "UX/UI", "Web design", "PowerPoint", "Visio", "WordPress", "Shopify"]
  },

  experience: [
    { role: "Graduate Assistant, Internship Programs & Data Analytics", org: "SMU Hegi Family Career Development Center", dates: "2026 to now",
      points: ["Coordinate the IMPACT, ACCESS and Engage Dallas internships, from applications to placement prep, for 31 roles at 25 sites.",
        "Built Hegi Match, an AI app that matches resumes to jobs any user can add several ways, aligning internship recruitment.",
        "Build Qualtrics surveys and turn 12Twenty and Canvas data into student engagement reports for program leadership."] },
    { role: "Founder & Freelance Creative Strategist", org: "Studio Onyx", dates: "2022 to now",
      points: ["Run client projects end to end: discovery, research, prototypes, feedback rounds, launch, upkeep and handover to the client's team, for 11 clients.",
        "Built brands, websites and campaigns across 7+ industries, and grew a TikTok to 21K followers and 1.6M likes by testing formats."] },
    { role: "Logistics Account Executive", org: "Total Quality Logistics", dates: "2026",
      points: ["Ranked daily at the top of my cohort on calls, bookings and margin; go-to broker for high-margin loads ($1,000 standard)."] },
    { role: "Founder & Revenue Manager", org: "Violet Stays", dates: "2025 to 2026",
      points: ["$40.7K in booking value across 2 Airbnb properties in 12 months, with 80% occupancy and a 5-star rating.",
        "Set dynamic pricing, promotions and listing positioning for each unit from booking trends, local events and seasonality."] },
    { role: "Founder & Executive Director", org: "Star Care Solutions", dates: "2025 to 2026",
      points: ["Built the home care operating model: caregiver recruitment (80 screened, 5 hired), licensing, payroll and client intake.",
        "Secured 9 referral contracts through outreach to 30 healthcare facilities, backed by 3 targeted flyers and an intake website."] },
    { role: "Marketing Systems Lead", org: "Metro Cable & Wireless", dates: "2024 to 2025",
      points: ["Led the move from phone sales to a WordPress/WooCommerce store and built the Excel database for ~15,000 customers.",
        "Digitized 100+ products with Canva and JavaScript, driving $13.1K in online sales, and automated email with MailPoet and HubSpot."] }
  ],

  education: [
    { degree: "MS Business Analytics", school: "SMU Cox School of Business", note: "Business Analytics Scholar", dates: "May 2027", degreeLink: "https://smu.edu/cox/msba", schoolLink: "https://www.smu.edu/cox" },
    { degree: "BS Marketing, Summa Cum Laude", school: "University of Illinois Chicago", note: "Concentrations: Digital Marketing & Promotions; Innovation and Design Thinking\nHonors: Highest Distinction in Marketing, University Honors, Dean's List (7 semesters), 3.96 GPA", dates: "Dec 2023", degreeLink: "https://catalog.uic.edu/ucat/colleges-depts/business-administration/marketing/bs/", schoolLink: "https://business.uic.edu/" }
  ]
};
