import type { Locale } from "./i18n";

export type MsgKey =
  | "footer.blurb"
  | "footer.explore"
  | "footer.services"
  | "footer.stay"
  | "footer.ideas"
  | "footer.email"
  | "footer.connect"
  | "footer.rights"
  | "footer.privacy"
  | "footer.accessibility"
  | "footer.online"
  | "footer.library"
  | "footer.careers"
  | "footer.catalog"
  | "footer.procurement"
  | "footer.campus"
  | "footer.faq"
  | "footer.excellence"
  | "footer.training"
  | "footer.leadership"
  | "mega.navigate"
  | "mega.academy"
  | "mega.founded"
  | "mega.established"
  | "mega.mandate"
  | "mega.quickLinks"
  | "mega.catalog"
  | "mega.campusLocator"
  | "mega.careers"
  | "mega.leadershipTraining"
  | "mega.viewCatalog"
  | "mega.research"
  | "mega.allResearch"
  | "mega.howWeTeach"
  | "mega.nextIntake"
  | "mega.applications"
  | "mega.apply"
  | "mega.questions"
  | "mega.browse"
  | "mega.latestStory"
  | "mega.readArticle"
  | "mega.mediaResources"
  | "mega.getInTouch"
  | "mega.findUs"
  | "mega.mainCampus"
  | "mega.officeHours"
  | "mega.viewMap"
  | "mega.contactDetails"
  | "mega.quickActions"
  | "mega.readyTouch"
  | "mega.openForm"
  | "mega.story"
  | "mega.history"
  | "mega.visionMission"
  | "mega.values"
  | "mega.pillars"
  | "mega.governance"
  | "mega.leadership"
  | "mega.hierarchy"
  | "mega.campusFacilities"
  | "mega.ldt"
  | "mega.wild"
  | "mega.psle"
  | "mega.panAfrican"
  | "mega.governanceResearch"
  | "mega.climate"
  | "mega.trade"
  | "mega.women"
  | "mega.digital"
  | "mega.classroom"
  | "mega.elearning"
  | "mega.immersive"
  | "mega.forum"
  | "mega.coaching"
  | "mega.allNews"
  | "mega.academyNews"
  | "mega.campusUpdates"
  | "mega.insights"
  | "mega.press"
  | "mega.upcoming"
  | "mega.photos"
  | "mega.videos"
  | "mega.tiktok"
  | "mega.facebook"
  | "mega.youtube"
  | "mega.pressKit"
  | "mega.reports"
  | "mega.publications"
  | "mega.general"
  | "mega.partnerships"
  | "mega.admissions"
  | "mega.mediaPress"
  | "mega.visit"
  | "mega.procurement"
  | "mega.vacancyApply"
  | "mega.hoursWeek"
  | "mega.hoursSat"
  | "mega.contactGeneral"
  | "mega.contactAdmissions"
  | "mega.contactMedia"
  | "mega.contactProcurement"
  | "search"
  | "searchPlaceholder"
  | "searchNoResults"
  | "new"
  | "contact.eyebrow"
  | "contact.title"
  | "contact.lead"
  | "contact.send"
  | "contact.continue"
  | "contact.conversation"
  | "contact.formLead"
  | "contact.thanks"
  | "contact.received"
  | "contact.type"
  | "contact.general"
  | "contact.generalHint"
  | "contact.programs"
  | "contact.programsHint"
  | "contact.partnership"
  | "contact.partnershipHint"
  | "contact.visit"
  | "contact.visitHint"
  | "media.eyebrow"
  | "media.title"
  | "media.accent"
  | "media.lead"
  | "media.tabs"
  | "media.follow"
  | "media.followTitle"
  | "media.publications"
  | "media.viewInMedia"
  | "faq.eyebrow"
  | "faq.title"
  | "faq.lead"
  | "library.eyebrow"
  | "library.title"
  | "library.lead"
  | "vacancy.eyebrow"
  | "vacancy.title"
  | "vacancy.lead"
  | "procurement.eyebrow"
  | "procurement.title"
  | "procurement.lead"
  | "catalog.eyebrow"
  | "catalog.title"
  | "catalog.lead"
  | "online.eyebrow"
  | "online.title"
  | "online.lead"
  | "online.open"
  | "notFound.eyebrow"
  | "notFound.title"
  | "notFound.accent"
  | "notFound.copy"
  | "notFound.home"
  | "common.readMore"
  | "common.viewAll"
  | "common.learnMore"
  | "common.apply"
  | "common.close"
  | "shell.skipToContent"
  | "shell.federalBanner"
  | "shell.closeMenu"
  | "shell.admissionsFaqs"
  | "shell.programsFaqs"
  | "shell.campusFaqs"
  | "shell.sitePlan"
  | "shell.buildingDirectory"
  | "shell.downloadMap"
  | "shell.searchResults"
  | "shell.addressLine"
  | "about.heroLead"
  | "about.ceoMessage"
  | "about.ourStoryCta"
  | "programs.exploreTraining"
  | "programs.panResearchCta"
  | "programs.heroCaption"
  | "contact.fullName"
  | "contact.fullNamePh"
  | "contact.organization"
  | "contact.organizationPh"
  | "contact.email"
  | "contact.emailPh"
  | "contact.phone"
  | "contact.phonePh"
  | "contact.programInterest"
  | "contact.subject"
  | "contact.message"
  | "contact.messagePh"
  | "contact.messageHint"
  | "contact.consent"
  | "contact.sendInquiry"
  | "contact.inquirySent"
  | "contact.optGeneral"
  | "contact.optLdt"
  | "contact.optWild"
  | "contact.optPsle"
  | "contact.optResearch"
  | "contact.optVisit"
  | "contact.optPartnership"
  | "contact.campusLabel"
  | "contact.coordinatesLabel"
  | "contact.getDirections"
  | "contact.openMaps";

const en: Record<MsgKey, string> = {
  "footer.blurb": "African Leadership Excellence Academy — advancing excellence in public leadership through rigorous training, research, and policy practice for Africa's renaissance.",
  "footer.explore": "EXPLORE",
  "footer.services": "SERVICES & PORTALS",
  "footer.stay": "STAY INFORMED",
  "footer.ideas": "Ideas for a stronger Africa.",
  "footer.email": "Your email address",
  "footer.connect": "CONNECT WITH AFLEX",
  "footer.rights": "© 2026 AFLEX Academy · All Rights Reserved",
  "footer.privacy": "Privacy Policy",
  "footer.accessibility": "Accessibility Statement",
  "footer.online": "Online Learning (LMS)",
  "footer.library": "Library & Repository",
  "footer.careers": "Careers & Vacancies",
  "footer.catalog": "Training Catalog",
  "footer.procurement": "Procurement",
  "footer.campus": "Campus Locator",
  "footer.faq": "FAQ & Help Center",
  "footer.excellence": "Excellence",
  "footer.training": "Training",
  "footer.leadership": "Leadership",
  "mega.navigate": "NAVIGATE THE ACADEMY",
  "mega.academy": "THE ACADEMY",
  "mega.founded": "FOUNDED · 2021",
  "mega.established": "Established by the Council of Ministers",
  "mega.mandate": "View official mandate",
  "mega.quickLinks": "QUICK LINKS",
  "mega.catalog": "Training Catalog",
  "mega.campusLocator": "Campus Locator",
  "mega.careers": "Careers & Vacancies",
  "mega.leadershipTraining": "LEADERSHIP TRAINING",
  "mega.viewCatalog": "View full Training Catalog",
  "mega.research": "RESEARCH AREAS",
  "mega.allResearch": "All research themes",
  "mega.howWeTeach": "HOW WE TEACH",
  "mega.nextIntake": "NEXT INTAKE",
  "mega.applications": "Applications open for 2026 cohorts",
  "mega.apply": "Apply / Enroll",
  "mega.questions": "Questions? Contact admissions →",
  "mega.browse": "BROWSE",
  "mega.latestStory": "LATEST STORY",
  "mega.readArticle": "Read full article",
  "mega.mediaResources": "MEDIA & RESOURCES",
  "mega.getInTouch": "GET IN TOUCH",
  "mega.findUs": "FIND US",
  "mega.mainCampus": "MAIN CAMPUS",
  "mega.officeHours": "OFFICE HOURS",
  "mega.viewMap": "View campus map",
  "mega.contactDetails": "CONTACT DETAILS",
  "mega.quickActions": "QUICK ACTIONS",
  "mega.readyTouch": "Ready to get in touch?",
  "mega.openForm": "Open inquiry form",
  "mega.story": "Our Story",
  "mega.history": "Story & CEO History",
  "mega.visionMission": "Vision & Mission",
  "mega.values": "Our Values",
  "mega.pillars": "The Three Pillars",
  "mega.governance": "Governance & Board",
  "mega.leadership": "Leadership Team",
  "mega.hierarchy": "Full Hierarchy",
  "mega.campusFacilities": "Campus & Facilities",
  "mega.ldt": "Leadership Development Training",
  "mega.wild": "Project WILD",
  "mega.psle": "PSLE",
  "mega.panAfrican": "Pan-Africanism & Continental Integration",
  "mega.governanceResearch": "Public Sector Governance",
  "mega.climate": "Climate & Sustainable Development",
  "mega.trade": "Trade, Investment & Economic Policy",
  "mega.women": "Women in Public Leadership",
  "mega.digital": "Digital Transformation of Government",
  "mega.classroom": "Classroom & Residential",
  "mega.elearning": "eLearning & Digital",
  "mega.immersive": "Immersive Simulations",
  "mega.forum": "Pan-African Policy Forum",
  "mega.coaching": "Executive Coaching",
  "mega.allNews": "All News & Events",
  "mega.academyNews": "Academy News",
  "mega.campusUpdates": "Campus Updates",
  "mega.insights": "Research Insights",
  "mega.press": "Press Releases",
  "mega.upcoming": "Upcoming Events",
  "mega.photos": "Photo Gallery",
  "mega.videos": "Video Library",
  "mega.tiktok": "TikTok Feed",
  "mega.facebook": "Facebook Feed",
  "mega.youtube": "YouTube Channel",
  "mega.pressKit": "Press Kit & Logos",
  "mega.reports": "Annual Reports",
  "mega.publications": "Research Publications",
  "mega.general": "General Inquiries",
  "mega.partnerships": "Partnerships & MoUs",
  "mega.admissions": "Admissions & Enrolment",
  "mega.mediaPress": "Media & Press",
  "mega.visit": "Campus Visit Requests",
  "mega.procurement": "Procurement & Tenders",
  "mega.vacancyApply": "Submit a Vacancy Application",
  "mega.hoursWeek": "Mon – Fri: 08:30 – 17:30",
  "mega.hoursSat": "Sat: 09:00 – 13:00 (admin only)",
  "mega.contactGeneral": "General",
  "mega.contactAdmissions": "Admissions",
  "mega.contactMedia": "Media",
  "mega.contactProcurement": "Procurement",
  search: "Search",
  searchPlaceholder: "Search AFLEX…",
  searchNoResults: "No matching pages or articles.",
  new: "new",
  "contact.eyebrow": "CONTACT AFLEX",
  "contact.title": "Reach the academy.",
  "contact.lead": "Admissions, partnerships, press, and campus protocol — one place to start the conversation.",
  "contact.send": "SEND AN INQUIRY",
  "contact.continue": "Let's continue",
  "contact.conversation": "the conversation.",
  "contact.formLead": "Share your details below. Admissions and partnerships typically respond within two business days.",
  "contact.thanks": "Thank you for reaching out.",
  "contact.received": "Your inquiry has been received by the AFLEX Academy admissions & partnerships team. We will respond within 2 business days.",
  "contact.type": "Inquiry type",
  "contact.general": "General",
  "contact.generalHint": "Academy questions",
  "contact.programs": "Programs",
  "contact.programsHint": "Enrollment & intake",
  "contact.partnership": "Partnership",
  "contact.partnershipHint": "Institutions",
  "contact.visit": "Campus visit",
  "contact.visitHint": "Protocol & tours",
  "media.eyebrow": "MEDIA HUB",
  "media.title": "See the academy",
  "media.accent": "in motion.",
  "media.lead": "Photos, campus videos, and social channels from Sululta — updated as the academy publishes.",
  "media.tabs": "Media channels",
  "media.follow": "FOLLOW AFLEX",
  "media.followTitle": "Connect across platforms.",
  "media.publications": "PUBLICATIONS & MEDIA",
  "media.viewInMedia": "View in Media",
  "faq.eyebrow": "FAQ & HELP",
  "faq.title": "Answers from the academy.",
  "faq.lead": "Common questions about programs, campus life, admissions, and services.",
  "library.eyebrow": "LIBRARY & REPOSITORY",
  "library.title": "Knowledge for leaders.",
  "library.lead": "Brochures, reports, and research publications from AFLEX Academy.",
  "vacancy.eyebrow": "CAREERS & VACANCIES",
  "vacancy.title": "Join the academy.",
  "vacancy.lead": "Open roles and opportunities to serve Africa's leadership mission.",
  "procurement.eyebrow": "PROCUREMENT",
  "procurement.title": "Tenders & notices.",
  "procurement.lead": "Current procurement opportunities and supplier information.",
  "catalog.eyebrow": "TRAINING CATALOG",
  "catalog.title": "Programs at a glance.",
  "catalog.lead": "Browse AFLEX leadership training offerings and modalities.",
  "online.eyebrow": "ONLINE LEARNING",
  "online.title": "Learn beyond campus.",
  "online.lead": "Access AFLEX-linked learning portals. You will leave this site to sign in on each LMS.",
  "online.open": "Open portal",
  "notFound.eyebrow": "AFLEX / 404",
  "notFound.title": "This page",
  "notFound.accent": "is elsewhere.",
  "notFound.copy": "The address you followed does not point to a published academy page.",
  "notFound.home": "Return to AFLEX",
  "common.readMore": "Read more",
  "common.viewAll": "View all",
  "common.learnMore": "Learn more",
  "common.apply": "Apply",
  "common.close": "Close",
  "shell.skipToContent": "Skip to main content",
  "shell.federalBanner": "An official website of the Federal Democratic Republic of Ethiopia",
  "shell.closeMenu": "Close menu",
  "shell.admissionsFaqs": "Admissions FAQs",
  "shell.programsFaqs": "Programs FAQs",
  "shell.campusFaqs": "Campus FAQs",
  "shell.sitePlan": "Site plan",
  "shell.buildingDirectory": "Building directory",
  "shell.downloadMap": "Download map",
  "shell.searchResults": "{n} results · fuzzy & related matches included",
  "shell.addressLine": "Sululta, Oromia · Federal Democratic Republic of Ethiopia",
  "about.heroLead":
    "A premier institution for public leadership, policy research, and Africa's renaissance.",
  "about.ceoMessage": "Message from the CEO",
  "about.ourStoryCta": "Our story",
  "programs.exploreTraining": "Explore training",
  "programs.panResearchCta": "Pan-African research",
  "programs.heroCaption": "Leadership Development · WILD · PSLE — Sululta campus",
  "contact.fullName": "Full name",
  "contact.fullNamePh": "Your full name",
  "contact.organization": "Organization / Institution",
  "contact.organizationPh": "Ministry, company, or NGO",
  "contact.email": "Email address",
  "contact.emailPh": "you@example.com",
  "contact.phone": "Phone / WhatsApp",
  "contact.phonePh": "+251 …",
  "contact.programInterest": "Program / Area of interest",
  "contact.subject": "Subject",
  "contact.message": "Message",
  "contact.messagePh":
    "Tell us about your institution, preferred cohort dates, or the partnership you have in mind.",
  "contact.messageHint": "Include preferred dates, delegation size, or program goals if relevant.",
  "contact.consent": "I agree that AFLEX may contact me regarding this inquiry.",
  "contact.sendInquiry": "Send inquiry",
  "contact.inquirySent": "Inquiry sent",
  "contact.optGeneral": "General institutional inquiry",
  "contact.optLdt": "01 — Leadership Development Training (Short-term)",
  "contact.optWild": "02 — Project WILD (Women in Leadership)",
  "contact.optPsle": "03 — Public Service Leadership Excellence (PSLE)",
  "contact.optResearch": "Research & Policy Advisory",
  "contact.optVisit": "Campus Visit / Facility Rental",
  "contact.optPartnership": "Institutional Partnership",
  "contact.campusLabel": "CAMPUS",
  "contact.coordinatesLabel": "COORDINATES",
  "contact.getDirections": "Get directions",
  "contact.openMaps": "Open in Maps",
};

const am: Partial<Record<MsgKey, string>> = {
  "footer.blurb": "የአፍሪካ የአመራር ልህቀት አካዳሚ — በጥብቅ ስልጠና፣ ምርምር እና የፖሊሲ ልምምድ የህዝብ አመራር ልቀትን ያሳድጋል።",
  "footer.explore": "ያስሱ",
  "footer.services": "አገልግሎቶች እና ፖርታሎች",
  "footer.stay": "መረጃ ይከተሉ",
  "footer.ideas": "ለጠንካራ አፍሪካ ሀሳቦች።",
  "footer.email": "የኢሜይል አድራሻዎ",
  "footer.connect": "ከ AFLEX ጋር ይገናኙ",
  "footer.rights": "© 2026 AFLEX አካዳሚ · መብቱ በህግ የተጠበቀ ነው",
  "footer.privacy": "የግላዊነት ፖሊሲ",
  "footer.accessibility": "የተደራሽነት መግለጫ",
  "footer.online": "የመስመር ላይ ትምህርት (LMS)",
  "footer.library": "ቤተ መጻሕፍት እና ማከማቻ",
  "footer.careers": "ሥራ እና ቦታዎች",
  "footer.catalog": "የስልጠና ካታሎግ",
  "footer.procurement": "ግዥ",
  "footer.campus": "የካምፓስ ካርታ",
  "footer.faq": "ተደጋጋሚ ጥያቄዎች",
  "footer.excellence": "ልቀት",
  "footer.training": "ስልጠና",
  "footer.leadership": "አመራር",
  "mega.navigate": "አካዳሚውን ያስሱ",
  "mega.academy": "አካዳሚው",
  "mega.founded": "ተመሠረተ · 2021",
  "mega.established": "በሚኒስትሮች ምክር ቤት የተቋቋመ",
  "mega.mandate": "ኦፊሴላዊ ተልእኮ ይመልከቱ",
  "mega.quickLinks": "ፈጣን አገናኞች",
  "mega.catalog": "የስልጠና ካታሎግ",
  "mega.campusLocator": "የካምፓስ ካርታ",
  "mega.careers": "ሥራ እና ቦታዎች",
  "mega.leadershipTraining": "የአመራር ስልጠና",
  "mega.viewCatalog": "ሙሉ የስልጠና ካታሎግ ይመልከቱ",
  "mega.research": "የምርምር ዘርፎች",
  "mega.allResearch": "ሁሉም የምርምር ጭብጦች",
  "mega.howWeTeach": "እንዴት እናስተምራለን",
  "mega.nextIntake": "ቀጣይ ምዝገባ",
  "mega.applications": "ለ2026 ቡድኖች ማመልከቻ ክፍት ነው",
  "mega.apply": "ያመልክቱ / ይመዝገቡ",
  "mega.questions": "ጥያቄ አለዎት? ወደ አዲስ ተማሪዎች ይደውሉ →",
  "mega.browse": "ያስሱ",
  "mega.latestStory": "የቅርብ ጊዜ ታሪክ",
  "mega.readArticle": "ሙሉ ጽሑፍ ያንብቡ",
  "mega.mediaResources": "ሚዲያ እና ሀብቶች",
  "mega.getInTouch": "ያግኙን",
  "mega.findUs": "ያግኙን",
  "mega.mainCampus": "ዋና ካምፓስ",
  "mega.officeHours": "የቢሮ ሰዓታት",
  "mega.viewMap": "የካምፓስ ካርታ ይመልከቱ",
  "mega.contactDetails": "የመገኛ ዝርዝር",
  "mega.quickActions": "ፈጣን እርምጃዎች",
  "mega.readyTouch": "ለመገናኘት ዝግጁ ነዎት?",
  "mega.openForm": "የጥያቄ ቅጽ ይክፈቱ",
  "mega.story": "ታሪካችን",
  "mega.history": "ታሪክ እና የዋና ሥራ አስኪያጅ ታሪክ",
  "mega.visionMission": "ራዕይ እና ተልእኮ",
  "mega.values": "እሴቶቻችን",
  "mega.pillars": "ሶስቱ መሰረቶች",
  "mega.governance": "አስተዳደር እና ቦርድ",
  "mega.leadership": "የአመራር ቡድን",
  "mega.hierarchy": "ሙሉ መዋቅር",
  "mega.campusFacilities": "ካምፓስ እና መገልገያዎች",
  "mega.ldt": "የአመራር ልማት ስልጠና",
  "mega.wild": "ፕሮጀክት WILD",
  "mega.psle": "PSLE",
  "mega.panAfrican": "ፓን-አፍሪካኒዝም እና አህጉራዊ ውህደት",
  "mega.governanceResearch": "የህዝብ ዘርፍ አስተዳደር",
  "mega.climate": "አየር ንብረት እና ዘላቂ ልማት",
  "mega.trade": "ንግድ፣ ኢንቨስትመንት እና ኢኮኖሚ ፖሊሲ",
  "mega.women": "ሴቶች በህዝብ አመራር",
  "mega.digital": "የመንግስት ዲጂታል ለውጥ",
  "mega.classroom": "ክፍል እና መኖሪያ",
  "mega.elearning": "ኢ-ትምህርት እና ዲጂታል",
  "mega.immersive": "ሙሉ ተሳትፎ ማስመሰያዎች",
  "mega.forum": "የፓን-አፍሪካ ፖሊሲ መድረክ",
  "mega.coaching": "የአስፈጻሚ አሰልጣኝነት",
  "mega.allNews": "ሁሉም ዜና እና ዝግጅቶች",
  "mega.academyNews": "የአካዳሚ ዜና",
  "mega.campusUpdates": "የካምፓስ ዝመናዎች",
  "mega.insights": "የምርምር ግንዛቤዎች",
  "mega.press": "የፕሬስ መግለጫዎች",
  "mega.upcoming": "መጪ ዝግጅቶች",
  "mega.photos": "የፎቶ ማእከል",
  "mega.videos": "የቪዲዮ ቤተ-መጻሕፍት",
  "mega.tiktok": "TikTok",
  "mega.facebook": "Facebook",
  "mega.youtube": "YouTube",
  "mega.pressKit": "የፕሬስ ኪት እና አርማዎች",
  "mega.reports": "አመታዊ ሪፖርቶች",
  "mega.publications": "የምርምር ህትመቶች",
  "mega.general": "አጠቃላይ ጥያቄዎች",
  "mega.partnerships": "ሽርክና እና ስምምነቶች",
  "mega.admissions": "ምዝገባ",
  "mega.mediaPress": "ሚዲያ እና ፕሬስ",
  "mega.visit": "የካምፓስ ጉብኝት ጥያቄዎች",
  "mega.procurement": "ግዥ እና ጨረታ",
  "mega.vacancyApply": "ለቦታ ማመልከቻ ያስገቡ",
  "mega.hoursWeek": "ሰኞ – አርብ፡ 08:30 – 17:30",
  "mega.hoursSat": "ቅዳሜ፡ 09:00 – 13:00 (አስተዳደር ብቻ)",
  "mega.contactGeneral": "አጠቃላይ",
  "mega.contactAdmissions": "ምዝገባ",
  "mega.contactMedia": "ሚዲያ",
  "mega.contactProcurement": "ግዥ",
  search: "ፈልግ",
  searchPlaceholder: "AFLEX ይፈልጉ…",
  searchNoResults: "ተመሳሳይ ገጾች ወይም ጽሑፎች አልተገኙም።",
  new: "አዲስ",
  "contact.eyebrow": "AFLEX ያግኙ",
  "contact.title": "አካዳሚውን ያግኙ።",
  "contact.lead": "ምዝገባ፣ ሽርክና፣ ፕሬስ እና የካምፓስ ፕሮቶኮል — ውይይቱን ለመጀመር አንድ ቦታ።",
  "contact.send": "ጥያቄ ይላኩ",
  "contact.continue": "እንቀጥል",
  "contact.conversation": "ውይይቱን።",
  "contact.formLead": "ዝርዝርዎን ከታች ያጋሩ። ምዝገባ እና ሽርክና በሁለት የስራ ቀናት ውስጥ ይመልሳሉ።",
  "contact.thanks": "ስላገናኙን እናመሰግናለን።",
  "contact.received": "ጥያቄዎ በAFLEX አካዳሚ ተቀብሏል። በ2 የስራ ቀናት ውስጥ እንመልሳለን።",
  "contact.type": "የጥያቄ አይነት",
  "contact.general": "አጠቃላይ",
  "contact.generalHint": "የአካዳሚ ጥያቄዎች",
  "contact.programs": "ፕሮግራሞች",
  "contact.programsHint": "ምዝገባ እና ቅበላ",
  "contact.partnership": "ሽርክና",
  "contact.partnershipHint": "ተቋማት",
  "contact.visit": "የካምፓስ ጉብኝት",
  "contact.visitHint": "ፕሮቶኮል እና ጉብኝቶች",
  "media.eyebrow": "ሚዲያ ማእከል",
  "media.title": "አካዳሚውን ይመልከቱ",
  "media.accent": "በእንቅስቃሴ ላይ።",
  "media.lead": "ፎቶዎች፣ የካምፓስ ቪዲዮዎች እና ማህበራዊ ሚዲያ ከሱሉልታ።",
  "media.tabs": "የሚዲያ ቻናሎች",
  "media.follow": "AFLEX ይከተሉ",
  "media.followTitle": "በመድረኮች ላይ ይገናኙ።",
  "media.publications": "ህትመቶች እና ሚዲያ",
  "media.viewInMedia": "በሚዲያ ውስጥ ይመልከቱ",
  "faq.eyebrow": "ተደጋጋሚ ጥያቄዎች",
  "faq.title": "ከአካዳሚው መልሶች።",
  "faq.lead": "ስለ ፕሮግራሞች፣ ካምፓስ፣ ምዝገባ እና አገልግሎቶች የተለመዱ ጥያቄዎች።",
  "library.eyebrow": "ቤተ መጻሕፍት",
  "library.title": "ለመሪዎች እውቀት።",
  "library.lead": "ከAFLEX አካዳሚ ብሮሹሮች፣ ሪፖርቶች እና የምርምር ህትመቶች።",
  "vacancy.eyebrow": "ሥራ እና ቦታዎች",
  "vacancy.title": "አካዳሚውን ይቀላቀሉ።",
  "vacancy.lead": "ለአፍሪካ የአመራር ተልእኮ የሚያገለግሉ ክፍት ቦታዎች።",
  "procurement.eyebrow": "ግዥ",
  "procurement.title": "ጨረታዎች እና ማስታወቂያዎች።",
  "procurement.lead": "የአሁን የግዥ እድሎች እና የአቅራቢ መረጃ።",
  "catalog.eyebrow": "የስልጠና ካታሎግ",
  "catalog.title": "ፕሮግራሞች በአጭሩ።",
  "catalog.lead": "የAFLEX የአመራር ስልጠና አቅርቦቶችን ያስሱ።",
  "online.eyebrow": "የመስመር ላይ ትምህርት",
  "online.title": "ከካምፓስ ባሻገር ይማሩ።",
  "online.lead": "ከAFLEX ጋር የተገናኙ የትምህርት ፖርታሎችን ይክፈቱ። ለመግባት ይህን ጣቢያ ይተዋሉ።",
  "online.open": "ፖርታል ይክፈቱ",
  "notFound.eyebrow": "AFLEX / 404",
  "notFound.title": "ይህ ገጽ",
  "notFound.accent": "ሌላ ቦታ ነው።",
  "notFound.copy": "የተከተሉት አድራሻ የታተመ የአካዳሚ ገጽ አይጠቁምም።",
  "notFound.home": "ወደ AFLEX ይመለሱ",
  "common.readMore": "ተጨማሪ ያንብቡ",
  "common.viewAll": "ሁሉንም ይመልከቱ",
  "common.learnMore": "ተጨማሪ ይወቁ",
  "common.apply": "ያመልክቱ",
  "common.close": "ዝጋ",
  "shell.skipToContent": "ወደ ዋናው ይዘት ዝለል",
  "shell.federalBanner": "የኢትዮጵያ ፌዴራላዊ ዲሞክራሲያዊ ሪፐብሊክ ኦፊሴላዊ ድረ-ገጽ",
  "shell.closeMenu": "ሜኑ ዝጋ",
  "shell.admissionsFaqs": "የምዝገባ ተደጋጋሚ ጥያቄዎች",
  "shell.programsFaqs": "የፕሮግራሞች ተደጋጋሚ ጥያቄዎች",
  "shell.campusFaqs": "የካምፓስ ተደጋጋሚ ጥያቄዎች",
  "shell.sitePlan": "የጣቢያ እቅድ",
  "shell.buildingDirectory": "የሕንጻ ዝርዝር",
  "shell.downloadMap": "ካርታ አውርድ",
  "shell.searchResults": "{n} ውጤቶች · ተዛማጅ እና አዎንታዊ ግምቶች ተካትተዋል",
  "shell.addressLine": "ሱሉልታ፣ ኦሮሚያ · የኢትዮጵያ ፌዴራላዊ ዲሞክራሲያዊ ሪፐብሊክ",
  "about.heroLead":
    "ለህዝባዊ አመራር፣ የፖሊሲ ምርምር እና የአፍሪካ ዳግም ተዋረድ ተመራጭ ተቋም።",
  "about.ceoMessage": "ከዋና ሥራ አስኪያጅ መልዕክት",
  "about.ourStoryCta": "ታሪካችን",
  "programs.exploreTraining": "ስልጠና ያስሱ",
  "programs.panResearchCta": "ፓን-አፍሪካዊ ምርምር",
  "programs.heroCaption": "የአመራር ልማት · WILD · PSLE — የሱሉልታ ካምፓስ",
  "contact.fullName": "ሙሉ ስም",
  "contact.fullNamePh": "ሙሉ ስምዎ",
  "contact.organization": "ድርጅት / ተቋም",
  "contact.organizationPh": "ሚኒስትሪ፣ ኩባንያ ወይም NGO",
  "contact.email": "የኢሜይል አድራሻ",
  "contact.emailPh": "you@example.com",
  "contact.phone": "ስልክ / WhatsApp",
  "contact.phonePh": "+251 …",
  "contact.programInterest": "ፕሮግራም / የፍላጎት ቦታ",
  "contact.subject": "ርዕስ",
  "contact.message": "መልዕክት",
  "contact.messagePh": "ስለ ተቋምዎ፣ የተመረጡ የቡድን ቀናት ወይም የሽርክና ዓላማ ይንገሩን።",
  "contact.messageHint": "ከሚገባ ከሆነ የተመረጡ ቀናት፣ የቡድን መጠን ወይም የፕሮግራም ግቦች ያካትቱ።",
  "contact.consent": "ስለዚህ ጥያቄ AFLEX እንዲገናኘኝ እስማማለሁ።",
  "contact.sendInquiry": "ጥያቄ ላክ",
  "contact.inquirySent": "ጥያቄ ተልኳል",
  "contact.optGeneral": "አጠቃላይ የተቋም ጥያቄ",
  "contact.optLdt": "01 — የአመራር ልማት ስልጠና (ጊዜ ለፍቶ)",
  "contact.optWild": "02 — ፕሮጀክት WILD (ሴቶች በአመራር)",
  "contact.optPsle": "03 — የህዝብ አገልግሎት አመራር ልዕልና (PSLE)",
  "contact.optResearch": "ምርምር እና የፖሊሲ ምክር",
  "contact.optVisit": "የካምፓስ ጉብኝት / መገልገያ ኪራይ",
  "contact.optPartnership": "የተቋም ሽርክና",
  "contact.campusLabel": "ካምፓስ",
  "contact.coordinatesLabel": "አካባቢያዊ መጋጠሚያዎች",
  "contact.getDirections": "መንገድ አግኝ",
  "contact.openMaps": "በካርታ ላይ ክፈት",
};

/** Non-English locale overlays. Missing keys fall back to English. */
const overlays: Record<Exclude<Locale, "en">, Partial<Record<MsgKey, string>>> = {
  am,
  om: {
    "footer.blurb": "Akkaadaamii Olaanummaa Hoggansaa Afrikaa — hoggansa uummataa leenjii, qorannoo fi imaammataa cimsaa guddiftuu.",
    "footer.explore": "QORADHUU",
    "footer.services": "TAJAJILAALE & PORTAALOTA",
    "footer.stay": "ODEEFFANNOO HORDOFI",
    "footer.ideas": "Yaadota Afrikaa jabaaf.",
    "footer.email": "Teessoo imeeliikee",
    "footer.connect": "AFLEX WALIIN QUNNAMI",
    "footer.rights": "© 2026 AFLEX Akkaadaamii · Mirri seeraan eegama",
    "footer.privacy": "Imaammata Dhuunfaa",
    "footer.accessibility": "Ibsa Argamuu",
    "footer.online": "Barnoota Sarara (LMS)",
    "footer.library": "Mana Kitaabaa",
    "footer.careers": "Hojiiwwan",
    "footer.catalog": "Kataloogii Leenjii",
    "footer.procurement": "Bittaa",
    "footer.campus": "Kaampaasii",
    "footer.faq": "Gaaffilee Yeroo Hedduu",
    "footer.excellence": "Olaanummaa",
    "footer.training": "Leenjii",
    "footer.leadership": "Hoggansa",
    "mega.navigate": "AKKAADAAMII QORADHUU",
    "mega.academy": "AKKAADAAMII",
    "mega.mandate": "Ajaja offishiaalii ilaali",
    "mega.apply": "Iyyadhaa / Galmaa'aa",
    "mega.openForm": "Unka gaaffii bani",
    search: "Barbaadi",
    searchPlaceholder: "AFLEX barbaadi…",
    "contact.eyebrow": "AFLEX QUNNAMI",
    "contact.title": "Akkaadaamii qunnami.",
    "contact.send": "GAAFFII ERGI",
    "media.eyebrow": "GAMOO MIIDIYA",
    "media.title": "Akkaadaamii ilaali",
    "media.accent": "sochii keessatti.",
    "faq.title": "Deebiiwwan akkaadaamii.",
    "library.title": "Beekumsa hoggantootaaf.",
    "vacancy.title": "Akkaadaamii makami.",
    "procurement.title": "Dorgommii fi beeksisa.",
    "catalog.title": "Sagantaalee gabaabinaan.",
    "online.title": "Kaampaasii ala baradhu.",
    "online.open": "Portaala bani",
    "notFound.home": "Gara AFLEX deebi'i",
    "common.readMore": "Dabalataan dubbisi",
    "common.close": "Cufi",
  },
  so: {
    "footer.blurb": "Akademiga Hagaagga Hogaaminta Afrika — horumarinta hogaaminta dadweynaha iyada oo loo marayo tababar, cilmi-baaris iyo siyaasad.",
    "footer.explore": "SAHAMIN",
    "footer.services": "ADEEGYADA & PORTALS",
    "footer.stay": "LA SOCO",
    "footer.ideas": "Fikrado Afrika xooggan.",
    "footer.connect": "KU XIRMID AFLEX",
    "footer.online": "Waxbarashada Online (LMS)",
    "footer.library": "Maktabadda",
    "footer.careers": "Shaqooyin",
    "footer.catalog": "Buug-yaraha Tababarka",
    "footer.procurement": "Iibsiga",
    "footer.campus": "Khariidadda Xarunta",
    "footer.faq": "Su'aalaha Badanka",
    "mega.navigate": "SAHAMI AKADEEMIYADDA",
    "mega.apply": "Codso / Isdiiwaangeli",
    "mega.openForm": "Fur foomka weydiinta",
    search: "Raadi",
    "contact.eyebrow": "NALA SOO XIRIIR",
    "contact.title": "La xiriir akademiga.",
    "contact.send": "DIR WEYDIIN",
    "media.eyebrow": "XARUNTA MEDIA",
    "media.title": "Arag akademiga",
    "media.accent": "oo dhaqaaqaya.",
    "faq.title": "Jawaabaha akademiga.",
    "library.title": "Aqoonta hoggaamiyeyaasha.",
    "vacancy.title": "Ku biir akademiga.",
    "procurement.title": "Qandaraasyo & ogeysiisyo.",
    "catalog.title": "Barnaamijyada si kooban.",
    "online.title": "Ka baro meel ka baxsan xarunta.",
    "online.open": "Fur portal",
    "notFound.home": "Ku noqo AFLEX",
    "common.readMore": "Akhri wax badan",
    "common.close": "Xir",
  },
  ti: {
    "footer.blurb": "ኣካዳሚ ልዑላውነት መራሕነት ኣፍሪቃ — ብጥብቕ ስልጠና፣ ምርምርን ፖሊስን ልዕሊነት ህዝባዊ ኣመራር የማዕብል።",
    "footer.explore": "ድለዩ",
    "footer.services": "ኣገልግሎታትን ፖርታላትን",
    "footer.stay": "ሓበሬታ ስዓቡ",
    "footer.ideas": "ንሓያል ኣፍሪቃ ሓሳባት።",
    "footer.connect": "ምስ AFLEX ተራኸቡ",
    "footer.online": "ኦንላይን ትምህርቲ (LMS)",
    "footer.library": "ቤተ መጻሕፍቲ",
    "footer.careers": "ስራሕን ቦታታትን",
    "footer.catalog": "ካታሎግ ስልጠና",
    "footer.procurement": "ዕዳጋ",
    "footer.campus": "ካርታ ካምፓስ",
    "footer.faq": "ተደጋጋሚ ሕቶታት",
    "mega.navigate": "ኣካዳሚ ድለዩ",
    "mega.apply": "ኣመልክት / ተመዝገብ",
    "mega.openForm": "ናይ ሕቶ ቅጥዒ ክፈት",
    search: "ድለ",
    "contact.eyebrow": "AFLEX ርኸቡ",
    "contact.title": "ኣካዳሚ ርኸቡ።",
    "contact.send": "ሕቶ ስደድ",
    "media.eyebrow": "ማእከል ሚድያ",
    "media.title": "ኣካዳሚ ርአ",
    "media.accent": "ኣብ ምንቅስቓስ።",
    "faq.title": "መልስታት ካብ ኣካዳሚ።",
    "library.title": "ፍልጠት ንመራሕቲ።",
    "vacancy.title": "ኣካዳሚ ተጸንበሩ።",
    "procurement.title": "ጨረታታትን መግለጺታትን።",
    "catalog.title": "መደባት ብሓጺር።",
    "online.title": "ካብ ካምፓስ ወጻኢ ተምሃሩ።",
    "online.open": "ፖርታል ክፈት",
    "notFound.home": "ናብ AFLEX ተመለሱ",
    "common.readMore": "ተወሳኺ ኣንብብ",
    "common.close": "ዕጸው",
  },
  sw: {
    "footer.blurb": "Chuo cha Ubora wa Uongozi wa Afrika — kukuza ubora wa uongozi wa umma kupitia mafunzo, utafiti na sera.",
    "footer.explore": "CHUNGUZA",
    "footer.services": "HUDUMA & PORTALS",
    "footer.stay": "FUATILIA HABARI",
    "footer.ideas": "Mawazo kwa Afrika yenye nguvu.",
    "footer.connect": "UNGANA NA AFLEX",
    "footer.online": "Mafunzo Mtandaoni (LMS)",
    "footer.library": "Maktaba",
    "footer.careers": "Nafasi za Kazi",
    "footer.catalog": "Katalogi ya Mafunzo",
    "footer.procurement": "Ununuzi",
    "footer.campus": "Ramani ya Kampasi",
    "footer.faq": "Maswali Yanayoulizwa Mara kwa Mara",
    "mega.navigate": "CHUNGUZA CHUO",
    "mega.apply": "Omba / Jiandikishe",
    "mega.openForm": "Fungua fomu ya maombi",
    search: "Tafuta",
    "contact.eyebrow": "WASILIANA NA AFLEX",
    "contact.title": "Fikia chuo.",
    "contact.send": "TUMA MAOMBI",
    "media.eyebrow": "KITUO CHA MEDIA",
    "media.title": "Angalia chuo",
    "media.accent": "katika mwendo.",
    "faq.title": "Majibu kutoka chuoni.",
    "library.title": "Maarifa kwa viongozi.",
    "vacancy.title": "Jiunge na chuo.",
    "procurement.title": "Zabuni na taarifa.",
    "catalog.title": "Programu kwa muhtasari.",
    "online.title": "Jifunze nje ya kampasi.",
    "online.open": "Fungua portal",
    "notFound.home": "Rudi AFLEX",
    "common.readMore": "Soma zaidi",
    "common.close": "Funga",
  },
  ha: {
    "footer.blurb": "Kwalejin Fifikon Shugabanci na Afirka — haɓaka shugabancin jama'a ta hanyar horo, bincike da manufofi.",
    "footer.explore": "BINCICA",
    "footer.services": "AYYUKA & PORTALS",
    "footer.stay": "BIYO LABARAI",
    "footer.ideas": "Ra'ayoyi don Afirka mai ƙarfi.",
    "footer.connect": "HAƊA DA AFLEX",
    "footer.online": "Koyon Kan Layi (LMS)",
    "footer.library": "Ɗakin Karatu",
    "footer.careers": "Ayyuka",
    "footer.catalog": "Kundin Horarwa",
    "footer.procurement": "Sayayya",
    "footer.campus": "Taswirar Harabar",
    "footer.faq": "Tambayoyi Akai-akai",
    "mega.navigate": "BINCICA CIBIYA",
    "mega.apply": "Nemi / Yi Rajista",
    "mega.openForm": "Buɗe fom ɗin tambaya",
    search: "Nema",
    "contact.eyebrow": "TUNTUBE AFLEX",
    "contact.title": "Isa cibiyar.",
    "contact.send": "AIKA TAMBAYA",
    "media.eyebrow": "CIBIYAR MEDIA",
    "media.title": "Duba cibiyar",
    "media.accent": "a motsi.",
    "faq.title": "Amsoshi daga cibiyar.",
    "library.title": "Ilimi ga shugabanni.",
    "vacancy.title": "Shiga cibiyar.",
    "procurement.title": "Tayin & sanarwa.",
    "catalog.title": "Shirye-shirye a taƙaice.",
    "online.title": "Koyi bayan harabar.",
    "online.open": "Buɗe portal",
    "notFound.home": "Koma AFLEX",
    "common.readMore": "Kara karantawa",
    "common.close": "Rufe",
  },
  yo: {
    "footer.blurb": "Ilé-ẹ̀kọ́ Gíga ti Ìdarí Ẹ̀kọ́ Afirika — ṣiṣe ilọsiwaju olori gbogbo eniyan nipasẹ ikẹkọ, iwadi ati imulo.",
    "footer.explore": "ṢÀWÁRÍ",
    "footer.services": "AWỌN IṢẸ & PORTALS",
    "footer.stay": "TẸLE ALAYE",
    "footer.ideas": "Awọn imọran fun Afirika alagbara.",
    "footer.connect": "SOPỌ MỌ AFLEX",
    "footer.online": "Ẹkọ lori Ayelujara (LMS)",
    "footer.library": "Ile-ikawe",
    "footer.careers": "Awọn Iṣẹ",
    "footer.catalog": "Iwe Eto Ikẹkọ",
    "footer.procurement": "Rira",
    "footer.campus": "Maapu Ile-ẹkọ",
    "footer.faq": "Awọn Ibeere Loorekoore",
    "mega.navigate": "ṢÀWÁRÍ ILE-ẸKỌ",
    "mega.apply": "Beere / Forukọsilẹ",
    "mega.openForm": "Ṣii fọọmu ibeere",
    search: "Wa",
    "contact.eyebrow": "KAN SI AFLEX",
    "contact.title": "De ile-ẹkọ.",
    "contact.send": "FIRANṢẸ IBEERE",
    "media.eyebrow": "IBI MEDIA",
    "media.title": "Wo ile-ẹkọ",
    "media.accent": "ni išipopada.",
    "faq.title": "Awọn idahun lati ile-ẹkọ.",
    "library.title": "Imọ fun awọn olori.",
    "vacancy.title": "Darapọ mọ ile-ẹkọ.",
    "procurement.title": "Awọn idije & awọn iwifunni.",
    "catalog.title": "Awọn eto ni ṣoki.",
    "online.title": "Kọ ẹkọ kọja ogba.",
    "online.open": "Ṣii portal",
    "notFound.home": "Pada si AFLEX",
    "common.readMore": "Ka siwaju",
    "common.close": "Pade",
  },
};

export function t(locale: Locale, key: MsgKey): string {
  if (locale === "en") return en[key];
  return overlays[locale][key] ?? en[key];
}
