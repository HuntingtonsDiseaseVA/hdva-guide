
// ── VETERANS TAB ──────────────────────────────────────────────────────────
function showVetSection(id, btn) {
  document.querySelectorAll('.vet-nav-section').forEach(function(s) { s.style.display = 'none'; });
  document.querySelectorAll('.vet-nav-pill').forEach(function(b) { b.classList.remove('is-on', 'active-ssdi', 'active-vet-pill', 'active-med-pill'); b.removeAttribute('style'); b.setAttribute('aria-pressed', 'false'); });
  document.getElementById('vet-section-' + id).style.display = 'block';
  if (btn) { btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true'); }
  if (id === 'directory') {
    var cf = document.getElementById('vet-catFilter');
    if (cf && cf.options.length <= 1) { populateVetFilters(); }
    renderVeterans();
  }
}

// ── SSDI TAB ──────────────────────────────────────────────────────────────
function showSSDISection(id, btn) {
  document.querySelectorAll('.ssdi-section').forEach(function(s) { s.style.display = 'none'; });
  document.querySelectorAll('.ssdi-pill').forEach(function(b) { b.classList.remove('is-on', 'active-ssdi', 'active-vet-pill', 'active-med-pill'); b.removeAttribute('style'); b.setAttribute('aria-pressed', 'false'); });
  document.getElementById('ssdi-section-' + id).style.display = 'block';
  if (btn) { btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true'); }
}

// ── MEDICARE TAB ──────────────────────────────────────────────────────────
function showMedSection(id, btn) {
  document.querySelectorAll('.med-section').forEach(function(s) { s.style.display = 'none'; });
  document.querySelectorAll('.med-pill').forEach(function(b) { b.classList.remove('is-on', 'active-ssdi', 'active-vet-pill', 'active-med-pill'); b.removeAttribute('style'); b.setAttribute('aria-pressed', 'false'); });
  document.getElementById('med-section-' + id).style.display = 'block';
  if (btn) { btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true'); }
}

const HDVA_FACEBOOK = "https://www.facebook.com/groups/1277295854467760/";

const PROXY_BASE = 'https://hdva-proxy.huntingtonsdiseaseva.workers.dev';

const CLOUDINARY_CLOUD = 'dmt9o7o91';
const CLOUDINARY_PRESET = 'facesofhd_unsigned';
const CLOUDINARY_TAG = 'facesofhd';


const CATEGORY_COLORS = {
  "Center of Excellence": { bg: "#1a3a5c", light: "#e8f0fa" },
  "Veterans": { bg: "#5c3a1a", light: "#f5ede6" },
  "Clinical Trials": { bg: "#1a5c3a", light: "#e6f5ed" },
  "Caregiver Support": { bg: "#5c1a3a", light: "#f5e6ed" },
  "Caregiver Support": { bg: "#3a1a5c", light: "#ede6f5" },
  "Food & Nutrition": { bg: "#5c5c1a", light: "#f5f5e6" },
  "Symptom Management": { bg: "#1a5c5c", light: "#e6f5f5" },
  "National": { bg: "#444", light: "#f0f0f0" },
  "Clinical Trials": { bg: "#1a5c3a", light: "#e6f5ed" },
  "Support Groups & Organizations": { bg: "#7a3a00", light: "#f5ede0" },
  "Financial & Legal": { bg: "#2a5c8a", light: "#e6f0f8" },
  "Huntingtons Disease Clinic": { bg: "#1e3a6e", light: "#e6eaf5" },
  "Cargiver Support": { bg: "#5c1a3a", light: "#f5e6ed" },
  "Adaptive Clothing & Medical Equipment": { bg: "#4a6741", light: "#eaf2e9" },
  "Mental Health Support": { bg: "#5c1a5c", light: "#f5eaf5" },
  "Financial & Legal": { bg: "#2a5c2a", light: "#e6f5e6" },
  "In Home Assistance & Care": { bg: "#3a5c5c", light: "#e6f5f5" },
  "Genetic Counseling & Family Planning": { bg: "#5c3a1a", light: "#f5ede6" },
  "Home Adaptation Grants": { bg: "#5c4a1a", light: "#f5f0e6" },
  "Home Accessibility, Safety & Assistive Technology": { bg: "#5c4a1a", light: "#f5f0e6" },
  "Home Accessibility, Safety & Assistive Technology": { bg: "#5c4a1a", light: "#f5f0e6" },
  "Home Accessibility, Safety & Assistive Technology": { bg: "#3a4a5c", light: "#e8edf5" },
  "Vehicle Modification": { bg: "#2a3a4a", light: "#e6ecf2" },
  "Adult Day Programs": { bg: "#2a6b5c", light: "#e6f5f0" },
  "Transportation": { bg: "#1a4a6e", light: "#e6eff8" },
  "Home Accessibility, Safety & Assistive Technology": { bg: "#2a4a3a", light: "#e6f0eb" },
  "HD News & Research": { bg: "#1a3a5c", light: "#e6edf5" },
  "default": { bg: "#4c1d95", light: "#ede9fe" },
};


const EMBEDDED_RESOURCES = [
  // ── HD CLINICS & CENTERS OF EXCELLENCE ──────────────────────────────────
  { Resource: "HDSA Center of Excellence — VCU", Category: "Support Groups & Organizations", Location: "Richmond", Tags: "Symptom Management, Mental Health Support, Trials, Caregiver Support", Description: "Designated HDSA Center of Excellence since 2015. Interdisciplinary HD clinic on the first and third Wednesdays of each month: the whole team on the first, Dr. Bissonnette and genetic counseling on the third. Neurology, genetic counseling, psychiatry, psychological therapy, a dietitian, and referrals to rehabilitation (PM&R).", "Link to Resource": "https://parkinsons.vcu.edu/", Notes: "New patients: Ginger Norris, genetic counselor and research coordinator (804) 627-1398, or Cassandra Hammond, nurse navigator (804) 229-2669 (referrals, including PM&R) | Financial assist: VCC (804) 628-0600" },
  { Resource: "HDSA COE — University of Virginia", Category: "Support Groups & Organizations", Location: "Charlottesville", Tags: "Symptom Management, Trials, Genetic Counseling & Family Planning", Description: "Second HDSA-designated Center of Excellence in Virginia. Comprehensive specialist HD care.", "Link to Resource": "https://hdsa.org/hdsaceouva/", Notes: "" },
  { Resource: "Carilion Clinic HD Program — Roanoke", Category: "Support Groups & Organizations", Location: "Roanoke", Tags: "Symptom Management, Mental Health Support", Description: "Dedicated HD program serving western Virginia. Director Dr. Bonnie Hennig-Trestman has 20+ years HD experience. Also offers teletherapy to HD families across Virginia.", "Link to Resource": "https://www.carilionclinic.org/huntingtons-disease", Notes: "" },
  { Resource: "Georgetown HD Center (DC area)", Category: "Support Groups & Organizations", Location: "Washington DC area", Tags: "Symptom Management, Mental Health Support, Trials", Description: "HDSA Center of Excellence at MedStar Georgetown — ~2.5 hrs from Richmond. Full multidisciplinary HD team including neuropsychologists, genetic counselors, therapists, and a full-time social worker.", "Link to Resource": "https://neurology.georgetown.edu/hdcerc/", Notes: "Regional option for Northern VA families" },
  { Resource: "Duke Health HD Program (NC)", Category: "Support Groups & Organizations", Location: "Durham NC", Tags: "Symptom Management, Trials", Description: "HDSA Center of Excellence at Duke — NC's only designated HD COE. Accepts referrals from southern Virginia. Full multidisciplinary team.", "Link to Resource": "https://www.dukehealth.org/treatments/neurological-disorders/huntingtons-disease", Notes: "Regional option for Southside or Hampton Roads VA families" },

  // ── HDSA & COMMUNITY SUPPORT ─────────────────────────────────────────────
  { Resource: "HDSA — Huntington's Disease Society of America", Category: "Support Groups & Organizations", Location: "National", Tags: "Mental Health Support, Caregiver Support, Financial & Legal, Trials", Description: "Premier US HD education, advocacy, and research nonprofit. Support groups, social workers, Centers of Excellence locator, disability resources.", "Link to Resource": "https://hdsa.org/", Notes: "" },
  { Resource: "HDSA — Community & Social Support", Category: "Support Groups & Organizations", Location: "National", Tags: "Mental Health Support, Caregiver Support", Description: "Direct link to HDSA's support group finder, social worker directory, and guidebooks.", "Link to Resource": "https://hdsa.org/find-help/community-social-support/", Notes: "" },
  { Resource: "HD Reach", Category: "Support Groups & Organizations", Location: "National", Tags: "Genetic Counseling & Family Planning, Caregiver Support", Description: "US nonprofit offering education, genetic testing support, service referrals, and care management to HD families. Serves Virginia.", "Link to Resource": "https://www.hdreach.org/", Notes: "" },
  { Resource: "CHDI Foundation", Category: "Support Groups & Organizations", Location: "National", Tags: "Clinical Trials", Description: "Major HD research funding organization; publishes HD science updates.", "Link to Resource": "https://chdifoundation.org/", Notes: "" },
  { Resource: "Hereditary Disease Foundation", Category: "Support Groups & Organizations", Location: "National", Tags: "Clinical Trials", Description: "Research foundation focused on finding a cure for HD — funding and scientific updates.", "Link to Resource": "https://www.hdfoundation.org/", Notes: "" },

  // ── MENTAL HEALTH SUPPORT ─────────────────────────────────────────────────
  { Resource: "HDSA Helpline", Category: "Mental Health Support", Location: "National", Tags: "Caregiver Support, Support Groups & Organizations", Description: "Free helpline staffed by trained HD social workers. Mon–Fri 9am–5pm EST. For crisis, call/text 988.", "Link to Resource": "https://hdsa.org/hdsa-helpline/", Notes: "Call/text 988 for 24/7 crisis support" },
  { Resource: "HDSA Online Support Groups", Category: "Mental Health Support", Location: "National", Tags: "Support Groups & Organizations, Caregiver Support", Description: "Free virtual HD support groups — early stage, pre-symptomatic, gene-negative, and young adults (18–25). Limited spots; register early.", "Link to Resource": "https://hdsa.org/find-help/community-social-support/", Notes: "Video capability required" },
  { Resource: "HDSA Social Workers Network", Category: "Mental Health Support", Location: "National", Tags: "Caregiver Support, Financial & Legal", Description: "HDSA-funded social workers offer information, education, disability assistance, support groups, and community referrals to HD families.", "Link to Resource": "https://hdsa.org/find-help/community-social-support/social-workers/", Notes: "" },
  { Resource: "HDSA Suicide Prevention Guide", Category: "Mental Health Support", Location: "National", Tags: "Caregiver Support", Description: "HD increases suicide risk up to 10x the national average. Covers risk factors, warning signs, and what to do. Essential reading for families and caregivers.", "Link to Resource": "https://hdsa.org/find-help/clinical-care-services/suicide-prevention/", Notes: "If in crisis: call/text 988" },

  // ── CAREGIVER SUPPORT ────────────────────────────────────────────────────
  { Resource: "Family Caregiver Alliance", Category: "Caregiver Support", Location: "National", Tags: "Mental Health Support, Financial & Legal, In Home Assistance & Care", Description: "State-by-state caregiver services locator; HD-specific caregiver guide with practical tips.", "Link to Resource": "https://www.caregiver.org/resource/huntingtons-disease-caregivers-youre-not-alone-article/", Notes: "" },
  { Resource: "UVA CARD Lab", Category: "Caregiver Support", Location: "Charlottesville", Tags: "Mental Health Support", Description: "UVA Caregiving, Aging, Resilience & Dementia Lab — research and resources focused on caregiving for neurodegenerative conditions.", "Link to Resource": "https://www.uvacardlab.com/", Notes: "" },
  { Resource: "Circle Center Family Caregiver Group", Category: "Caregiver Support", Location: "Richmond", Tags: "Mental Health Support", Description: "Non-disease-specific caregiver support group open to HD caregivers. 2nd Thursdays 4:30–6pm (Zoom) and 4th Thursdays 2:30–4pm (in-person). 4900 West Marshall Street, Richmond VA 23230.", "Link to Resource": "", Notes: "Contact: Jay Burkhardt — 804-355-5717 | jburkhardt@circlecenterads.org" },
  { Resource: "Huntingtons Disease Caregivers Support Group — Facebook", Category: "Caregiver Support", Location: "National", Tags: "Mental Health Support", Description: "Online facebook group for caregivers", "Link to Resource": "https://www.facebook.com/share/g/18PwdA6Vgr/", Notes: "" },
  { Resource: "Well Spouse Association", Category: "Caregiver Support", Location: "National", Tags: "Mental Health Support", Description: "Support for spousal caregivers of chronically ill or disabled partners. 800-838-0879.", "Link to Resource": "https://wellspouse.org/", Notes: "" },
  { Resource: "Elizabeth Dole Foundation — Hidden Heroes", Category: "Caregiver Support", Location: "National", Tags: "Veterans Only, Veterans", Description: "Support and advocacy organization for military and veteran caregivers.", "Link to Resource": "https://hiddenheroes.org/", Notes: "" },
  { Resource: "Teepa Snow — Positive Approach to Care", Category: "Caregiver Support", Location: "National", Tags: "Mental Health Support", Description: "Evidence-based behavioral strategies for dementia and neurological conditions. Highly applicable to HD psychiatric and behavioral symptoms.", "Link to Resource": "https://teepasnow.com/", Notes: "" },
  { Resource: "The Conversation Project", Category: "Caregiver Support", Location: "National", Tags: "Financial & Legal, Mental Health Support", Description: "Guides and tools for having end-of-life care conversations with family.", "Link to Resource": "https://theconversationproject.org/", Notes: "" },
  { Resource: "PADRECC Dementia Caregiver Phone Support Group", Category: "Caregiver Support", Location: "Richmond", Tags: "Veterans Only, Veterans, Mental Health Support", Description: "Phone-based support group for dementia caregivers. 4th Fridays 2:00–3:00pm. PADRECC Caregiver Support Group: 3rd Mondays 10:00–11:00am.", "Link to Resource": "", Notes: "Register/Info: Jessica.Kaplan@va.gov | Emily.hall6@va.gov" },

  // ── HD COMMUNITY SUPPORT ─────────────────────────────────────────────────
  { Resource: "HDVA Facebook Group", Category: "Support Groups & Organizations", Location: "Virginia", Tags: "Caregiver Support", Description: "Online peer community for those affected by HD in Virginia — share resources, ask questions, connect with others.", "Link to Resource": "https://www.facebook.com/groups/1277295854467760/", Notes: "" },
  { Resource: "Huntingtons Disease Support Group 1 — Facebook", Category: "Support Groups & Organizations", Location: "National", Tags: "Caregiver Support", Description: "Online facebook group for the entire HD community — family, friends, caregivers, clinicians.", "Link to Resource": "https://www.facebook.com/share/g/1HqrtouMpm/", Notes: "" },
  { Resource: "Huntingtons Disease Support Group 2 — Facebook", Category: "Support Groups & Organizations", Location: "National", Tags: "Caregiver Support", Description: "Online facebook group for the entire HD community — family, friends, caregivers, clinicians.", "Link to Resource": "https://www.facebook.com/share/g/15kAc8tsqnw/", Notes: "" },
  { Resource: "Huntingtons Disease Support Group 3 — Facebook", Category: "Support Groups & Organizations", Location: "National", Tags: "Caregiver Support", Description: "Online facebook group for the entire HD community — family, friends, caregivers, clinicians.", "Link to Resource": "https://www.facebook.com/share/g/18Xj451CQS/", Notes: "" },
  { Resource: "HDYO — HD Youth Organization", Category: "Support Groups & Organizations", Location: "National", Tags: "Mental Health Support", Description: "Only global nonprofit dedicated to supporting young people affected by HD. Runs annual camps.", "Link to Resource": "https://www.hdyo.org/", Notes: "" },
  { Resource: "International Huntington Association", Category: "Support Groups & Organizations", Location: "National", Tags: "Clinical Trials", Description: "Global HD community news and resources; 50+ year track record.", "Link to Resource": "https://huntington-disease.org/", Notes: "" },
  { Resource: "More Than HD", Category: "Support Groups & Organizations", Location: "National", Tags: "Caregiver Support, Mental Health Support", Description: "Patient community, caregiver resources, treatment information, and HD diagnosis guide.", "Link to Resource": "https://www.morethanhd.com/care-team-community/", Notes: "" },

  // ── CLINICAL TRIALS ───────────────────────────────────────────────────────
  { Resource: "Clinical Trials — ClinicalTrials.gov", Category: "Clinical Trials", Location: "International", Tags: "", Description: "International Clinical Trial Finder — search all active HD studies by location and stage.", "Link to Resource": "https://clinicaltrials.gov/search?viewType=Card&cond=Huntington%20Disease", Notes: "" },
  { Resource: "HD TrialFinder", Category: "Clinical Trials", Location: "National", Tags: "", Description: "Free platform to search HD clinical trials by location and disease stage. Updated regularly.", "Link to Resource": "https://hdtrialfinder.org/", Notes: "Worth checking every few months for new trials" },

  // ── GENETIC COUNSELING & FAMILY PLANNING ─────────────────────────────────
  { Resource: "PGD / IVF Family Planning — HDSA Guide", Category: "Genetic Counseling & Family Planning", Location: "National", Tags: "Clinical Trials", Description: "Pre-implantation genetic diagnosis (PGD) with IVF allows at-risk couples to have children without passing the HD gene. Explains all options including non-disclosure testing.", "Link to Resource": "https://hdsa.org/what-is-hd/history-and-genetics-of-huntingtons-disease/genetic-testing-family-planning/", Notes: "Speak with your HD genetic counselor first" },

  // ── LEGAL SUPPORT ────────────────────────────────────────────────────────
  { Resource: "Ask Allison", Category: "Financial & Legal", Location: "National", Tags: "Financial & Legal", Description: "Social Security Disability application info, Wills, Power of Attorney", "Link to Resource": "https://hdsa.org/find-help/healthcare-and-future-planning/ask-allison/", Notes: "" },
  { Resource: "HDSA Disability Benefits Guide", Category: "Financial & Legal", Location: "National", Tags: "Financial & Legal", Description: "HDSA guide to applying for Social Security Disability Income (SSDI) for people with HD.", "Link to Resource": "https://hdsa.org/find-help/healthcare-and-future-planning/disability-benefits-and-hd-2/disability-support/", Notes: "" },
  { Resource: "NAELA — Elder Law Attorney Finder", Category: "Financial & Legal", Location: "National", Tags: "Financial & Legal", Description: "National Academy of Elder Law Attorneys — find attorneys specializing in special needs trusts, Medicaid planning, guardianship, and financial planning for HD families.", "Link to Resource": "https://www.naela.org/", Notes: "" },
  { Resource: "Carrell Blanton Ferris & Associates", Category: "Financial & Legal", Location: "Richmond", Tags: "Financial & Legal", Description: "Elder law, special needs planning, VA pension, and Medicaid asset protection. 866-479-2900.", "Link to Resource": "https://carrellblanton.com/", Notes: "" },
  { Resource: "Legal Aid Justice Center", Category: "Financial & Legal", Location: "Richmond", Tags: "Financial & Legal", Description: "Free legal help for financially eligible individuals in Virginia. 804-643-1086.", "Link to Resource": "https://www.justice4all.org/get-help/", Notes: "" },
  { Resource: "Patient Advocate Foundation", Category: "Financial & Legal", Location: "National", Tags: "Financial & Legal", Description: "National organization helping patients navigate insurance and financial barriers to care. 800-532-5274.", "Link to Resource": "https://www.patientadvocate.org/", Notes: "" },
  { Resource: "Advance Directive — VA Form 10-0137", Category: "Financial & Legal", Location: "National", Tags: "Veterans Only, Veterans", Description: "VA-specific medical advance directive — critical for HD given cognitive decline will eventually affect decision-making capacity. Start early.", "Link to Resource": "https://www.va.gov/vaforms/medical/pdf/VA_Form_10-0137_FILL.pdf", Notes: "" },
  { Resource: "Five Wishes", Category: "Financial & Legal", Location: "National", Tags: "Caregiver Support", Description: "Plain-language advance directive document covering medical and personal wishes.", "Link to Resource": "https://www.fivewishes.org/", Notes: "" },
  { Resource: "Virginia Insurance Counseling (VICAP)", Category: "Financial & Legal", Location: "Virginia", Tags: "Financial & Legal", Description: "Free Medicare counseling for Virginians. 804-343-3014.", "Link to Resource": "https://www.vda.virginia.gov/vicap.htm", Notes: "" },

  // ── FINANCIAL ASSISTANCE ─────────────────────────────────────────────────
  { Resource: "HealthWell Foundation — HD Fund", Category: "Financial & Legal", Location: "National", Tags: "", Description: "Financial assistance with HD medication co-pays and Medicare Part B premiums. Income up to 500% of federal poverty level.", "Link to Resource": "https://www.healthwellfoundation.org/fund/huntingtons-disease-medicare-access/", Notes: "Apply online or call HealthWell directly" },
  { Resource: "NeedyMeds — HD Assistance Programs", Category: "Financial & Legal", Location: "National", Tags: "", Description: "Free directory of 8+ diagnosis-based assistance programs for HD — medication costs, co-pays, and manufacturer patient assistance programs.", "Link to Resource": "https://www.needymeds.org/copay_diseases.taf?_function=summary&disease_id=27", Notes: "" },
  { Resource: "Virginia ABLE Account — ABLEnow", Category: "Financial & Legal", Location: "Virginia", Tags: "Financial & Legal", Description: "Tax-advantaged savings account for Virginians with disabilities — save up to $19,000 in 2026 ($20,000 starting in 2027) without losing Medicaid or SSI. Virginia offers up to $2,000 state tax deduction per contributor per year.", "Link to Resource": "https://www.ablenow.com/", Notes: "Disability must have begun before age 26 to qualify. Call 1-844-669-2253" },
  { Resource: "Social Security Disability Income (SSDI)", Category: "Financial & Legal", Location: "National", Tags: "Financial & Legal", Description: "Federal disability benefits program for individuals with HD who cannot work.", "Link to Resource": "https://www.ssa.gov/benefits/disability/qualify.html", Notes: "" },
  { Resource: "SSA Benefit Eligibility Screening Tool", Category: "Financial & Legal", Location: "National", Tags: "", Description: "Free online tool to check which Social Security and federal benefit programs you may qualify for.", "Link to Resource": "https://ssabest.benefits.gov/benefits/benefit-finder", Notes: "" },
  { Resource: "Child & Dependent Care Tax Credit", Category: "Financial & Legal", Location: "National", Tags: "Caregiver Support", Description: "If you pay for someone to care for a person with HD so you can work, you may qualify for a federal tax credit of 20–35% of care expenses. Applies to in-home aides, adult day programs, and similar costs.", "Link to Resource": "https://www.irs.gov/credits-deductions/individuals/child-and-dependent-care-credit-information", Notes: "Consult a tax professional — income limits apply" },
  { Resource: "Credit for the Elderly or Disabled — IRS", Category: "Financial & Legal", Location: "National", Tags: "", Description: "Federal tax credit of $3,750–$7,500 for individuals who are 65+ or retired on permanent total disability. People with HD who retire early due to disability may qualify.", "Link to Resource": "https://www.irs.gov/credits-deductions/individuals/credit-for-the-elderly-or-the-disabled", Notes: "File Schedule R with your federal return" },
  { Resource: "IRS Publication 502 — Medical Expense Deductions", Category: "Financial & Legal", Location: "National", Tags: "Home Accessibility, Safety & Assistive Technology, In Home Assistance & Care", Description: "Federal guide to deductible medical expenses. HD-related costs that may qualify: medications, home modifications, medical equipment, in-home care, therapy, and medical transportation. Expenses exceeding 7.5% of AGI are deductible.", "Link to Resource": "https://www.irs.gov/publications/p502", Notes: "Always consult a tax professional for your specific situation" },
  { Resource: "IRS Publication 907 — Tax Highlights for Persons with Disabilities", Category: "Financial & Legal", Location: "National", Tags: "", Description: "Comprehensive IRS guide covering tax credits and deductions for people with disabilities — ABLE accounts, impairment-related work expenses, and dependent care credits.", "Link to Resource": "https://www.irs.gov/publications/p907", Notes: "" },
  { Resource: "SNAP Benefits", Category: "Financial & Legal", Location: "National", Tags: "Food & Nutrition", Description: "Supplemental nutrition assistance — may help HD families with high caloric needs.", "Link to Resource": "https://www.fns.usda.gov/snap/recipient/eligibility", Notes: "" },
  { Resource: "FINVET — National Veterans Financial Resource Center", Category: "Financial & Legal", Location: "National", Tags: "Veterans Only, Veterans, Financial & Legal", Description: "One-stop financial resource navigation for veterans.", "Link to Resource": "https://www.mirecc.va.gov/visn19/finvet/index.asp", Notes: "" },

  // ── HOME CARE ────────────────────────────────────────────────────────────
  { Resource: "Virginia CCC Plus Waiver — In-Home Care", Category: "In Home Assistance & Care", Location: "Virginia", Tags: "Financial & Legal, Caregiver Support", Description: "Virginia Medicaid waiver covering in-home personal care aides, nursing, adult day care, and assistive technology for eligible individuals with disabilities including HD.", "Link to Resource": "https://www.dmas.virginia.gov/for-members/long-term-services-and-supports/ccc-plus-waiver/", Notes: "Contact your local Dept. of Social Services to apply" },
  { Resource: "VirginiaNavigator — Home Health Agency Finder", Category: "In Home Assistance & Care", Location: "Virginia", Tags: "", Description: "Find licensed home health agencies across Virginia by zip code — personal care aides, skilled nursing, PT, OT, and speech therapy.", "Link to Resource": "https://virginianavigator.org/article/12960/personal-care-and-personal-assistance-services", Notes: "Also try SeniorNavigator.org for elder-focused search" },
  { Resource: "Naborforce", Category: "In Home Assistance & Care", Location: "Multiple locations", Tags: "Caregiver Support", Description: "Connects older adults and caregivers with trained local Nabors for companionship, errands, transportation, and light tasks. Based in Richmond, operating across Virginia.", "Link to Resource": "https://naborforce.com/", Notes: "" },
  { Resource: "GRTC Care Van — Richmond", Category: "Transportation", Location: "Richmond", Tags: "", Description: "Specialized accessible transit for Richmond/Henrico/Chesterfield area. 804-358-3871.", "Link to Resource": "https://ridegrtc.com/services/specialized-transportation/care", Notes: "" },
  { Resource: "Ride Connection Services — Senior Connections", Category: "Transportation", Location: "Richmond", Tags: "", Description: "Accessible transportation through Senior Connections in Richmond area. 804-672-4495.", "Link to Resource": "https://seniornavigator.org/node/36003", Notes: "" },
  { Resource: "Uzurv Care On-Demand", Category: "Transportation", Location: "Richmond", Tags: "", Description: "Accessible ride-hailing service in Richmond area. 804-499-3400.", "Link to Resource": "", Notes: "" },

  // ── HOME ADAPTATION GRANTS ───────────────────────────────────────────────
  { Resource: "Virginia Housing — Rental Accessibility Modification Grant", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Virginia", Tags: "Financial & Legal", Description: "Grants up to $6,000 for renters with disabilities to install ramps, grab bars, widened doorways, and other home modifications. Must earn 80% or less of area median income.", "Link to Resource": "https://www.virginiahousing.com/for-renters/rental-assistance", Notes: "" },
  { Resource: "Virginia EHARP — Essential Home & Accessibility Repair Program", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Virginia", Tags: "Financial & Legal", Description: "State-funded program for home accessibility modifications and repairs for low-income Virginians — ramps, structural changes, plumbing, electrical. Not available in major cities.", "Link to Resource": "https://www.dhcd.virginia.gov/eharp", Notes: "Not available in Richmond, NoVA, Hampton Roads, or Charlottesville — residents should contact their city/county government directly" },
  { Resource: "Critical Home Repair — Project HOMES", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Richmond", Tags: "Financial & Legal, Home Modification Specialist", Description: "Wheelchair ramps, accessibility repairs, and critical home repair for Richmond area residents.", "Link to Resource": "https://www.projecthomes.org/critical-home-repair", Notes: "" },
  { Resource: "Granting Freedom — Virginia Housing", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Virginia", Tags: "Veterans Only, Veterans, Financial & Legal", Description: "Home modification grant for VA service-connected Virginia veterans. Covers ramps and accessibility modifications.", "Link to Resource": "https://www.virginiahousing.com/accessibility-grants", Notes: "" },
  { Resource: "Rebuilding Together — Arlington & Fairfax", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Northern Virginia", Tags: "Financial & Legal, Home Modification Specialist", Description: "Non-profit providing free or low-cost home modifications for low-income homeowners in Arlington and Fairfax Counties — ramps, grab bars, and safety modifications.", "Link to Resource": "https://homemods.org/directory-state/va/", Notes: "Income-based eligibility | Serves Arlington and Fairfax Counties only" },

  // ── HOME MODIFICATION CONTRACTORS ────────────────────────────────────────
  { Resource: "MobilityWorks@home — Richmond", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Richmond", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Home accessibility solutions for Central Virginia and much of Hampton Roads. Free in-home assessment. Stairlifts, platform lifts, patient lifts, ramps, home elevators. Factory-trained installers.", "Link to Resource": "https://home.mobilityworks.com/locations/richmond-va/", Notes: "Serves Richmond, Petersburg, Glen Allen, Newport News, Hampton, Williamsburg, Virginia Beach, Norfolk, Chesapeake, Arlington | Phone: 1-877-357-0192" },
  { Resource: "MobilityWorks@home — Norfolk", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Hampton Roads", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Home accessibility solutions for Hampton Roads — stairlifts, platform lifts, ramps, patient lifts, home elevators. Free in-home assessment. Factory-trained installers.", "Link to Resource": "https://home.mobilityworks.com/locations/norfolk-va/", Notes: "Serves Virginia Beach, Hampton, Newport News, Chesapeake, Portsmouth, Suffolk, Williamsburg, Yorktown" },
  { Resource: "Richmond Ramps", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Multiple locations", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Wheelchair ramp specialist — aluminum, wood, and concrete ramps. ADA compliant, modular/movable (no permits required), lifetime warranty. Rental options available. Serves a 4-hour radius from Richmond covering most of Virginia.", "Link to Resource": "https://www.richmondramps.com/", Notes: "Free on-site evaluation | Serves virtually all of Virginia, MD, DC, and NC" },
  { Resource: "Amramp — Central Virginia", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Richmond", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Modular aluminum ramp installation and rental. Central Virginia family-owned. 500+ ramps installed in Richmond area. Quick installation often within 48 hours. Partners with RAMPS RVA for low-income clients.", "Link to Resource": "https://amramp.com/central-virginia/", Notes: "Rental options available | Partners with RAMPS RVA for financial assistance" },
  { Resource: "101 Mobility — Richmond", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Richmond", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Stairlifts, wheelchair ramps, home elevators, vertical platform lifts, and outdoor accessibility solutions. Serving Richmond, Henrico, Chesterfield, Midlothian, Mechanicsville, and surrounding areas.", "Link to Resource": "https://www.101mobility.com/richmond/", Notes: "Free in-home assessment" },
  { Resource: "National Ramp — Richmond & Virginia Beach", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Multiple locations", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Wheelchair ramp specialist with 30 years of experience. Modular ramps installed within 24–48 hours. ADA compliant. Ramps designed around OT/PT recommendations.", "Link to Resource": "https://homeaccess.nationalramp.com/our-ramps/richmond-and-virginia-beach-wheelchair-ramp-installers/", Notes: "Phone: 877-748-5588 | Rental options available" },
  { Resource: "Next Day Access — Richmond", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Richmond", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Threshold ramps, modular ramps, and portable ramps. Professional installation. Rental options for temporary needs.", "Link to Resource": "https://www.nextdayaccess.com/richmond-va/residential/ramps/", Notes: "" },
  { Resource: "Rise Elevator Services", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Multiple locations", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Stairlift and residential elevator installation across Virginia — Richmond, Roanoke, Charlottesville, Fredericksburg, and Chesapeake.", "Link to Resource": "https://riseelevator.com/", Notes: "Serves statewide across Virginia" },
  { Resource: "EZ Mobility Solutions — Roanoke", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Roanoke", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Full range of home accessibility products in Roanoke — stairlifts, wheelchair ramps, vertical lifts, bathroom modifications, patient lifts, pool lifts. Free quotes, rental options.", "Link to Resource": "https://ezmobilitysolutions.com/", Notes: "Free quotes | Straight stairlifts typically $2,000–$5,000 | Rentals available" },
  { Resource: "Advances for Daily Living — Roanoke", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Roanoke", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Stairlift, wheelchair lift, and ramp sales, installation, service and rental. Serving Roanoke, Lexington, Danville, Lynchburg, Blacksburg, and Rocky Mount VA. Free no-obligation home consultations.", "Link to Resource": "https://www.stairliftsadl.com/", Notes: "Free in-home consultation | Rental options available" },
  { Resource: "Live In Place — Northern Virginia", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Northern Virginia", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Certified Aging-In-Place specialists in Northern Virginia. Stairlifts, bathroom modifications, ramps, entrance modifications. Specifically accounts for neurological disease progression in recommendations. In business since 2007.", "Link to Resource": "https://www.liveinplace.com/", Notes: "Free in-home assessment | Takes neurological conditions into account" },
  { Resource: "HandyPro — Northern Virginia", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Northern Virginia", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Bonded and insured home modification contractor in Northern Virginia. Grab bars, door widening, ramps, complete bathroom remodels.", "Link to Resource": "https://www.handypro.com/local-service-category/northern-virginia-home-modification", Notes: "Phone: (703) 408-0197" },
  { Resource: "Age In Place Improvements — Northern Virginia & Shenandoah Valley", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Northern Virginia", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Three-generation family business serving Northern Virginia and the Shenandoah Valley. Stairlifts, ramps, walk-in tubs, and home accessibility modifications. Free estimates.", "Link to Resource": "https://ageinplaceimprovements.com/", Notes: "Free estimates | Authorized dealer for multiple major brands" },
  { Resource: "MedSource Inc. — Multi-Region Virginia", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Multiple locations", Tags: "Home Accessibility, Safety & Assistive Technology, Home Modification Specialist", Description: "Home modification contractor serving Roanoke, Richmond, Norfolk, Charlottesville, and nearby regions. Works with VA benefits.", "Link to Resource": "https://medsourceinc.org/home-modification-services/", Notes: "Works directly with VA benefits paperwork" },
  { Resource: "CAPS Contractor Finder — NAHB", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Virginia", Tags: "Home Accessibility, Safety & Assistive Technology", Description: "Find a Certified Aging in Place Specialist (CAPS) contractor near you. CAPS certification ensures contractors are trained in universal design and disability-related home modifications.", "Link to Resource": "https://www.nahb.org/", Notes: "Search by zip code for CAPS-certified contractors statewide" },
  { Resource: "Home Modification Directory — homemods.org", Category: "Home Accessibility, Safety & Assistive Technology", Location: "Virginia", Tags: "Home Accessibility, Safety & Assistive Technology, Financial & Legal", Description: "National database of home modification programs and contractors. Virginia directory lists nonprofit and contractor options by region — useful for finding grant-funded modification programs.", "Link to Resource": "https://homemods.org/directory-state/va/", Notes: "Includes nonprofit, grant-funded, and private contractor options across Virginia" },

  // ── VEHICLE MODIFICATION ─────────────────────────────────────────────────
  { Resource: "NMEDA — Find a Certified Adaptive Vehicle Modifier", Category: "Vehicle Modification", Location: "National", Tags: "Financial & Legal", Description: "National Mobility Equipment Dealers Association dealer locator — find NMEDA QAP-certified adaptive vehicle modifiers near you. Always use a certified NMEDA dealer for safe, compliant adaptive driving equipment installation.", "Link to Resource": "https://nmeda.org/consumer-resources/dealer-locator/", Notes: "Look for QAP certification. Require a prescription from a Certified Driver Rehabilitation Specialist (CDRS) before installation." },
  { Resource: "MobilityWorks — Richmond", Category: "Vehicle Modification", Location: "Richmond", Tags: "", Description: "Nation's largest adaptive vehicle dealer. Sells, leases, rents, and services wheelchair accessible vans and adaptive driving equipment. Certified NMEDA QAP technicians. Works with VA benefits and state vocational rehab. 7450 Midlothian Turnpike, Richmond VA 23225.", "Link to Resource": "https://www.mobilityworks.com/locations/richmond-va/", Notes: "Phone: (804) 233-8267 | Mon–Fri 8am–5pm, Sat 9am–1pm | Works with VA automobile grants (Form 21-4502)" },
  { Resource: "MobilityWorks — Norfolk", Category: "Vehicle Modification", Location: "Hampton Roads", Tags: "", Description: "MobilityWorks Hampton Roads location. Wheelchair accessible vans, adaptive driving equipment. Serving Virginia Beach, Norfolk, Chesapeake, Portsmouth, Hampton, Newport News, Suffolk, and Williamsburg. 6059 East Virginia Beach Blvd, Norfolk VA 23502.", "Link to Resource": "https://www.mobilityworks.com/", Notes: "Phone: (757) 250-5585 | Works with VA automobile grants | NMEDA certified technicians" },
  { Resource: "The Van House — Hampton", Category: "Vehicle Modification", Location: "Hampton Roads", Tags: "", Description: "Serving disabled customers since 1972. Wheelchair accessible vehicles, adaptive equipment, and mobility solutions. 2002 E. Pembroke Ave., Hampton VA 23664.", "Link to Resource": "", Notes: "Phone: (757) 851-8000 | Free consultations" },
  { Resource: "Virginia DMV — Adaptive Equipment & Driver Rehabilitation", Category: "Vehicle Modification", Location: "Virginia", Tags: "", Description: "Virginia DMV policy on adaptive equipment and referrals to Certified Driver Rehabilitation Specialists (CDRS). Required when using adaptive driving controls.", "Link to Resource": "https://www.dmv.virginia.gov/licenses-ids/license/medical/adaptive", Notes: "A CDRS evaluation is required to add adaptive equipment to your license" },

  // ── RESPITE ──────────────────────────────────────────────────────────────
  { Resource: "Balian Springs", Category: "Caregiver Support", Location: "Alexandria", Tags: "Caregiver Support", Description: "Self care social club in Alexandria — respite for caregivers or relaxing getaway for couples featuring saunas and hydrotherapy pools. $130–$165/day.", "Link to Resource": "https://baliansprings.com/", Notes: "" },
  { Resource: "SOAR 365 — Adult Day Support & Youth Camps", Category: "Caregiver Support", Location: "Richmond", Tags: "Caregiver Support, Support Groups & Organizations", Description: "Adult day support programs and youth/kids camps. Respite for caregivers; daytime engagement for individuals with disabilities including HD.", "Link to Resource": "https://soar365.org/find-support/adult-day-support/", Notes: "" },
  { Resource: "Commonwealth Catholic Charities Caregiver Relief Program", Category: "Caregiver Support", Location: "Richmond", Tags: "Caregiver Support", Description: "Caregiver relief and respite services through Commonwealth Catholic Charities.", "Link to Resource": "https://www.cccofva.org/ifs", Notes: "" },
  { Resource: "Virginia Lifespan Respite Voucher Program", Category: "Caregiver Support", Location: "Virginia", Tags: "Caregiver Support", Description: "Respite voucher program for caregivers in Virginia — provides funded breaks from caregiving.", "Link to Resource": "https://www.vda.virginia.gov/vlrv.htm", Notes: "" },

  // ── SYMPTOM MANAGEMENT ───────────────────────────────────────────────────
  { Resource: "Luna PT", Category: "Symptom Management", Location: "National", Tags: "In Home Assistance & Care", Description: "In-home physical therapy", "Link to Resource": "https://www.getluna.com/richmond-physical-therapy", Notes: "" },
  { Resource: "Zeel", Category: "Symptom Management", Location: "National", Tags: "Caregiver Support", Description: "In-home massage therapy", "Link to Resource": "https://www.zeel.com/", Notes: "" },
  { Resource: "PWR!Moves — Exercise for Neurological Conditions", Category: "Symptom Management", Location: "National", Tags: "", Description: "Big amplitude movement exercise program developed for neurological conditions. Virtual subscription available. Strong evidence base for slowing neurological decline.", "Link to Resource": "https://www.exerciseforbrainchange.org/", Notes: "" },
  { Resource: "Dance for Parkinson's (YouTube)", Category: "Symptom Management", Location: "National", Tags: "", Description: "Seated and standing rhythm-based movement program. Free on YouTube.", "Link to Resource": "https://www.youtube.com/watch?v=2Up3dZ-gMDc", Notes: "" },
  { Resource: "Parkinson's Foundation Virtual Exercise", Category: "Symptom Management", Location: "National", Tags: "", Description: "Free virtual exercise classes — Meditation Mondays, Wellness Wednesdays, Fitness Fridays.", "Link to Resource": "https://www.parkinson.org/resources-support/online-education/pdhealth", Notes: "" },
  { Resource: "Power Over Parkinson's (POP) — Richmond", Category: "Symptom Management", Location: "Richmond", Tags: "", Description: "Explicitly serves other neurodegenerative disorders including HD. Call to confirm. 804-708-2246.", "Link to Resource": "https://www.poweroverpd.org/", Notes: "Call first to confirm HD welcome" },
  { Resource: "Rock Steady Boxing — Richmond", Category: "Symptom Management", Location: "Richmond", Tags: "", Description: "Boxing-based exercise for neurological conditions. 8191 Staples Mill Rd, Henrico. 804-835-6935.", "Link to Resource": "", Notes: "Call to assess appropriateness for HD stage" },

  // ── NUTRITION ────────────────────────────────────────────────────────────
  { Resource: "Eat Smart", Category: "Food & Nutrition", Location: "Richmond", Tags: "In Home Assistance & Care", "Date Added": "4/26/26", Description: "Local delivery services for prepared meals cooked weekly", "Link to Resource": "https://www.eatsmartnow.com/", Notes: "" },
  { Resource: "Two Cal", Category: "Food & Nutrition", Location: "National", Tags: "", Description: "High calorie and protein nutrition supplement (can be prescribed by doctor or nutritionist)", "Link to Resource": "https://www.abbottnutrition.com/our-products/twocal-hn", Notes: "" },
  { Resource: "Meals on Wheels — FeedMore Richmond", Category: "Food & Nutrition", Location: "Richmond", Tags: "In Home Assistance & Care", Description: "Home-delivered meals for homebound individuals in Richmond area.", "Link to Resource": "https://feedmore.org/our-work/meals-on-wheels/", Notes: "" },
  { Resource: "Commonwealth Catholic Charities Food Pantries", Category: "Food & Nutrition", Location: "Richmond", Tags: "", Description: "Food pantries in Richmond and Roanoke. 804-285-5900.", "Link to Resource": "https://www.cccofva.org/groceries", Notes: "" },
  { Resource: "CCHASM Food Assistance", Category: "Food & Nutrition", Location: "Multiple locations", Tags: "", Description: "Emergency food assistance for Chesterfield, Dinwiddie, Prince George, Colonial Heights, and Hopewell.", "Link to Resource": "https://cchasm.org/food-assistance/", Notes: "" },

  // ── OCCUPATIONAL THERAPY TOOLS ───────────────────────────────────────────
  { Resource: "Accessibility Tools", Category: "Adaptive Clothing & Medical Equipment", Location: "National", Tags: "Home Accessibility, Safety & Assistive Technology", Description: "Grooming, home, and personal use accessibility products to make daily life easier.", "Link to Resource": "https://www.caregiverproducts.com/u-drink-adaptable-holder.html", Notes: "" },
  { Resource: "Buck & Buck Adaptive Clothing", Category: "Adaptive Clothing & Medical Equipment", Location: "National", Tags: "Symptom Management", Description: "Wide range of adaptive clothing for people with limited motor function — open-back garments, easy closures.", "Link to Resource": "https://www.buckandbuck.com/", Notes: "" },
  { Resource: "Tommy Hilfiger Adaptive", Category: "Adaptive Clothing & Medical Equipment", Location: "National", Tags: "Symptom Management", Description: "Mainstream brand with magnetic closures and adaptive features for people with motor difficulties.", "Link to Resource": "https://usa.tommy.com/en/tommy-adaptive", Notes: "" },
  { Resource: "MagnaReady — Magnetic Closure Shirts", Category: "Adaptive Clothing & Medical Equipment", Location: "National", Tags: "Symptom Management", Description: "Dress shirts and tops with hidden magnetic closures — easier to fasten independently with HD motor symptoms.", "Link to Resource": "https://magnaready.com/", Notes: "Not recommended for DBS patients" },
  { Resource: "Kizik / Skechers Slip-ins", Category: "Adaptive Clothing & Medical Equipment", Location: "National", Tags: "Symptom Management", Description: "Hands-free shoes that slip on without bending or using hands — important as HD fine motor control declines.", "Link to Resource": "https://kizik.com/", Notes: "" },
  { Resource: "Wings Pants Dressing Aid", Category: "Adaptive Clothing & Medical Equipment", Location: "National", Tags: "Symptom Management", Description: "Tool for independently putting on pants and underwear.", "Link to Resource": "https://www.caregiverproducts.com/wings-pants-dressing-aid.html", Notes: "" },

  // ── VETERANS ─────────────────────────────────────────────────────────────
  { Resource: "Richmond VAMC PADRECC", Category: "Symptom Management", Location: "Richmond", Tags: "Veterans Only, Veterans, Symptom Management, Mental Health Support", Description: "Primary movement disorder clinic for HD veterans at Richmond VA Medical Center. HD is a movement disorder — veterans have full access to PADRECC and all movement disorder clinics.", "Link to Resource": "", Notes: "PADRECC Hotline: 1-800-949-1001 x205769 | Richmond VAMC: 804-675-5931 | Support Group: Jessica.Kaplan@va.gov | Emily.hall6@va.gov | Telehealth available via VVC" },
  { Resource: "PADRECC IDT Clinic — Interdisciplinary Team Evaluation", Category: "Symptom Management", Location: "Richmond", Tags: "Veterans Only, Veterans, Symptom Management", Description: "Comprehensive 2.5–3 hour team evaluation (in-person or telehealth) including neurology, nursing, social work, OT, psychology, nutrition, and pharmacy. Ideal for HD's multi-system complexity.", "Link to Resource": "", Notes: "Ask your VA provider for an IDT Clinic referral" },
  { Resource: "PADRECC Consortium Centers — 51 Locations Nationwide", Category: "Symptom Management", Location: "National", Tags: "Veterans Only, Veterans, Symptom Management", Description: "If you cannot travel to Richmond, 51 VA Consortium Centers across the country provide movement disorder specialty care for HD veterans.", "Link to Resource": "https://www.parkinsons.va.gov/Care.asp", Notes: "" },
  { Resource: "Music Therapy — Richmond VAMC", Category: "Symptom Management", Location: "Richmond", Tags: "Veterans Only, Veterans, Symptom Management, Mental Health Support", Description: "Rhythm-based intervention shown to support movement, mood, and cognitive engagement in neurological conditions. Virtual available at Richmond VAMC.", "Link to Resource": "https://www.michaeljfox.org/news/ask-md-music-therapy-and-parkinsons", Notes: "Ask your VA provider to place a referral/consult" },
  { Resource: "Speech-Language Pathology (SLP) — Richmond VAMC", Category: "Symptom Management", Location: "Richmond", Tags: "Veterans Only, Veterans, Symptom Management", Description: "Critical for HD — addresses dysarthria, swallowing dysfunction, and communication as disease progresses. In-person or virtual at Richmond VAMC.", "Link to Resource": "https://www.parkinson.org/library/fact-sheets/speech-swallowing", Notes: "Ask your VA provider to place a referral/consult" },
  { Resource: "Occupational Therapy (OT) — Richmond VAMC", Category: "Symptom Management", Location: "Richmond", Tags: "Veterans Only, Veterans, Symptom Management, Home Accessibility, Safety & Assistive Technology, Adaptive Clothing & Medical Equipment", Description: "ADL support, adaptive equipment, home safety assessment, assistive technology. In-person or virtual at Richmond VAMC.", "Link to Resource": "https://www.parkinson.org/library/fact-sheets/occupational-therapy", Notes: "Ask your VA provider to place a referral/consult" },
  { Resource: "Physical Therapy (PT) — Richmond VAMC", Category: "Symptom Management", Location: "Richmond", Tags: "Veterans Only, Veterans, Symptom Management", Description: "Mobility, fall prevention, strength, and gait training. In-person or virtual at Richmond VAMC. Also available via Community Care (Luna PT).", "Link to Resource": "https://www.parkinson.org/library/fact-sheets/physical-therapy", Notes: "Ask your VA provider to place a referral/consult" },
  { Resource: "Pelvic Floor Physical Therapy — Richmond VAMC", Category: "Symptom Management", Location: "Richmond", Tags: "Veterans Only, Veterans, Symptom Management", Description: "Bladder and urinary management — common in HD progression. Available at Richmond VAMC.", "Link to Resource": "https://www.parkinson.org/blog/awareness/managing-bladder", Notes: "Ask your VA provider to place a referral/consult" },
  { Resource: "Recreation Therapy / Creative Arts — Richmond VAMC", Category: "Symptom Management", Location: "Richmond", Tags: "Veterans Only, Veterans, Symptom Management, Mental Health Support, Caregiver Support", Description: "Engagement, quality of life, and creative expression programs at Richmond VAMC.", "Link to Resource": "https://www.rehab.va.gov/PROSTHETICS/rectherapy/index.asp", Notes: "Ask your VA provider to place a referral/consult" },
  { Resource: "Vision Rehabilitation (VISOR) — Richmond VAMC", Category: "Symptom Management", Location: "Richmond", Tags: "Veterans Only, Veterans, Symptom Management", Description: "Eye movement abnormalities are a known HD symptom. Vision rehab available at Richmond VAMC.", "Link to Resource": "https://www.rehab.va.gov/PROSTHETICS/factsheet/BRS-FactSheet-VisualImpairmentServicesOutpatientRehabilitation.pdf", Notes: "Ask your VA provider to place a referral/consult" },
  { Resource: "Home-Based Primary Care (HBPC)", Category: "In Home Assistance & Care", Location: "Richmond", Tags: "Veterans Only, Veterans, In Home Assistance & Care, Caregiver Support", Description: "For veterans with complex conditions for whom clinic-based care is not effective. Interdisciplinary team comes to the home: Primary Care physician, RN, Social Work, OT, Psychology, Food & Nutrition, and Pharmacy. Requires Geriatric Evaluation referral first.", "Link to Resource": "https://va.gov/geriatrics/pages/Home_Based_Primary_Care.asp", Notes: "Non-VA options: VCU HBPC | Bon Secours Primary Care at Home | HarmonyCares Medical Group" },
  { Resource: "Assistive Technology Program — Richmond VAMC", Category: "Adaptive Clothing & Medical Equipment", Location: "Richmond", Tags: "Veterans Only, Veterans, Adaptive Clothing & Medical Equipment, Home Accessibility, Safety & Assistive Technology, Symptom Management", Description: "Comprehensive AT evaluations and device procurement. Covers powered mobility, AAC devices (critical for HD speech decline), electronic cognitive aids, home automation, wireless call bells.", "Link to Resource": "", Notes: "AT Contact: Alicia Sullivan OTR/L & Melissa Oliver OTR/L | Phone: 804-675-5000 ext. 2134" },
  { Resource: "Palliative Care", Category: "Symptom Management", Location: "Richmond", Tags: "Veterans Only, Veterans, Symptom Management, Caregiver Support, Mental Health Support", Description: "Available for HD as a progressive neurological condition. Focuses on symptom management, quality of life, caregiver support, and goals-of-care conversations. Complements other treatments.", "Link to Resource": "https://www.va.gov/GERIATRICS/pages/Palliative_Care.asp", Notes: "" },
  { Resource: "Community Care Program", Category: "In Home Assistance & Care", Location: "Richmond", Tags: "Veterans Only, Veterans, Symptom Management, In Home Assistance & Care", Description: "When a VA service is unavailable or provider capacity is limited, Community Care allows veterans to access outside providers billed to VA. Covers massage therapy, PT, dentistry, specialty neurology, and more for HD.", "Link to Resource": "", Notes: "Richmond Community Care Office: 804-675-5537 | National: 877-881-7618 | 72-Hr Emergency: 844-724-7842" },
  { Resource: "Homemaker / Home Health Aide (H/HHA)", Category: "In Home Assistance & Care", Location: "National", Tags: "Veterans Only, Veterans, In Home Assistance & Care", Description: "VA-placed aide for personal care — eating, dressing, grooming, bathing, toileting, mobility, transfers, grocery shopping. Based on clinical need assessment.", "Link to Resource": "https://www.va.gov/GERIATRICS/pages/Homemaker_and_Home_Health_Aide_Care.asp", Notes: "" },
  { Resource: "COACH Program — Home-Based Dementia Care", Category: "In Home Assistance & Care", Location: "Richmond", Tags: "Veterans Only, Veterans, In Home Assistance & Care, Caregiver Support", Description: "For veterans with cognitive impairment living at home with an unpaid caregiver within 50 miles of Richmond VAMC. Age 60+ required. Not currently combinable with HBPC.", "Link to Resource": "", Notes: "COACH Coordinator: Veronica Murray LCSW | Phone: 804-675-5000 ext. 4562" },
  { Resource: "Community Adult Day Healthcare (CADHC)", Category: "Adult Day Programs", Location: "Richmond", Tags: "Veterans Only, Veterans, Caregiver Support, Symptom Management", Description: "VA-contracted adult day care — nursing, rehab, nutrition, personal care, socialization, and case management. Also serves as caregiver respite.", "Link to Resource": "", Notes: "" },
  { Resource: "Caregiver Support — PCAFC", Category: "Caregiver Support", Location: "National", Tags: "Veterans Only, Veterans, Caregiver Support, Financial & Legal", Description: "Program of Comprehensive Assistance for Family Caregivers — stipend, health insurance, respite care for eligible veteran caregivers.", "Link to Resource": "https://www.caregiver.va.gov/", Notes: "" },
  { Resource: "PGCGS — General Caregiver Support", Category: "Caregiver Support", Location: "National", Tags: "Veterans Only, Veterans, Caregiver Support", Description: "Peer support, skills training, and coaching for caregivers of enrolled veterans. Easier eligibility than PCAFC.", "Link to Resource": "https://www.caregiver.va.gov/Care_Caregivers.asp", Notes: "" },
  { Resource: "REACH Program — Caregiver Support", Category: "Caregiver Support", Location: "National", Tags: "Veterans Only, Veterans, Caregiver Support, Mental Health Support", Description: "Caregiver mental health and skill-building support program through the VA.", "Link to Resource": "https://www.caregiver.va.gov/REACH_VA_Program.asp", Notes: "" },
  { Resource: "Building Better Caregivers Program", Category: "Caregiver Support", Location: "National", Tags: "Veterans Only, Veterans, Caregiver Support, Mental Health Support", Description: "Free online caregiver support program through the VA.", "Link to Resource": "https://va.buildingbettercaregivers.org/", Notes: "" },
  { Resource: "Caregiver Support Line", Category: "Caregiver Support", Location: "National", Tags: "Veterans Only, Veterans, Caregiver Support", Description: "Free support line for veteran caregivers — 1-855-260-3274.", "Link to Resource": "https://www.caregiver.va.gov/help_landing.asp", Notes: "Call 1-855-260-3274" },
  { Resource: "PADRECC Mindfulness Skills Group", Category: "Mental Health Support", Location: "Richmond", Tags: "Veterans Only, Veterans, Mental Health Support", Description: "6-week virtual mindfulness program, Wednesdays 10–11am. Available via VVC telehealth.", "Link to Resource": "", Notes: "Contact PADRECC: 804-675-5931" },
  { Resource: "PADRECC CBT Program", Category: "Mental Health Support", Location: "Richmond", Tags: "Veterans Only, Veterans, Mental Health Support", Description: "10-week virtual CBT program for coping with progressive neurological disease — directly applicable to HD.", "Link to Resource": "", Notes: "Contact PADRECC: 804-675-5931" },
  { Resource: "Health Psychology", Category: "Mental Health Support", Location: "Richmond", Tags: "Veterans Only, Veterans, Mental Health Support", Description: "Individual psychological support for veterans with neurological conditions at Richmond VAMC.", "Link to Resource": "", Notes: "Dr. Jessica Grove: 804-675-5000 ext. 4156" },
  { Resource: "Richmond VAMC Mental Health Services", Category: "Mental Health Support", Location: "Richmond", Tags: "Veterans Only, Veterans, Mental Health Support", Description: "Walk-in Same-Day Access Clinic Mon–Fri 8am–4pm. Veterans Crisis Line: 988 Select 1 | Text 838255. Vet Centers (no enrollment required): 1-877-927-8387.", "Link to Resource": "", Notes: "Richmond VAMC Mental Health: 804-675-5000 ext. 5411, 6957, or 6956" },
  { Resource: "Chaplain Services — Richmond VAMC", Category: "Mental Health Support", Location: "Richmond", Tags: "Veterans Only, Veterans, Mental Health Support", Description: "Spiritual and emotional support for all faiths and non-denominational. Available for difficult medical and ethical decisions. Ask for Chaplain Mark Flores who is HD-familiar.", "Link to Resource": "", Notes: "Chaplain Office: 804-675-5000 ext. 2104 | Mon–Fri 8am–4:30pm" },
  { Resource: "HISA Grant — Home Improvements & Structural Alterations", Category: "Home Accessibility, Safety & Assistive Technology", Location: "National", Tags: "Veterans Only, Veterans, Home Accessibility, Safety & Assistive Technology, Financial & Legal", Description: "VA benefit providing up to $6,800 for veterans with service-connected conditions (or $2,000 non-service-connected) for medically necessary home modifications — ramps, roll-in showers, widened doorways, lowered counters. Requires VA physician prescription.", "Link to Resource": "https://www.prosthetics.va.gov/psas/hisa2.asp", Notes: "Contact your VA medical center to start the process" },
  { Resource: "Specially Adapted Housing (SAH) Grant", Description: "VA grant up to $126,526 (FY2026) for veterans with severe service-connected disabilities — paralysis, limb loss, or blindness — to build, purchase, or adapt a permanent home for wheelchair accessibility and independent living. Can be used up to 6 times over lifetime up to the aggregate maximum. Updated annually. Note: Veterans eligible for both SAH and SHA must choose one — you cannot receive both simultaneously.", "Link to Resource": "https://www.va.gov/housing-assistance/disability-housing-grants/", Notes: "Apply with VA Form 26-4555 at VA.gov | 800-827-1000 | Note: Cannot be combined with SHA grant — VA will award whichever you qualify for | TRA (Temporary Residence Adaptation) version available up to $50,961 for adapting a family member's home", Location: "National", Category: "Home Accessibility, Safety & Assistive Technology", Tags: "Veterans Only, Veterans, Financial & Legal" },
  { Resource: "Automobile Allowance & Adaptive Equipment Grant", Category: "Vehicle Modification", Location: "National", Tags: "Veterans Only, Veterans, Financial & Legal", Description: "One-time payment of up to ~$25,603 toward purchase of a specially equipped vehicle, plus separate grants for adaptive equipment (hand controls, lifts, power steering). For veterans with qualifying service-connected conditions. Adaptive equipment grants can be reissued.", "Link to Resource": "https://www.va.gov/disability/eligibility/special-claims/automobile-allowance-adaptive-equipment/", Notes: "Apply with VA Form 21-4502 BEFORE purchasing vehicle | VA pays seller directly | Adaptive equipment only: VA Form 10-1394" },
  { Resource: "VR&E — Independent Living Program (Chapter 31)", Category: "Financial & Legal", Location: "National", Tags: "Veterans Only, Veterans, Financial & Legal, Home Accessibility, Safety & Assistive Technology, Adaptive Clothing & Medical Equipment", Description: "For veterans whose service-connected disability limits daily living activities (bathing, dressing, mobility, community access) and who cannot return to work. Can fund assistive technology, home modifications, adaptive equipment, and skills training. HD's progressive nature makes many veterans eligible.", "Link to Resource": "https://www.va.gov/careers-employment/vocational-rehabilitation/programs/independent-living/", Notes: "Apply with VA Form 28-1900 | Contact your nearest VA Regional Office or VetSuccess counselor" },
  { Resource: "Aid & Attendance Benefit", Category: "Financial & Legal", Location: "National", Tags: "Veterans Only, Veterans, Financial & Legal, In Home Assistance & Care", Description: "Enhanced pension for veterans needing help with daily living activities.", "Link to Resource": "https://www.va.gov/pension/aid-attendance-housebound/", Notes: "" },
  { Resource: "Veteran's Pension", Category: "Financial & Legal", Location: "National", Tags: "Veterans Only, Veterans, Financial & Legal", Description: "Income-based pension for wartime veterans with limited income and disabilities.", "Link to Resource": "https://www.va.gov/pension/eligibility/", Notes: "" },
  { Resource: "Veteran Directed Care (VDC)", Category: "In Home Assistance & Care", Location: "National", Tags: "Veterans Only, Veterans, In Home Assistance & Care", Description: "Consumer-directed model allowing veterans to choose their own home and community-based services and workers.", "Link to Resource": "https://www.va.gov/GERIATRICS/pages/Veteran_Directed_Care.asp", Notes: "" },
  { Resource: "Fiduciary Program", Category: "Financial & Legal", Location: "National", Tags: "Veterans Only, Veterans, Financial & Legal", Description: "If a veteran needs help managing VA benefits due to cognitive decline — the VA can appoint a fiduciary. 888-407-0144.", "Link to Resource": "https://www.benefits.va.gov/fiduciary/beneficiary.asp", Notes: "" },
  { Resource: "Beneficiary Travel Program", Category: "Transportation", Location: "Richmond", Tags: "Veterans Only, Veterans, Financial & Legal", Description: "Transportation reimbursement or coordination for eligible veterans — SC rating or income-based. Medical justification required if unable to drive.", "Link to Resource": "", Notes: "Richmond VA Travel Office: 804-675-5803 | Eligibility: 30-100% SC | VA Pension | Income-based" },
  { Resource: "Project Lifesaver", Category: "In Home Assistance & Care", Location: "National", Tags: "Veterans Only, Veterans, In Home Assistance & Care, Caregiver Support", Description: "Free GPS bracelet for veterans with neurological conditions at elopement/wandering risk. Law enforcement can locate within minutes.", "Link to Resource": "https://projectlifesaver.org/about-us/where-we-are/", Notes: "" },
  { Resource: "Resource Guide for HD Veterans", Category: "Support Groups & Organizations", Location: "National", Tags: "Veterans Only, Veterans, Caregiver Support", Description: "Compiled resource guide for veterans with HD and their caregivers — VA benefits, caregiver programs, HD-specific services.", "Link to Resource": "https://docs.google.com/document/d/1phEunh88tMCSgjUJLJMT5TaGQHB8TVYm/edit?rtpof=true", Notes: "" },
  { Resource: "Virginia DSS — Find an Adult Day Center", Description: "Official Virginia Department of Social Services search tool to find licensed adult day centers near you across the entire state. Filter by county and city.", "Link to Resource": "https://www.dss.virginia.gov/facility/search/adc.cgi?rm=Search", Notes: "Search by county to find licensed centers near you", Location: "Virginia", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Circle Center Adult Day Services — Richmond", Description: "Licensed adult day center operating since 1976 specializing in Alzheimer's, Parkinson's, stroke, and other neurological conditions. On-site OT, PT, and speech therapy. Capacity 130. Staff ratio 1:6. Meals and transportation coordination included.", "Link to Resource": "https://circlecenterva.org/", Notes: "4900 W Marshall St, Richmond VA 23230 | Contact: 804-355-5717 | Jay Burkhardt, Director of Social Work", Location: "Richmond", Category: "Adult Day Programs", Tags: "Caregiver Support, Symptom Management" },
  { Resource: "South Richmond Adult Day Center", Description: "Adult day care center serving Richmond area. Specializes in older adults with Alzheimer's and dementia. Noted as most economical adult day care facility in the Richmond area. Engaging activities, health monitoring, and caregiver respite.", "Link to Resource": "https://southrichmondadc.org/", Notes: "801 Prince Hall Dr, Richmond, VA 23224", Location: "Richmond", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Insight Memory Care Center — Northern Virginia", Description: "Only dementia-specific adult day health center in the DC metro area. Programs for all stages from early MCI to late-stage. Licensed by Virginia Department of Health. Mon–Fri 7:30am–5:30pm. Also offers Reconnections early-stage program in Fairfax, Sterling, and Alexandria.", "Link to Resource": "https://www.insightmcc.org/day-programs/day-programs.html", Notes: "Multiple Northern VA locations — Fairfax, Sterling, Alexandria", Location: "Northern Virginia", Category: "Adult Day Programs", Tags: "Caregiver Support, Mental Health Support" },
  { Resource: "Adult Care Center of Roanoke Valley", Description: "Safe and compassionate adult day care for dependent adults in the Roanoke region. Serves individuals with Alzheimer's, dementia, and other neurological conditions. Structured activities, physical, medical, and mental care dimensions.", "Link to Resource": "https://www.accrv.org/", Notes: "Roanoke, VA | Call for address and hours", Location: "Roanoke", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Eggleston Services — Day Support Hampton Roads", Description: "Day support services for adults with disabilities in Norfolk and Virginia Beach. Structured group and individualized programming including community outings, recreational wellness, cultural experiences, and volunteer opportunities.", "Link to Resource": "https://www.egglestonservices.org/support-services/community-based-day-services/", Notes: "Serves Norfolk, Virginia Beach, and surrounding Hampton Roads area", Location: "Hampton Roads", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Wall Residences — Day Support Programs", Description: "Day support programs for adults with disabilities at Wall Star Centers across Virginia. Locations in Richmond, Hampton Roads, Northern Virginia, Roanoke, Lynchburg, Charlottesville, and more. Community engagement, skill building, and peer socialization.", "Link to Resource": "https://www.wallresidences.com/day-support/", Notes: "Multiple locations statewide — contact for nearest center", Location: "Multiple locations", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Dominion Care — Group Day Services", Description: "Group day services and independent living support for adults with disabilities. Locations in Roanoke, Richmond, Fredericksburg, Fairfax, and Norfolk. Center-based activities and in-home supports available.", "Link to Resource": "https://dominion.care/services/intellectual-and-developmental-disabilities-services/", Notes: "Roanoke: (540) 798-5314 | Multiple locations statewide", Location: "Multiple locations", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Chimes Virginia — Adult Day Services", Description: "Day support for adults with intellectual and developmental disabilities in Northern Virginia. Fairfax County facility plus community sites. Enrichment activities, skill building, volunteer opportunities, and community participation.", "Link to Resource": "https://disabilitynavigator.org/program/39115/adult-day-services-center-and-community-based", Notes: "Fairfax County, Northern Virginia", Location: "Northern Virginia", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Sheltering Arms — Club Rec Adult Day Program", Description: "Supervised day recreation program for adults with disability or physical limitation including neurological conditions such as Parkinson's, stroke, TBI, spinal cord injury, MS, and limb loss — directly relevant to HD. Mon–Thu 8am–4:30pm, structured programming 9am–3pm. $40/day; sliding scale ($10–$20) with financial assistance application. Community outings, fitness, crafts, social activities.", "Link to Resource": "https://www.shelteringarms.com/", Notes: "2805 West Broad St, Richmond VA 23230 | Phone: (804) 764-5275 | Not covered by insurance — cash pay | Transportation not provided; many members use GRTC CARE or Senior Connections", Location: "Richmond", Category: "Adult Day Programs", Tags: "Caregiver Support, Symptom Management" },
  { Resource: "Sheltering Arms — NeuroFit Exercise Recovery Program", Description: "Neurological exercise recovery program for individuals with Parkinson's, stroke, TBI, spinal cord injury, MS, and muscular dystrophy — highly applicable to HD motor and physical symptoms. Uses robotic treadmill, exoskeletons, functional electrical stimulation, and individualized exercise programming. Available at Bon Air, Hanover, and Laburnum locations.", "Link to Resource": "https://www.shelteringarms.com/neurofit/", Notes: "Phone: (804) 764-5275 | Requires PT evaluation at Sheltering Arms Institute before robotic device use | Bon Air location also offers NeuroFit Aquatics", Location: "Richmond", Category: "Adult Day Programs", Tags: "Symptom Management, Caregiver Support" },
  { Resource: "Goodwill of Central & Coastal Virginia — Disability Services", Description: "Supported employment, job training, and career development for individuals with disabilities across Richmond and Hampton Roads. Helps people with disabilities find and maintain competitive employment. May accept individuals with HD depending on stage and goals. 4 Community Employment Centers.", "Link to Resource": "https://goodwillvirginia.org/", Notes: "Richmond: (804) 745-6300 | Coastal VA (Hampton Roads): (757) 248-9405 | Serves central and coastal Virginia", Location: "Multiple locations", Category: "Adult Day Programs", Tags: "Financial & Legal, Caregiver Support" },
  { Resource: "Goodwill Industries of the Valleys — Day Support & Employment", Description: "Job training, supported employment, and community engagement programs for adults with disabilities in Roanoke, Lynchburg, and surrounding southwest Virginia. Free Excel Center high school diploma program also available.", "Link to Resource": "https://www.goodwillvalleys.com/adult-services/", Notes: "Serves Roanoke, Lynchburg, New River Valley, and surrounding areas | Free programs for eligible individuals", Location: "Roanoke", Category: "Adult Day Programs", Tags: "Financial & Legal, Caregiver Support" },
  { Resource: "Virginia DMAS — Medicaid NEMT (ModivCare)", Description: "Fee-for-service Medicaid members can get free rides to medical appointments, day support programs, and supported employment through ModivCare (formerly LogistiCare). Includes wheelchair vans, sedans, stretcher vehicles, volunteer drivers, and gas reimbursement for family/friends who drive you.", "Link to Resource": "https://www.dmas.virginia.gov/for-members/benefits-and-services/transportation-services/", Notes: "Call 24/7 to schedule: contact number on your Medicaid member card | Schedule at least 2–3 business days in advance", Location: "Virginia", Category: "Transportation", Tags: "Financial & Legal" },
  { Resource: "HRT Paratransit — Hampton Roads", Description: "ADA paratransit service for people with disabilities who cannot use fixed-route buses in Hampton Roads. Serves Chesapeake, Hampton, Newport News, Norfolk, Portsmouth, Suffolk, and Virginia Beach. $3.50/trip. Personal care attendants ride free.", "Link to Resource": "https://gohrt.com/paratransit/", Notes: "Apply: call ADARIDE (877) 232-7433 or visit adaride.com | Reservations: (757) 455-8010 | Schedule 1–7 days in advance", Location: "Hampton Roads", Category: "Transportation", Tags: "" },
  { Resource: "JAUNT — Charlottesville Area Paratransit", Description: "ADA paratransit and rural demand-response service for Charlottesville and surrounding counties (Albemarle, Buckingham, Fluvanna, Louisa, Greene, Nelson). Currently fare-free. Curb-to-curb service.", "Link to Resource": "https://www.jauntonline.org/", Notes: "Reservations: (434) 296-3184 | Mon–Fri 8:30am–5pm | Schedule at least 1 day in advance | Trips currently fare-free", Location: "Charlottesville", Category: "Transportation", Tags: "" },
  { Resource: "PATH — Partnership for Accessible Transportation (Charlottesville)", Description: "Free transportation coordination service for older adults and people with disabilities in Charlottesville and surrounding counties. Connects you with all available transit options and helps schedule rides. Interpreter services available.", "Link to Resource": "https://pathva.org/", Notes: "Call toll-free: 888-879-7379 | Serves Charlottesville, Albemarle, Greene, Fluvanna, Louisa, and Nelson counties", Location: "Charlottesville", Category: "Transportation", Tags: "Caregiver Support" },
  { Resource: "MetroAccess — Northern Virginia Paratransit", Description: "Regional ADA paratransit service for people with disabilities in Northern Virginia who cannot use Metro or local buses. Door-to-door shared-ride service throughout Fairfax, Arlington, and Alexandria areas. Fares up to $4.50/trip.", "Link to Resource": "https://www.wmata.com/", Notes: "Apply: (202) 962-2700 | Schedule: (301) 562-5360 | Schedule 1–7 days in advance | Serves Northern VA within ¾ mile of Metro/bus routes", Location: "Northern Virginia", Category: "Transportation", Tags: "" },
  { Resource: "SeniorNavigator — Transportation Finder", Description: "Statewide database of transportation services for seniors and people with disabilities in Virginia. Search by location to find local transit options, paratransit, volunteer driver programs, and medical transport.", "Link to Resource": "https://seniornavigator.org/taxonomy/menu-zones/non-emergency-medical-transportation-0", Notes: "Search by city or county to find local options across Virginia", Location: "Virginia", Category: "Transportation", Tags: "" },
  { Resource: "Sherah — Personal Assistant Service", Description: "App-based personal assistant service connecting families with vetted local assistants for errands, appointments, home coordination, caregiver support tasks, and more. Particularly useful for HD caregivers who need an extra set of hands. Assistants include nurses, counselors, and other professionals. Average ~$200/month.", "Link to Resource": "https://www.mysherah.com/", Notes: "In-person in Richmond, Charlottesville, and Northern Virginia | Virtual support available nationwide | Family plan includes logins for aging parents and caregivers | Contact: info@mysherah.com", Location: "Multiple locations", Category: "In Home Assistance & Care", Tags: "Caregiver Support" },
  { Resource: "Meals on Wheels America — Find Local Provider", Description: "Enter your zip code to find your local Meals on Wheels provider anywhere in Virginia. Home-delivered nutritious meals for homebound individuals with disabilities or chronic conditions. Many local programs operate on sliding scale fees or are free.", "Link to Resource": "https://www.mealsonwheelsamerica.org/find-meals-and-services/", Notes: "Search by zip code to find your nearest provider statewide", Location: "Virginia", Category: "Food & Nutrition", Tags: "In Home Assistance & Care, Caregiver Support" },
  { Resource: "Mom's Meals — Medically Tailored Home-Delivered Meals", Description: "Home-delivered medically tailored meals for Medicaid and Medicare Advantage members — may be free or low-cost through your health plan. 9 condition-specific menus including pureed options (critical for HD swallowing difficulties), high-protein, and neurological support diets. Also available for direct purchase at ~$7.99/meal.", "Link to Resource": "https://www.momsmeals.com/our-food-programs/how-to-qualify/virginia/", Notes: " May be covered by Medicaid or Medicare Advantage — contact your health plan or care manager first | Also available via Virginia CCC Plus Waiver | Pureed menu available for HD swallowing difficulties", Location: "National", Category: "Food & Nutrition", Tags: "In Home Assistance & Care, Financial & Legal" },
  { Resource: "LOA Meals on Wheels — Roanoke Region", Description: "Home-delivered meals program serving Roanoke, Salem, and Alleghany, Botetourt, Craig, and Roanoke counties. Serves 500 recipients daily. Also offers Farm Market Fresh produce vouchers ($50) for eligible seniors at local farmers markets June–November.", "Link to Resource": "https://www.loaa.org/our-services/nutrition/", Notes: "Call (540) 345-0451 to apply | Age 60+ and homebound to qualify | Spouses and disabled dependents of any age may also qualify", Location: "Roanoke", Category: "Food & Nutrition", Tags: "In Home Assistance & Care, Caregiver Support" },
  { Resource: "Meals on Wheels of Charlottesville / Albemarle", Description: "Hot, nutritious home-delivered meals and wellness checks for homebound individuals in Charlottesville and Albemarle County. Serving since 1977. Meals tailored to dietary needs under registered dietitian guidance.", "Link to Resource": "https://www.cvillemeals.org/", Notes: "Serves Charlottesville and Albemarle County", Location: "Charlottesville", Category: "Food & Nutrition", Tags: "In Home Assistance & Care, Caregiver Support" },
  { Resource: "Meals on Wheels of Virginia Beach", Description: "Home-delivered hot, healthy meals and safety checks for homebound individuals in Virginia Beach. Operating since 1974.", "Link to Resource": "https://mealsonwheelsvb.org/", Notes: "Serves Virginia Beach", Location: "Hampton Roads", Category: "Food & Nutrition", Tags: "In Home Assistance & Care, Caregiver Support" },
  { Resource: "Meals on Wheels of Chesapeake", Description: "Home-delivered meals and food assistance for homebound individuals in Chesapeake. Also provides SNAP enrollment assistance — 3 out of 5 eligible seniors do not apply for SNAP benefits they qualify for.", "Link to Resource": "https://mealsonwheelschesapeake.com/get-meals/", Notes: "Call 757-382-2000 for food assistance, Medicare, and Medicaid programs | Serves Chesapeake", Location: "Hampton Roads", Category: "Food & Nutrition", Tags: "In Home Assistance & Care, Financial & Legal" },
  { Resource: "Williamsburg Area Meals on Wheels", Description: "Home-delivered nutritious meals for homebound individuals in Williamsburg and Virginia Beach area.", "Link to Resource": "https://www.williamsburgmealsonwheels.com/", Notes: "Serves Williamsburg and Virginia Beach areas", Location: "Hampton Roads", Category: "Food & Nutrition", Tags: "In Home Assistance & Care, Caregiver Support" },
  { Resource: "Meals on Wheels of Arlington", Description: "Home-delivered meals to homebound individuals in Arlington, Virginia. Operating since 1971.", "Link to Resource": "https://mealsonwheelsarlington.com/", Notes: "Serves Arlington County", Location: "Northern Virginia", Category: "Food & Nutrition", Tags: "In Home Assistance & Care, Caregiver Support" },
  { Resource: "Senior Farmers Market Nutrition Program (SFMNP) — Virginia", Description: "Federal and state program providing $50 in vouchers to eligible low-income seniors (60+) to purchase fresh produce at participating Virginia farmers markets June–November. Administered by Virginia DARS.", "Link to Resource": "https://www.dars.virginia.gov/", Notes: "Contact your local Area Agency on Aging to apply | Income limit ~$2,413/month | Available statewide at participating farmers markets", Location: "Virginia", Category: "Food & Nutrition", Tags: "Financial & Legal" },
  { Resource: "Medicare DME Supplier Finder — Medicare.gov", Description: "Official Medicare tool to find enrolled DME suppliers near you by zip code. Medicare Part B covers medically necessary equipment including wheelchairs, hospital beds, patient lifts, oxygen equipment, CPAP machines, and commode chairs — you pay 20% after the Part B deductible with a doctor's prescription.", "Link to Resource": "https://www.medicare.gov/medical-equipment-suppliers/", Notes: " Medicare covers 80% of approved DME costs | Requires doctor's prescription and Medicare-enrolled supplier | Ask supplier if they accept assignment before ordering", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Veterans Only, Financial & Legal" },
  { Resource: "Virginia Medicaid DME Coverage", Description: "Virginia Medicaid covers durable medical equipment (wheelchairs, hospital beds, patient lifts, adaptive equipment) when medically necessary and prescribed by a doctor. Coverage available through CCC Plus Waiver and standard Medicaid. Contact your Medicaid plan or local DSS office to determine eligibility.", "Link to Resource": "https://www.dmas.virginia.gov/for-providers/benefits-services-for-providers/long-term-care/services/durable-medical-equipment/", Notes: "Requires a prescription and medical necessity documentation | Must use Medicaid-approved supplier | Contact your local Dept. of Social Services or CCC Plus plan", Location: "Virginia", Category: "Adaptive Clothing & Medical Equipment", Tags: "Financial & Legal, In Home Assistance & Care" },
  { Resource: "The Wright Stuff — Adaptive Daily Living Aids", Description: "Online retailer specializing in adaptive utensils, weighted silverware, jar openers, dressing aids, button hooks, sock aids, zipper pulls, adaptive cups, and hundreds of daily living aids for people with tremors, weakness, or limited dexterity — all directly relevant to HD motor symptoms.", "Link to Resource": "https://www.thewrightstuff.com/", Notes: "Specialty ADL products not available elsewhere | Ships nationwide", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Symptom Management" },
  { Resource: "Silverts — Adaptive Clothing for Seniors & Disabilities", Description: "Wide range of adaptive clothing for people with limited mobility — open-back tops and pants, Velcro closures, side-zip pants, wheelchair-friendly styles, and adaptive footwear. Designed for ease of dressing with caregiver assistance.", "Link to Resource": "https://www.silverts.com/", Notes: "Ships nationwide | Also carries JLine Fashions for younger adults with disabilities", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Caregiver Support" },
  { Resource: "Dining with Dignity — Adaptive Silverware", Description: "Specialty adaptive silverware and cutlery for people with grip impairments — weighted, angled, and easy-grip designs to support independent eating despite HD motor symptoms.", "Link to Resource": "https://www.diningwithdignity.com/", Notes: "Weighted utensils recommended by HD occupational therapists to reduce tremor impact on eating", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Symptom Management, Food & Nutrition" },
  { Resource: "HD Reach — Adaptive Equipment Guide", Description: "HD Reach's dedicated adaptive equipment resource page — curated specifically for HD families. Covers mobility aids, eating equipment, communication devices, dressing aids, and home safety recommendations stage by stage.", "Link to Resource": "https://www.hdreach.org/living-well/adaptive-equipment.html", Notes: "Start here for HD-specific guidance before purchasing equipment | Always consult your HD OT for personalized recommendations", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Symptom Management, Caregiver Support" },
  { Resource: "GYENNO Spoon & Fork — Tremor-Canceling Utensils", Description: "Intelligent algorithm-based anti-tremor spoon and fork that offsets up to 85% of involuntary hand movement. Uses sensor technology to differentiate tremors from intentional movements. More affordable alternative to Liftware. Available on Amazon and major retailers.", "Link to Resource": "https://www.amazon.com/s?k=gyenno+spoon", Notes: "Rechargeable via USB | Medical-grade food-safe materials | Check Amazon for current pricing (~$100–$150)", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Symptom Management, Food & Nutrition" },
  { Resource: "Performance Health — Adaptive Equipment for HD & Parkinson's", Description: "Online retailer and resource hub with curated adaptive equipment for neurological conditions including HD-specific rollator and mobility aid guides, adaptive utensils, scoop plates, weighted cups, and dressing aids. Articles include HD-specific stage-by-stage mobility recommendations.", "Link to Resource": "https://www.performancehealth.com/articles/huntingtons-disease-mobility-aids-for-every-stage", Notes: "Shop at performancehealth.com | Includes HD-specific guidance on choosing the right rollator, walker, or wheelchair for each stage", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Symptom Management, Caregiver Support" },
  { Resource: "Tobii Dynavox — AAC Speech Generating Devices", Description: "Leading manufacturer of speech-generating devices (SGDs) for people who lose the ability to speak. As HD progresses, AAC devices become critical — Tobii Dynavox offers touchscreen, switch-access, and eye-tracking devices. May be covered by Medicare Part B or Medicaid as DME with a speech-language pathologist evaluation.", "Link to Resource": "https://www.tobiidynavox.com/", Notes: " May be covered by Medicare Part B or Medicaid as DME — requires SLP evaluation and prescription | Ask your HD SLP for a referral | VCU and Georgetown HD Centers can connect you with SLP services", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Symptom Management, Financial & Legal" },
  { Resource: "PRC-Saltillo — AAC Communication Devices", Description: "Major manufacturer of speech-generating devices (AAC) for adults losing the ability to speak due to neurological conditions including HD. Devices include NovaChat, Via Pro, and spelling-based systems. Offers local representatives, funding assistance, and training. May be covered by Medicare or Medicaid.", "Link to Resource": "https://prc-saltillo.com/", Notes: " Medicare Part B may cover AAC devices as DME with SLP prescription | Ask your HD speech-language pathologist for an AAC evaluation | Local PRC-Saltillo reps provide in-person device trials", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Symptom Management, Financial & Legal" },
  { Resource: "Rollator Walkers for HD — HDSA Recommendation", Description: "The HDSA and multiple clinical studies recommend four-wheeled rollator walkers as the safest mobility aid for people with HD. Rollators help with balance and chorea without the drawbacks of two-wheeled walkers or standard walkers. Available at medical supply stores, Amazon, and through Medicare DME coverage with a prescription.", "Link to Resource": "https://hopes.stanford.edu/mobility-devices-for-huntingtons-disease/", Notes: " Medicare Part B covers rollators and walkers with a doctor's prescription | Ask your HD PT which rollator model is best for your current stage | Avoid two-wheeled walkers — research shows more falls in HD patients", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Symptom Management, Financial & Legal" },
  { Resource: "Dycem Non-Slip Material — Mealtime & ADL Aid", Description: "Reusable non-slip mat material that grips both the table and plates/bowls to prevent sliding during meals — recommended by HD and Parkinson's OTs. Can also be used under cutting boards and other surfaces. Cut to any size. Available at medical supply stores and Amazon.", "Link to Resource": "https://www.amazon.com/s?k=dycem+non+slip+mat", Notes: "Widely recommended by HD occupational therapists | Inexpensive and reusable | Available at most medical supply stores", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Symptom Management, Food & Nutrition" },
  { Resource: "Ableware / Maddak — Adaptive Daily Living Products", Description: "Comprehensive line of adaptive ADL products including scoop dishes, plate guards, nosey cups, weighted mugs, built-up handle utensils, dressing sticks, button hooks, and reachers — all relevant to HD motor and dexterity challenges. Available through Amazon and medical supply stores.", "Link to Resource": "https://ableware.healthmobius.net/", Notes: "Search 'Maddak Ableware' on Amazon for individual product availability | Plate guards and scoop dishes are particularly recommended for HD eating difficulties", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Symptom Management, Food & Nutrition" },
  { Resource: "Amazon — Home Safety & Adaptive Equipment Finder", Description: "Amazon's home safety and assistive product category — the fastest way to find grab bars, shower chairs, toilet safety frames, bed rails, non-slip mats, door handle adapters, and hundreds of other home safety products. Read reviews from people with similar conditions before purchasing.", "Link to Resource": "https://www.amazon.com/s?k=home+safety+grab+bars+adaptive+equipment", Notes: "Search specifically for: grab bars, shower chairs, transfer benches, bed rails, toilet safety frames, door knob adapters, lever handle covers, non-slip bath mats", Location: "National", Category: "Home Accessibility, Safety & Assistive Technology", Tags: "Home Accessibility, Safety & Assistive Technology, Symptom Management" },
  { Resource: "Grab Bars & Bathroom Safety — National Safety Standards", Description: "Grab bars are among the most important safety investments for HD — installed in showers, tubs, and near toilets. ADA-compliant grab bars must be installed into wall studs or with proper anchors. A certified aging-in-place contractor or OT can advise on placement. Available at Home Depot, Lowes, and online retailers.", "Link to Resource": "https://www.amazon.com/s?k=grab+bars+bathroom+safety+ADA", Notes: "Must be installed into studs or with toggle bolts rated for 250+ lbs | Ask your HD OT for recommended placement before installation | Home Depot and Lowe's carry a wide selection", Location: "National", Category: "Home Accessibility, Safety & Assistive Technology", Tags: "Home Accessibility, Safety & Assistive Technology, Symptom Management" },
  { Resource: "Smart Home Technology for Neurological Conditions", Description: "Voice-controlled smart home devices (Amazon Echo, Google Home) allow hands-free control of lights, locks, thermostats, TV, and appliances — reducing fall risk from unnecessary movement. Particularly valuable as HD motor and cognitive symptoms progress. Many devices cost under $50.", "Link to Resource": "https://www.amazon.com/s?k=smart+home+voice+control+disability", Notes: "Start with Amazon Echo or Google Nest | Ask your HD OT or the VA Assistive Technology Program for a full home technology assessment | VA Assistive Technology can fund these for eligible veterans", Location: "National", Category: "Home Accessibility, Safety & Assistive Technology", Tags: "In Home Assistance & Care, Caregiver Support" },
  { Resource: "Personal Emergency Response Systems (PERS) — Medical Alert", Description: "Wearable medical alert buttons that summon help with one press — critical for HD patients living alone or at risk of falls. Modern systems include GPS tracking, fall detection, and two-way voice. Many are covered by Medicaid HCBS waivers. Options include Life Alert, Medical Guardian, Bay Alarm Medical, and others.", "Link to Resource": "https://www.medicare.gov/coverage/medical-alert-systems", Notes: "Virginia CCC Plus Waiver may cover PERS for eligible Medicaid members | Compare systems at consumer review sites | Look for fall detection and GPS features | Veterans: ask your VA social worker about coverage", Location: "National", Category: "Home Accessibility, Safety & Assistive Technology", Tags: "In Home Assistance & Care, Caregiver Support, Financial & Legal" },
  { Resource: "Bed Rails & Transfer Aids for HD", Description: "Adjustable bed rails, bed handles, and transfer boards help people with HD safely get in and out of bed independently or with caregiver assistance. Half-rails and grab handles attach without modifying the bed frame. Covered by Medicare Part B as DME with a prescription.", "Link to Resource": "https://www.amazon.com/s?k=adjustable+bed+rail+safety+senior", Notes: " Medicare Part B may cover bed rails as DME with doctor's prescription | Ask your HD OT which style is appropriate for current stage | Also available at Walmart, Target, and medical supply stores", Location: "National", Category: "Home Accessibility, Safety & Assistive Technology", Tags: "Symptom Management, Financial & Legal, Caregiver Support" },
  { Resource: "Shower Chairs, Transfer Benches & Bath Safety", Description: "Shower chairs, tub transfer benches, and handheld shower heads are essential as HD motor symptoms progress — dramatically reducing fall risk during bathing. Available in standard and bariatric sizes. Medicare Part B may cover shower chairs as DME when prescribed by a physician.", "Link to Resource": "https://www.amazon.com/s?k=shower+chair+transfer+bench+disability", Notes: " Medicare Part B may cover shower chairs and transfer benches as DME with prescription | Add a handheld shower head for maximum flexibility | Ask your HD OT for a bathroom safety assessment first", Location: "National", Category: "Home Accessibility, Safety & Assistive Technology", Tags: "Symptom Management, Financial & Legal, Caregiver Support" },
  { Resource: "Door Hardware Adaptations — Lever Handles & Easy-Open Knobs", Description: "Replacing round door knobs with lever handles is one of the easiest and most impactful home modifications for HD — lever handles require no grip or wrist rotation. Adapters can be installed over existing knobs without full replacement. Available at hardware stores for ~$10–$40.", "Link to Resource": "https://www.amazon.com/s?k=lever+door+handle+adapter+disability", Notes: "Lever handle adapters install in minutes over existing knobs | Full lever handle replacements available at Home Depot and Lowe's | Also consider loop handles for cabinet doors", Location: "National", Category: "Home Accessibility, Safety & Assistive Technology", Tags: "Symptom Management, Home Accessibility, Safety & Assistive Technology" },
  { Resource: "Huntington's Disease News — Adaptive Devices Guide", Description: "Comprehensive HD-specific guide to adaptive devices and home modifications covering all symptom areas: mobility, communication, eating, bathing, seating, dressing, and home safety. Stage-by-stage recommendations written for HD families and caregivers.", "Link to Resource": "https://huntingtonsdiseasenews.com/adaptive-devices-for-huntingtons-disease/", Notes: "Excellent starting point for understanding which devices are most relevant at each HD stage | Share with your HD OT before your next appointment", Location: "National", Category: "Home Accessibility, Safety & Assistive Technology", Tags: "Symptom Management, Caregiver Support" },

  // ── TRANSPORTATION (additional Richmond/regional) ─────────────────────
  { Resource: "Hanover DASH — Accessible Transit", Description: "Accessible transportation service for Hanover County residents. Available for medical appointments and general transportation needs.", "Link to Resource": "https://www.hanovercounty.gov/", Notes: "Phone: 804-365-3274 | Email: HanoverDASH@hanovercounty.gov", Location: "Richmond", Category: "Transportation", Tags: "Caregiver Support" },
  { Resource: "Chesterfield County Mobility Services", Description: "Accessible transportation services for Chesterfield County residents with disabilities or mobility limitations.", "Link to Resource": "https://www.chesterfield.gov/", Notes: "Contact Chesterfield County for eligibility and scheduling", Location: "Richmond", Category: "Transportation", Tags: "" },
  { Resource: "Roundtrip — Medical Transportation Coordination", Description: "Technology platform that coordinates non-emergency medical transportation for patients and health systems. Used by many Virginia health plans to arrange Medicaid transportation.", "Link to Resource": "https://www.roundtripcare.com/", Notes: "877-396-8080 | May be used by your Medicaid health plan for appointment transportation", Location: "Virginia", Category: "Transportation", Tags: "Financial & Legal" },
  { Resource: "Shepherd's Center of Richmond — Transportation", Description: "Transportation services for older adults and people with disabilities in the Richmond area through the Shepherd's Center network.", "Link to Resource": "https://virginianavigator.org/node/22715", Notes: "804-355-7282 | Serves Richmond area older adults", Location: "Richmond", Category: "Transportation", Tags: "Caregiver Support" },
  { Resource: "Piedmont Senior Resources AAA — Medical Transportation", Description: "Medical transportation for residents of Amelia, Buckingham, Charlotte, Cumberland, Lunenburg, Nottoway, and Prince Edward counties — including rides to Richmond VAMC and prescription pickups.", "Link to Resource": "https://www.psraaa.org/", Notes: "Phone: 866-392-8432 | Email: medrides@psraaa.org | Serves southside/central Virginia counties", Location: "Multiple locations", Category: "Transportation", Tags: "Caregiver Support" },

  // ── IN HOME ASSISTANCE & CARE ─────────────────────────────────────────
  { Resource: "Seniors Helping Seniors — Richmond", Description: "In-home companion and assistance service staffed by active seniors helping other seniors. Services include companionship, light housekeeping, cooking, shopping, pet care, errand running, and escort to appointments. Operates in Midlothian, Bon Air, Chester, Glen Allen, Short Pump, Henrico, Richmond, and Mechanicsville.", "Link to Resource": "https://www.seniorshelpingseniors.com/", Notes: "804-921-4280 | lurene.reck@shsgreaterrichmond.com | Peer model — active seniors helping seniors", Location: "Richmond", Category: "In Home Assistance & Care", Tags: "Caregiver Support" },
  { Resource: "Home Organization & Decluttering Services — Richmond Area", Description: "Professional home organizers and decluttering specialists in the Richmond area can help HD families manage complex home environments, downsize, or prepare a home for a move to care. Useful when cognitive and motor symptoms make home management overwhelming for caregivers.", "Link to Resource": "https://www.napo.net/", Notes: "Richmond-area providers include: Abundance Organizing (804-212-2160), Brilliant Transitions (804-402-6888), Compass Home Solutions (804-647-3718), Less Is More Interiors (804-837-2402), Life Well Managed (804-263-3186), Space Matters LLC (804-355-7330), Wayforth (804-993-4475)", Location: "Richmond", Category: "In Home Assistance & Care", Tags: "Caregiver Support" },

  // ── FINANCIAL & LEGAL ─────────────────────────────────────────────────
  { Resource: "GoodRx — Prescription Discount Card", Description: "Free prescription discount card and app that can reduce medication costs by up to 80% at most pharmacies. Helpful for HD medications not covered by insurance or with high co-pays. Compare prices at pharmacies near you.", "Link to Resource": "https://www.goodrx.com/", Notes: "Free to use — no enrollment required | Works at most major pharmacy chains | Can be used alongside Medicare Part D in some cases", Location: "National", Category: "Financial & Legal", Tags: "" },
  { Resource: "Lifeline — Affordable Connectivity Program", Description: "Federal program that lowers the monthly cost of phone or internet service for eligible low-income households. Eligibility includes Medicaid, SNAP, SSI, Section 8, and Veterans Pension recipients. Essential for HD families who rely on telehealth appointments.", "Link to Resource": "https://www.lifelinesupport.org/", Notes: "877-959-1748 | Medicaid, SNAP, SSI, or Veterans Pension recipients likely qualify | Reduces monthly phone/internet bill", Location: "National", Category: "Financial & Legal", Tags: "" },
  { Resource: "Dominion Energy Assistance Programs", Description: "Multiple assistance programs for Dominion Energy customers struggling with electricity bills: Payment Extensions, Budget Billing, Payment Plans (up to 6 months), EnergyShare (year-round hardship assistance), and PIPP (income-based payment plan). Also offers a Serious Medical Condition form for those requiring electricity for medical equipment.", "Link to Resource": "https://www.dominionenergy.com/", Notes: "1-866-366-4357 | Serious Medical Condition form available if electricity required for HD medical equipment (DEMedical@domenergy.com)", Location: "Virginia", Category: "Financial & Legal", Tags: "Caregiver Support" },
  { Resource: "Disability Law Center of Virginia", Description: "Free legal advocacy for people with disabilities in Virginia on issues including rights violations, discrimination, abuse, neglect, and access to services.", "Link to Resource": "https://www.dlcv.org/", Notes: "804-225-2042 | info@dlcv.org | Free to eligible individuals with disabilities in Virginia", Location: "Virginia", Category: "Financial & Legal", Tags: "" },
  { Resource: "Virginia Poverty Law Center", Description: "Free legal assistance for low-income Virginians on a range of civil legal issues including benefits, housing, and disability rights.", "Link to Resource": "https://www.vplc.org/", Notes: "804-782-9430 | 866-534-5243", Location: "Virginia", Category: "Financial & Legal", Tags: "" },

  // ── FOOD & NUTRITION (additional Richmond) ────────────────────────────
  { Resource: "LAMB's Basket Food Pantry — Henrico", Description: "Food pantry open Tuesdays and Thursdays 10am–12pm. Located at 8419 Oakview Avenue, Henrico VA 23228.", "Link to Resource": "", Notes: "804-565-8007 | lbfoodpantry@gmail.com | Tues & Thurs 10am–12pm", Location: "Richmond", Category: "Food & Nutrition", Tags: "" },
  { Resource: "Dignity Food Pantry — Discovery United Methodist Church", Description: "Food pantry serving Richmond area residents. Open 1st and 3rd Tuesdays from 4:30–6:00pm.", "Link to Resource": "", Notes: "804-360-4442 | 1st and 3rd Tuesdays 4:30–6:00pm", Location: "Richmond", Category: "Food & Nutrition", Tags: "" },
  { Resource: "Feeding America — Find Your Local Food Bank", Description: "National food bank network locator — find your nearest food bank anywhere in Virginia. Connects families in food insecurity with local pantries, meal programs, and emergency food assistance.", "Link to Resource": "https://www.feedingamerica.org/find-your-local-foodbank", Notes: "Search by zip code to find food banks and pantries across all of Virginia", Location: "Virginia", Category: "Food & Nutrition", Tags: "" },

  // ── SUPPORT GROUPS & ORGANIZATIONS ───────────────────────────────────
  { Resource: "PMD Alliance — Parkinson & Movement Disorder Alliance", Description: "National organization for all movement disorders including HD — support groups, education, virtual programs, and caregiver resources. Offers Real Talk care partner discussion groups and state-by-state support group listings.", "Link to Resource": "https://pmdalliance.org/", Notes: "Virtual Real Talk Care Partner Group: 1st & 3rd Thursdays 4pm EST | Lists support groups by state", Location: "National", Category: "Support Groups & Organizations", Tags: "Caregiver Support, Mental Health Support" },

  // ── MENTAL HEALTH SUPPORT ─────────────────────────────────────────────
  { Resource: "Virginia Regional Crisis Lines", Description: "Virginia's regional crisis call centers — call for immediate mental health crisis support. Each region has its own number. Staffed 24/7.", "Link to Resource": "https://www.dbhds.virginia.gov/individuals-and-families/crisis-services/", Notes: "Region 1 (SW VA): 434-230-9704 | Region 2 (NoVA): 703-527-4077 | Region 3 (Central): 800-500-7019 | Region 4 (Richmond): 804-223-5241 | Region 5 (Hampton Roads): 757-656-7755 | Also: 988 Suicide & Crisis Lifeline", Location: "Virginia", Category: "Mental Health Support", Tags: "Caregiver Support" },
  { Resource: "SAGE National LGBTQ+ Elder Hotline", Description: "Free, confidential hotline connecting LGBTQ+ older adults and their caregivers with friendly, supportive responders. HD can affect people of all backgrounds, and LGBTQ+ elders often face additional isolation.", "Link to Resource": "https://www.sageusa.org/", Notes: "877-360-5428 | Free and confidential | Available to LGBTQ+ elders and those who care for them", Location: "National", Category: "Mental Health Support", Tags: "Caregiver Support" },
  { Resource: "Mental Health America of Virginia Warm Line", Description: "Non-crisis emotional support warm line for Virginians. Staffed by peers with lived mental health experience. Available Mon–Fri 9am–9pm and weekends/holidays 5–9pm.", "Link to Resource": "https://mentalhealthvirginia.org/", Notes: "866-400-6428 | Mon–Fri 9am–9pm | Sat/Sun/Holidays 5–9pm | Non-crisis peer support", Location: "Virginia", Category: "Mental Health Support", Tags: "Caregiver Support" },
  { Resource: "Vets 4 Warriors — Veteran Peer Support Line", Description: "Free, confidential peer support line staffed by veterans for veterans and their families — available 24/7. Peer support model means you speak with someone who truly understands military life.", "Link to Resource": "https://vets4warriors.com/", Notes: "855-838-8255 | Available 24/7 | Peer support by veterans for veterans | Also supports family members", Location: "National", Category: "Mental Health Support", Tags: "Veterans Only, Veterans, Mental Health Support" },

  // ── VETERANS ─────────────────────────────────────────────────────────
  { Resource: "Bereavement Counseling", Description: "Free bereavement and grief counseling for family members of veterans who died while on active duty or from a service-connected condition. Available through VA Vet Centers. No enrollment in VA healthcare required.", "Link to Resource": "https://www.va.gov/burials-memorials/bereavement-counseling/", Notes: "Contact your nearest Vet Center: 1-877-927-8387 | No enrollment required | Available to surviving family members", Location: "National", Category: "Mental Health Support", Tags: "Veterans Only, Veterans, Mental Health Support, Caregiver Support" },
  { Resource: "Service Dogs & Companion Animals Program", Description: "VA provides veterinary benefits (prescriptions, medical care, equipment, and handler training) for guide, hearing, and mobility service dogs for eligible veterans. VA does not provide the dog itself but covers ongoing care once a VA provider certifies the dog as essential to the veteran's treatment plan.", "Link to Resource": "https://www.va.gov/health-care/about-va-health-benefits/vision-care/blind-low-vision-rehab-services/", Notes: "Requires VA provider approval stating dog is essential to treatment | Covers vet benefits for approved service dogs | Contact VA social worker to start process", Location: "National", Category: "In Home Assistance & Care", Tags: "Veterans Only, Veterans, Mental Health Support, Caregiver Support" },
  { Resource: "Fisher House — Richmond VAMC Lodging", Description: "Free lodging on Richmond VAMC's campus for caregivers of admitted veterans. Up to 21 suites with private bedrooms and bathrooms plus shared kitchen, laundry, and living areas. Available when caregivers need bedside training or emotional support during a veteran's hospital stay.", "Link to Resource": "https://www.fisherhouse.org/", Notes: "Ext: 6601 or 6639 at Richmond VAMC | Referral from VA Social Worker required | For caregivers of admitted veterans only", Location: "Richmond", Category: "In Home Assistance & Care", Tags: "Veterans Only, Veterans, Caregiver Support" },
  { Resource: "The Doorways — Richmond Medical Lodging", Description: "Non-profit providing free or low-cost lodging in Richmond for individuals and families traveling for medical treatment far from home. Available to HD patients and families coming to Richmond-area clinics.", "Link to Resource": "https://thedoorways.org/", Notes: "804-828-6901 | 612 East Marshall Street, Richmond VA 23219 | For patients/families traveling to Richmond for medical care", Location: "Richmond", Category: "In Home Assistance & Care", Tags: "Caregiver Support" },
  { Resource: "FREE Foundation of Virginia — Medical Equipment Donation", Description: "Accepts donations of used medical equipment and redistributes it to people in need at little or no cost. Located in Richmond — good for donating HD equipment no longer needed or acquiring equipment on a limited budget.", "Link to Resource": "https://www.free-foundation.org/", Notes: "6301 Midlothian Turnpike, Richmond VA 23225 | 804-920-9828 | richmond@free-foundation.org", Location: "Richmond", Category: "Adaptive Clothing & Medical Equipment", Tags: "Financial & Legal" },

  // ── HOME MODIFICATION SPECIALISTS (advanced treatments & driving) ──────
  { Resource: "Driver Rehabilitation Programs — Virginia", Description: "Certified Driver Rehabilitation Specialists (CDRS) evaluate whether HD patients can continue driving safely and prescribe adaptive equipment. Virginia has multiple certified programs. As HD progresses, a formal driving evaluation is critical — stopping driving is one of the most important safety decisions. A CDRS evaluation is also required before installing adaptive vehicle equipment.", "Link to Resource": "https://www.dmv.virginia.gov/sites/default/files/forms/cdrslist.pdf", Notes: "Virginia DMV CDRS list: dmv.virginia.gov | DriveAbility Winchester: 540-536-1180 | Driver Rehabilitation Center of Excellence (Chantilly) | Jake McKinney Driver Rehab Program (Williamsburg & Hampton) | Talk to your HD neurologist or OT for a referral", Location: "Virginia", Category: "Vehicle Modification", Tags: "Symptom Management" },
  { Resource: "Deep Brain Stimulation (DBS) — Information Resource", Description: "DBS is a neurological surgical option for some movement disorders — while not currently approved as a primary HD treatment, it is used at some HD centers experimentally and is standard of care for HD-related tremor and dyskinesias in select cases. Essential for HD families to understand options. VCU and Georgetown HD Centers can discuss eligibility.", "Link to Resource": "https://www.parkinson.org/understanding-parkinsons/treatment/surgical-treatment-options/deep-brain-stimulation", Notes: "Discuss with your HD neurologist at VCU or Georgetown | CVHCS utilizes Boston Scientific (DBSandMe) and Medtronic DBS systems | Not standard HD treatment but may be applicable in select cases", Location: "National", Category: "Symptom Management", Tags: "" },
  { Resource: "Focused Ultrasound Foundation", Description: "Incisionless treatment option for tremor and some movement disorder symptoms using ultrasound beams guided by MRI. Relevant for HD patients with prominent tremor. VCU Health offers focused ultrasound. Discuss eligibility with your HD neurologist.", "Link to Resource": "https://www.fusfoundation.org/", Notes: "VCU Health offers focused ultrasound — ask your HD neurologist if you may be a candidate | Not appropriate for all HD patients", Location: "National", Category: "Symptom Management", Tags: "" },

  // ── CATEGORY ISSUES TO FIX ───────────────────────────────────────────
  // The 5 HD Clinics with blank category need to be fixed separately

  // ── SUPPORT GROUPS & ORGANIZATIONS (missing key resources) ───────────
  { Resource: "HDSA Locate Resources Tool", Description: "HDSA's official tool to find HD support groups, social workers, Centers of Excellence, and local resources near you anywhere in Virginia. The most comprehensive HD-specific locator available.", "Link to Resource": "https://hdsa.org/about-hdsa/locate-resources/", Notes: "Search by zip code | Updates regularly as new resources are added", Location: "National", Category: "Support Groups & Organizations", Tags: "" },
  { Resource: "Johns Hopkins HD Virtual Support Group", Description: "Free virtual HD support group from Johns Hopkins — open to patients and families anywhere. Meets 7pm on 3rd Wednesdays monthly on Zoom. Virginia families can join regardless of location.", "Link to Resource": "https://www.hopkinsmedicine.org/psychiatry/specialty-areas/huntingtons-disease/patient-family-resources/resources", Notes: "Email: achacko4@jhmi.edu | Phone: 410-955-2497 | 3rd Wednesdays at 7pm | Open to all — no geographic restriction", Location: "National", Category: "Support Groups & Organizations", Tags: "Mental Health Support" },
  { Resource: "HOPES — Huntington's Outreach Project for Education at Stanford", Description: "Comprehensive HD education resource from Stanford University — accessible, science-based articles on HD symptoms, genetics, treatments, and research written for patients and families.", "Link to Resource": "https://hopes.stanford.edu/", Notes: "Free | Covers HD from genetics to end-of-life care | Good resource for newly diagnosed families", Location: "National", Category: "Support Groups & Organizations", Tags: "Clinical Trials" },
  { Resource: "PMD Alliance — Support Groups by State", Description: "Parkinson & Movement Disorder Alliance support group finder — lists Virginia support groups for movement disorders including HD. Also offers Real Talk virtual care partner discussion groups.", "Link to Resource": "https://pmdalliance.org/support-groups/", Notes: "Virtual Real Talk Care Partner Group: 1st & 3rd Thursdays 4pm EST | Statewide Virginia listings", Location: "National", Category: "Support Groups & Organizations", Tags: "Caregiver Support, Mental Health Support" },

  // ── GENETIC COUNSELING & FAMILY PLANNING (very thin — needs more) ────
  { Resource: "HDSA Genetic Testing Guide", Description: "HDSA's comprehensive guide to genetic testing for HD — covering predictive testing, prenatal testing, pre-implantation genetic testing (PGT), and what to expect emotionally and medically. Essential for at-risk family members considering testing.", "Link to Resource": "https://hdsa.org/what-is-hd/history-and-genetics-of-huntingtons-disease/genetic-testing-family-planning/", Notes: "Always see an HD genetic counselor before and after testing | VCU genetic counselor: Ginger Norris (804) 627-1398", Location: "National", Category: "Genetic Counseling & Family Planning", Tags: "Support Groups & Organizations, Mental Health Support" },
  { Resource: "National Society of Genetic Counselors — Find a Counselor", Description: "Locator for board-certified genetic counselors across Virginia who specialize in hereditary neurological conditions. Essential for HD-at-risk individuals considering testing, family planning, or wanting to understand genetic implications.", "Link to Resource": "https://www.nsgc.org/findageneticcounselor", Notes: "Search by zip code and specialty | Look for 'neurogenetics' or 'hereditary conditions' specialization | VCU and UVA HD Centers have dedicated HD genetic counselors on staff", Location: "National", Category: "Genetic Counseling & Family Planning", Tags: "Support Groups & Organizations" },
  { Resource: "HD Genetics — Predictive Testing Information", Description: "Information on predictive genetic testing for HD — who should consider it, what the process involves, and how to access testing. Covers psychological preparation, protocol steps, and post-result support.", "Link to Resource": "https://hdgenetics.com/", Notes: "Genetic counseling is required before and after predictive testing for HD | Testing is never done on minors | Contact VCU or UVA HD Center for local referrals", Location: "National", Category: "Genetic Counseling & Family Planning", Tags: "Support Groups & Organizations, Mental Health Support" },

  // ── SYMPTOM MANAGEMENT (major gaps) ──────────────────────────────────
  { Resource: "Palliative Care — General Community Resource", Description: "Palliative care improves quality of life at any HD stage — not just end of life. A palliative care team manages pain, psychiatric symptoms, sleep, and caregiver stress alongside your HD neurologist. Research shows HD families who access palliative care early have better outcomes. Ask your HD neurologist for a referral.", "Link to Resource": "https://getpalliativecare.org/whatis/disease-types/huntingtons-disease-and-palliative-care/", Notes: "Ask your HD neurologist for a palliative care referral — it can begin at diagnosis | VCU and UVA HD Centers integrate palliative care into their clinics", Location: "National", Category: "Symptom Management", Tags: "Caregiver Support, Mental Health Support" },
  { Resource: "Hospice Care for HD — When and How to Access", Description: "HD families often access hospice too late. Hospice is appropriate when HD has progressed to inability to ambulate independently, minimal verbal communication, and presence of major complications. Covers what hospice provides, how to get a referral, and what to ask. Hospice is covered by Medicare, Medicaid, and most insurance.", "Link to Resource": "https://www.compassus.com/", Notes: "Ask your HD neurologist or social worker for hospice referral when late-stage | Medicare covers hospice fully | Virginia Hospice and Palliative Care: 804-285-1818", Location: "National", Category: "Symptom Management", Tags: "Caregiver Support, Financial & Legal, Mental Health Support" },
  { Resource: "NHPCO — National Hospice & Palliative Care Organization", Description: "National organization helping families find hospice and palliative care providers. Includes a provider locator for Virginia, education on what hospice covers, and guidance on when to initiate care for progressive neurological diseases like HD.", "Link to Resource": "https://allianceforcareathome.org/", Notes: "800-658-8898 | Find hospice providers in Virginia at nhpco.org | Hospice covered by Medicare Part A, Medicaid, and most private insurance", Location: "National", Category: "Symptom Management", Tags: "Caregiver Support, Financial & Legal" },
  { Resource: "Sheltering Arms NeuroFit — Neurological Exercise Program", Description: "Evidence-based neurological exercise recovery program at Sheltering Arms in Richmond — robotic treadmills, exoskeletons, functional electrical stimulation, and individualized exercise plans for neurological conditions including HD. Locations at Bon Air, Hanover, and Laburnum.", "Link to Resource": "https://www.shelteringarms.com/neurofit/", Notes: "(804) 764-5275 | Requires PT evaluation at Sheltering Arms Institute before robotic device use | NeuroFit Aquatics at Bon Air location", Location: "Richmond", Category: "Symptom Management", Tags: "In Home Assistance & Care" },
  { Resource: "Deep Brain Stimulation (DBS) — HD Information", Description: "DBS is used at some HD centers for select patients with prominent tremor or dyskinesia — discuss with your HD neurologist at VCU or Georgetown whether you may be a candidate. Not a standard HD treatment but applicable in select cases.", "Link to Resource": "https://www.parkinson.org/understanding-parkinsons/treatment/surgical-treatment-options/deep-brain-stimulation", Notes: "Discuss eligibility with your HD neurologist | CVHCS uses Boston Scientific and Medtronic DBS systems | Not appropriate for all HD patients", Location: "National", Category: "Symptom Management", Tags: "" },
  { Resource: "Focused Ultrasound Foundation — HD Resource", Description: "Incisionless treatment using MRI-guided ultrasound beams to target movement symptoms. Being studied for HD — ask your HD neurologist if you may be eligible. VCU Health offers focused ultrasound.", "Link to Resource": "https://www.fusfoundation.org/diseases-and-conditions/huntingtons-disease/", Notes: "Ask your HD neurologist at VCU or Georgetown if eligible | Being studied specifically for HD symptoms", Location: "National", Category: "Symptom Management", Tags: "Clinical Trials" },

  // ── MENTAL HEALTH SUPPORT (missing key resources) ─────────────────────
  { Resource: "Bereavement Counseling — General Community", Description: "Grief and bereavement counseling for HD family members — both anticipatory grief while a loved one is living with HD and after death. Community hospice organizations, faith communities, and mental health providers offer bereavement support. Virginia's Vet Centers offer bereavement for veteran families (no enrollment required).", "Link to Resource": "https://allianceforcareathome.org/bereavement-support/", Notes: "800-658-8898 | Local hospice organizations provide bereavement support to the community even if your loved one was not on their hospice | Vet Centers: 1-877-927-8387 (no enrollment required)", Location: "National", Category: "Mental Health Support", Tags: "Caregiver Support" },
  { Resource: "HDSA Suicide Prevention & Crisis Guide", Description: "HD increases suicide risk significantly — this comprehensive HDSA guide covers risk factors specific to HD, warning signs, how to talk about it, and what to do in a crisis. Essential reading for families and providers. If in crisis: call or text 988.", "Link to Resource": "https://hdsa.org/find-help/clinical-care-services/suicide-prevention/", Notes: "Crisis: call or text 988 | HD-specific risk factors include pre-symptomatic gene-positive status, early symptomatic stage, and depression — all require active monitoring", Location: "National", Category: "Mental Health Support", Tags: "Caregiver Support, Support Groups & Organizations" },

  // ── AREA AGENCY ON AGING (major geographic gap — statewide connector) ──
  { Resource: "Virginia Association of Area Agencies on Aging (V4A)", Description: "25 local Area Agencies on Aging (AAAs) across Virginia — each coordinates home-delivered meals, transportation, caregiver support, respite, and community services for older adults and people with disabilities. The single most important connector for HD families outside major cities. Find your local AAA by region.", "Link to Resource": "https://vaaaa.org/25-area-agencies-on-aging/", Notes: "Find your local AAA at vaaaa.org | Each AAA connects you to local Meals on Wheels, transportation, caregiver respite, and home-based services in YOUR county", Location: "Virginia", Category: "In Home Assistance & Care", Tags: "Caregiver Support, Food & Nutrition, Transportation" },
  { Resource: "Senior Connections — Central Virginia AAA", Description: "Area Agency on Aging for Richmond and surrounding counties (Chesterfield, Henrico, Hanover, Goochland, New Kent, Powhatan, Charles City). Provides Meals on Wheels, ride connections, caregiver support, and home-based services.", "Link to Resource": "https://seniornavigator.org/node/36003", Notes: "804-343-3000 | Serves City of Richmond and Chesterfield, Henrico, Hanover, Goochland, New Kent, Powhatan, Charles City counties", Location: "Richmond", Category: "In Home Assistance & Care", Tags: "Food & Nutrition, Transportation, Caregiver Support" },
  { Resource: "Healthy Generations AAA — Fredericksburg Region", Description: "Area Agency on Aging serving Fredericksburg, Stafford, Spotsylvania, Caroline, and King George counties. Provides Meals on Wheels, transportation, caregiver support, and home-based services for older adults and people with disabilities.", "Link to Resource": "https://www.healthygenerationsaaa.org/", Notes: "540-371-3375 | Serves Fredericksburg, Stafford, Spotsylvania, Caroline, and King George counties", Location: "Multiple locations", Category: "In Home Assistance & Care", Tags: "Food & Nutrition, Transportation, Caregiver Support" },
  { Resource: "Central Virginia Alliance for Community Living (CVACL) — Lynchburg AAA", Description: "Area Agency on Aging serving Lynchburg and surrounding counties (Amherst, Appomattox, Campbell, Bedford). Provides Meals on Wheels, medical transportation (Dial-A-Ride), VICAP Medicare counseling, care coordination, and home-based services for adults 18+ with disabilities.", "Link to Resource": "https://www.cvacl.org/", Notes: "Serves City of Lynchburg and Amherst, Appomattox, Campbell, and Bedford counties | Medicaid and Medicare transportation available", Location: "Multiple locations", Category: "In Home Assistance & Care", Tags: "Food & Nutrition, Transportation, Caregiver Support" },
  { Resource: "Valley Program for Aging Services (VPAS) — Shenandoah Valley", Description: "Area Agency on Aging serving Harrisonburg, Staunton, Waynesboro, and surrounding counties including Rockingham, Augusta, and Highland. Provides Meals on Wheels, transportation, in-home services, and caregiver support.", "Link to Resource": "https://www.vpas.info/", Notes: "Serves Harrisonburg, Staunton, Waynesboro and Rockingham, Augusta, Highland counties | 540-442-8800", Location: "Multiple locations", Category: "In Home Assistance & Care", Tags: "Food & Nutrition, Transportation, Caregiver Support" },

  // ── TRANSPORTATION (major geographic gaps) ────────────────────────────
  { Resource: "Fredericksburg Regional Transit (FRED) — Paratransit", Description: "ADA paratransit service for people with disabilities in the Fredericksburg region who cannot use fixed-route buses. Serves Fredericksburg, Stafford, and Spotsylvania.", "Link to Resource": "https://www.ridefred.com/paratransit/", Notes: "540-372-1222 | Apply for eligibility before scheduling | Serves Fredericksburg, Stafford, and Spotsylvania", Location: "Multiple locations", Category: "Transportation", Tags: "" },
  { Resource: "Greater Roanoke Transit (Valley Metro) — Paratransit", Description: "STAR paratransit service for people with disabilities in the Roanoke Valley who cannot use fixed-route buses. Serves Roanoke City, Salem, and Vinton.", "Link to Resource": "https://www.valleymetro.com/", Notes: "540-982-2222 | Apply for ADA eligibility | Serves Roanoke City, Salem, and Vinton", Location: "Roanoke", Category: "Transportation", Tags: "" },
  { Resource: "JAUNT — Rural Transportation Charlottesville Region", Description: "Comprehensive public transit and paratransit covering Charlottesville, Albemarle, and surrounding rural counties. Provides ADA paratransit, rural demand-response, and intercity connections. Currently fare-free.", "Link to Resource": "https://www.jauntonline.org/", Notes: "434-296-3184 | Fare-free paratransit | Serves Charlottesville plus Albemarle, Fluvanna, Greene, Louisa, Nelson, and Buckingham counties", Location: "Charlottesville", Category: "Transportation", Tags: "" },
  { Resource: "Virginia Railway Express (VRE) — Accessibility Services", Description: "Commuter rail serving Northern Virginia to DC with accessible stations and services. Relevant for HD patients in Prince William, Stafford, and Fredericksburg who need to travel to DC-area HD specialists (Georgetown HD Center).", "Link to Resource": "https://www.vre.org/", Notes: "Fully accessible trains and stations | Connects Fredericksburg and Northern Virginia to Union Station DC | Contact VRE for ADA accommodations", Location: "Northern Virginia", Category: "Transportation", Tags: "" },

  // ── FOOD & NUTRITION (geographic gaps) ────────────────────────────────
  { Resource: "Meals on Wheels — Roanoke/LOA", Description: "Home-delivered meals for homebound individuals in the Roanoke region through Local Office on Aging. Serves 500 recipients daily across Roanoke, Salem, Alleghany, Botetourt, Craig, and Roanoke counties.", "Link to Resource": "https://www.loaa.org/our-services/nutrition/", Notes: "540-345-0451 | Age 60+ and homebound to qualify | Spouses and disabled dependents of any age may also qualify", Location: "Roanoke", Category: "Food & Nutrition", Tags: "In Home Assistance & Care, Caregiver Support" },
  { Resource: "Meals on Wheels — Fredericksburg Region", Description: "Home-delivered meals for homebound older adults and people with disabilities in the Fredericksburg region through Healthy Generations AAA.", "Link to Resource": "https://www.healthygenerationsaaa.org/programs/nutrition/", Notes: "540-371-3375 | Serves Fredericksburg, Stafford, Spotsylvania, Caroline, and King George counties", Location: "Multiple locations", Category: "Food & Nutrition", Tags: "In Home Assistance & Care, Caregiver Support" },
  { Resource: "Virginia Cooperative Extension — Food & Nutrition Programs", Description: "Free and low-cost nutrition education programs across Virginia including cooking on a budget, MyPlate guidance, and SNAP-Ed nutrition classes. HD families dealing with high caloric needs and dysphagia can benefit from professional nutrition guidance available locally.", "Link to Resource": "https://ext.vt.edu/food-nutrition.html", Notes: "Find local offices at ext.vt.edu | Programs in every Virginia county | Free to eligible participants", Location: "Virginia", Category: "Food & Nutrition", Tags: "" },

  // ── ADAPTIVE CLOTHING & MEDICAL EQUIPMENT (missing key resources) ──────
  { Resource: "Medicare DME Supplier Finder — Medicare.gov", Description: "Official Medicare tool to find enrolled DME suppliers near you by zip code. Medicare Part B covers medically necessary equipment including wheelchairs, hospital beds, patient lifts, and commode chairs with a prescription.", "Link to Resource": "https://www.medicare.gov/medical-equipment-suppliers/", Notes: " Medicare covers 80% of approved DME costs with doctor's prescription | Always use enrolled suppliers to ensure coverage", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Veterans Only, Financial & Legal, Veterans" },
  { Resource: "HD Reach — Adaptive Equipment Guide for HD", Description: "HD Reach's comprehensive adaptive equipment resource page — curated specifically for HD families covering mobility aids, eating equipment, communication devices, dressing aids, and home safety at each stage.", "Link to Resource": "https://www.hdreach.org/living-well/adaptive-equipment.html", Notes: "Start here for HD-specific guidance before purchasing equipment | Consult your HD OT for personalized recommendations", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Symptom Management, Caregiver Support" },

  // ── ADULT DAY PROGRAMS (massive gap — most got lost) ──────────────────
  { Resource: "Virginia DSS — Find an Adult Day Center", Description: "Official Virginia Department of Social Services search tool to find licensed adult day centers near you across the entire state. Filter by county and city.", "Link to Resource": "https://www.dss.virginia.gov/facility/search/adc.cgi?rm=Search", Notes: "Search by county to find licensed centers near you statewide", Location: "Virginia", Category: "Adult Day Programs", Tags: "Caregiver Support, In Home Assistance & Care" },
  { Resource: "Circle Center Adult Day Services — Richmond", Description: "Licensed adult day center operating since 1976 specializing in Alzheimer's, Parkinson's, stroke, and other neurological conditions. On-site OT, PT, and speech therapy. Capacity 130. Staff ratio 1:6. Meals and transportation coordination included.", "Link to Resource": "https://circlecenterva.org/", Notes: "4900 W Marshall St, Richmond VA 23230 | 804-355-5717 | Mon–Fri", Location: "Richmond", Category: "Adult Day Programs", Tags: "Caregiver Support, Symptom Management" },
  { Resource: "South Richmond Adult Day Center", Description: "Adult day care serving Richmond area specializing in Alzheimer's and dementia. Noted as the most economical adult day facility in the Richmond area. Engaging activities, health monitoring, and caregiver respite.", "Link to Resource": "https://southrichmondadc.org/", Notes: "801 Prince Hall Dr, Richmond VA 23224", Location: "Richmond", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "SOAR 365 — Adult Day Support & Youth Camps", Description: "Adult day support programs and youth/kids camps in Richmond. Respite for caregivers; daytime engagement for individuals with disabilities including HD. Also offers summer camps for HD youth.", "Link to Resource": "https://soar365.org/find-support/adult-day-support/", Notes: "Richmond area | Contact SOAR 365 for current program availability and enrollment", Location: "Richmond", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Insight Memory Care Center — Northern Virginia Adult Day", Description: "Only dementia-specific adult day health center in the DC metro area — serves all stages from early MCI to late-stage. Licensed by Virginia DOH. Mon–Fri 7:30am–5:30pm. Also offers Reconnections early-stage program in Fairfax, Sterling, and Alexandria.", "Link to Resource": "https://www.insightmcc.org/day-programs/", Notes: "Multiple NoVA locations: Fairfax, Sterling, Alexandria | (703) 204-4664", Location: "Northern Virginia", Category: "Adult Day Programs", Tags: "Caregiver Support, Mental Health Support" },
  { Resource: "Adult Care Center of Roanoke Valley", Description: "Safe and compassionate adult day care for dependent adults in the Roanoke region. Serves individuals with Alzheimer's, dementia, and other neurological conditions. Structured activities, physical, medical, and mental care.", "Link to Resource": "https://www.accrv.org/", Notes: "Roanoke, VA | Call for address and hours", Location: "Roanoke", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Eggleston Services — Hampton Roads Day Support", Description: "Day support services for adults with disabilities in Norfolk and Virginia Beach. Structured group and individualized programming including community outings, recreational wellness, and volunteer opportunities.", "Link to Resource": "https://www.egglestonservices.org/support-services/community-based-day-services/", Notes: "Serves Norfolk, Virginia Beach, and surrounding Hampton Roads", Location: "Hampton Roads", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Wall Residences — Day Support Programs", Description: "Day support programs for adults with disabilities at Wall Star Centers statewide — Richmond, Hampton Roads, Northern Virginia, Roanoke, Lynchburg, Charlottesville, and more. Community engagement, skill building, and peer socialization.", "Link to Resource": "https://www.wallresidences.com/day-support/", Notes: "Multiple locations statewide | Contact for nearest center", Location: "Multiple locations", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Dominion Care — Group Day Services", Description: "Group day services and independent living support for adults with disabilities in Roanoke, Richmond, Fredericksburg, Fairfax, and Norfolk. Center-based activities and in-home supports available.", "Link to Resource": "https://dominion.care/services/intellectual-and-developmental-disabilities-services/", Notes: "Roanoke: (540) 798-5314 | Multiple locations statewide", Location: "Multiple locations", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Chimes Virginia — Northern Virginia Day Services", Description: "Day support for adults with intellectual and developmental disabilities in Northern Virginia. Fairfax County facility plus community sites. Enrichment activities, skill building, volunteer opportunities.", "Link to Resource": "https://chimesva.org/", Notes: "Fairfax County, Northern Virginia", Location: "Northern Virginia", Category: "Adult Day Programs", Tags: "Caregiver Support" },
  { Resource: "Sheltering Arms Club Rec — Richmond Adult Day Program", Description: "Supervised day recreation program Mon–Thu 8am–4:30pm for adults with disability or physical limitation including neurological conditions. $40/day with sliding scale financial assistance available. Certified therapeutic recreation specialists.", "Link to Resource": "https://www.shelteringarms.com/", Notes: "2805 West Broad St, Richmond VA 23230 | (804) 764-5275 | $40/day; sliding scale $10–$20 | Not covered by insurance", Location: "Richmond", Category: "Adult Day Programs", Tags: "Caregiver Support, Symptom Management" },
  { Resource: "Goodwill of Central & Coastal Virginia — Disability Services", Description: "Supported employment, job training, and career development for individuals with disabilities across Richmond and Hampton Roads. May serve HD patients in earlier stages who wish to maintain employment.", "Link to Resource": "https://goodwillvirginia.org/", Notes: "Richmond: (804) 745-6300 | Hampton Roads: (757) 248-9405", Location: "Multiple locations", Category: "Adult Day Programs", Tags: "Financial & Legal" },
  { Resource: "Goodwill Industries of the Valleys — Roanoke Disability Services", Description: "Job training and employment services for adults with disabilities in Roanoke and southwest Virginia. Free Excel Center high school diploma program also available.", "Link to Resource": "https://www.goodwillvalleys.com/adult-services/", Notes: "Serves Roanoke, Lynchburg, New River Valley", Location: "Roanoke", Category: "Adult Day Programs", Tags: "Financial & Legal" },

  // ── HOME MODIFICATION SPECIALISTS (additional geographic coverage) ──────
  { Resource: "Habitat for Humanity — Repair Corps Program", Description: "Home repair program for veterans — critical home repair addressing health, life and safety issues including accessibility modifications. Open to all military veterans with honorable discharge.", "Link to Resource": "https://www.habitat.org/", Notes: "Find your local Habitat affiliate at habitat.org | Veterans only | Critical home repair + accessibility modifications | No restriction on specific veteran groups", Location: "Virginia", Category: "Home Accessibility, Safety & Assistive Technology", Tags: "Veterans Only, Veterans, Financial & Legal, Home Modification Specialist" },

  // ── CAREGIVER SUPPORT (important gaps) ───────────────────────────────
  { Resource: "ARCH National Respite Network — Respite Locator", Description: "National respite care locator — find respite services near you across Virginia. Covers adult day programs, in-home respite, residential respite, and caregiver support programs by zip code.", "Link to Resource": "https://archrespite.org/respitelocator/", Notes: "Search by zip code for respite options in your area across Virginia", Location: "National", Category: "Caregiver Support", Tags: "In Home Assistance & Care" },
  { Resource: "Lotsa Helping Hands — Caregiver Coordination", Description: "Free online tool for HD families to coordinate help from their community — organize meals, rides, home visits, and tasks. Creates a private support network so caregivers can delegate without making individual calls.", "Link to Resource": "https://lotsahelpinghands.com/", Notes: "Free | Helps caregivers coordinate help from friends, family, faith communities, and neighbors | Reduces caregiver isolation", Location: "National", Category: "Caregiver Support", Tags: "In Home Assistance & Care" },
  { Resource: "AARP Caregiving Resources", Description: "AARP's comprehensive caregiver resource hub — guides on managing HD at home, planning for future care, navigating Medicare and Medicaid, financial planning, and self-care for caregivers. AARP helpline available.", "Link to Resource": "https://www.aarp.org/caregiving/", Notes: "AARP Helpline: 877-333-5885 | Free resources | AARP also offers local caregiver programs in Virginia communities", Location: "National", Category: "Caregiver Support", Tags: "Financial & Legal, Mental Health Support" },

  // ── FINANCIAL & LEGAL (important gaps) ───────────────────────────────
  { Resource: "Virginia Long-Term Care Ombudsman Program", Description: "Free advocacy for residents of nursing homes and assisted living facilities in Virginia — investigates complaints, ensures rights are upheld, and helps families navigate long-term care. Contact when a loved one with HD is in a facility.", "Link to Resource": "https://www.vda.virginia.gov/ltcombudsman.htm", Notes: "1-800-552-3402 | Free and confidential | Local ombudsmen are based at Area Agencies on Aging across Virginia", Location: "Virginia", Category: "Financial & Legal", Tags: "Caregiver Support" },
  { Resource: "Virginia CommonHelp — Medicaid & Benefits Application", Description: "Virginia's online portal to apply for Medicaid, SNAP, FAMIS, and other state benefit programs. HD families with limited income may qualify for multiple programs. Apply online or find a local assistance office.", "Link to Resource": "https://www.commonhelp.virginia.gov/", Notes: "Apply online 24/7 | Can apply for Medicaid, SNAP, and other benefits simultaneously | Local DSS offices can provide in-person assistance", Location: "Virginia", Category: "Financial & Legal", Tags: "In Home Assistance & Care, Food & Nutrition" },
  { Resource: "POLST — Portable Medical Orders for Virginia", Description: "POLST (Physician Orders for Life-Sustaining Treatment) translates advance care wishes into actual medical orders that travel with the patient. Particularly important for HD — unlike advance directives, POLST is a signed physician order that emergency responders and facilities must follow.", "Link to Resource": "https://polst.org/", Notes: "Must be signed by a physician | More actionable than a Living Will in emergencies | Discuss with your HD neurologist or palliative care team | Works alongside your advance directive", Location: "Virginia", Category: "Financial & Legal", Tags: "Caregiver Support, Symptom Management" },
  { Resource: "HDBuzz — HD Research News in Plain Language", Description: "The gold standard HD research news source — written by scientists for the HD community, in plain language. Monthly research roundups, clinical trial updates, and breaking news. Completely independent from pharmaceutical companies. April 2026: gene therapy AMT-130 shows ~75% slowing of disease progression.", "Link to Resource": "https://en.hdbuzz.net/", Notes: "Free | Subscribe for email updates | Pharma-free, scientist-written | Consider donating to keep it independent", Location: "National", Category: "HD News & Research", Tags: "Clinical Trials, Support Groups & Organizations" },
  { Resource: "Huntington's Disease News — BioNews", Description: "Daily HD news website covering research breakthroughs, clinical trial updates, patient stories, and caregiver perspectives. Includes columns written by HD community members. Updated multiple times weekly.", "Link to Resource": "https://huntingtonsdiseasenews.com/", Notes: "Free | Subscribe to daily newsletter | Includes patient and caregiver voices alongside science news", Location: "National", Category: "HD News & Research", Tags: "Clinical Trials, Support Groups & Organizations, Caregiver Support" },
  { Resource: "HDSA News & Research Updates", Description: "HDSA's official news hub — press releases, research funding announcements, clinical trial news, and advocacy updates. Includes HDSA Convention announcements and community stories.", "Link to Resource": "https://hdsa.org/news/", Notes: "Subscribe to HDSA e-newsletter for monthly updates | HDSA Convention is the largest annual HD gathering in the US", Location: "National", Category: "HD News & Research", Tags: "Clinical Trials, Support Groups & Organizations" },
  { Resource: "CHDI Foundation — HD Research Updates", Description: "CHDI Foundation is the largest private funder of HD research — publishes scientific updates, pipeline tracking, and research summaries for the HD community. Particularly strong on preclinical and translational research.", "Link to Resource": "https://chdifoundation.org/", Notes: "Free | CHDI publishes annual pipeline reports and research updates | Focus on research that may lead to treatments", Location: "National", Category: "HD News & Research", Tags: "Clinical Trials, Support Groups & Organizations" },
  { Resource: "Hereditary Disease Foundation — HD Research News", Description: "Research news and updates from the Hereditary Disease Foundation — one of the oldest HD research funders. Publishes updates on funded research and scientific advances.", "Link to Resource": "https://www.hdfoundation.org/news/", Notes: "Free | Focuses on basic science that underpins future HD treatments", Location: "National", Category: "HD News & Research", Tags: "Clinical Trials" },
  { Resource: "Huntington's Study Group — Clinical Trial Updates", Description: "The Huntington's Study Group (HSG) coordinates clinical research across North America — publishes updates on active HD trials, enrollment opportunities, and research findings. Key source for trial news.", "Link to Resource": "https://huntingtonstudygroup.org/", Notes: "Free | Lists active trials recruiting in Virginia | Sign up for HSG newsletter for trial updates", Location: "National", Category: "HD News & Research", Tags: "Clinical Trials, Support Groups & Organizations" },
  { Resource: "International Huntington Association — HD World News", Description: "Global HD community news from the IHA — covers research, advocacy, and community stories from HD organizations worldwide. Good for international trial news and global research perspective.", "Link to Resource": "https://huntington-disease.org/news/", Notes: "Free | Covers global HD research and advocacy | 50+ year track record", Location: "National", Category: "HD News & Research", Tags: "Clinical Trials, Support Groups & Organizations" },
  { Resource: "Special Housing Adaptation (SHA) Grant", Description: "VA grant up to $25,349 (FY2026) for veterans with qualifying upper-body service-connected disabilities — blindness, loss or loss of use of both hands, or severe burns — to adapt a home to meet their needs. Less restrictive eligibility than the SAH grant. Can be used up to 6 times over lifetime. Updated annually. Note: Veterans eligible for both SAH and SHA must choose one — you cannot receive both simultaneously; the VA will award whichever grant provides the greater benefit.", "Link to Resource": "https://www.va.gov/housing-assistance/disability-housing-grants/", Notes: "Apply with VA Form 26-4555 at VA.gov | 800-827-1000 | Note: Cannot be combined with SAH grant — if eligible for both, VA awards the higher amount | TRA (Temporary Residence Adaptation) version available up to $9,100 for adapting a family member's home | SHA covers modifications like widened doorways, accessible bathrooms, and kitchen adaptations", Location: "National", Category: "Home Accessibility, Safety & Assistive Technology", Tags: "Veterans Only, Veterans, Financial & Legal" },
  { Resource: "Solace Health — Patient Advocate (Medicare Covered)", Description: "Professional patient advocate service covered by Medicare and many Medicare Advantage plans — most HD patients pay nothing out of pocket. Advocates are experienced nurses, social workers, and clinical professionals who coordinate care between your HD team and other specialists, handle insurance denials and appeals (54% success rate), manage paperwork, help find financial assistance, and attend appointments with you. Especially valuable for navigating the complexity of HD's multi-system care needs.", "Link to Resource": "https://www.solace.health/", Notes: " Covered by Medicare — check eligibility in minutes at solace.health | Start with a 30-min phone call with a Solace physician | HIPAA-compliant | Available in all 50 states | 98% of patients report better outcomes", Location: "National", Category: "Caregiver Support", Tags: "Financial & Legal, Mental Health Support" },
  { Resource: "HDSA — How to Participate in HD Research", Description: "HDSA's guide to participating in HD research — explains what clinical trials are, how to find them, what to expect, and how participation helps accelerate treatments. Good starting point for newly diagnosed families.", "Link to Resource": "https://hdsa.org/research/participate-in-research/", Notes: "Talk to your HD neurologist at VCU or UVA before enrolling in any trial", Location: "National", Category: "Clinical Trials", Tags: "Support Groups & Organizations" },
  { Resource: "ENROLL-HD — Longitudinal HD Research Study", Description: "The world's largest HD research platform — a long-term observational study tracking HD patients and at-risk family members over time. Data from ENROLL-HD drives nearly all major HD clinical trials. Enrollment open at VCU and UVA HD Centers in Virginia.", "Link to Resource": "https://www.enroll-hd.org/", Notes: "Ask your VCU or UVA HD neurologist about enrolling | No experimental treatment involved — observational only | Your data directly enables future trials", Location: "National", Category: "Clinical Trials", Tags: "Support Groups & Organizations" },
  { Resource: "Huntington's Study Group — Active Trial Listings", Description: "The HSG coordinates HD clinical research across North America and publishes the most complete listing of active HD trials recruiting in the US. Updated regularly. Use alongside HD TrialFinder for the most comprehensive trial search.", "Link to Resource": "https://huntingtonstudygroup.org/research/", Notes: "Sign up for HSG newsletter to get trial updates by email | HSG trials often recruit at VCU and UVA HD Centers in Virginia", Location: "National", Category: "Clinical Trials", Tags: "HD News & Research, Support Groups & Organizations" },
  { Resource: "HDSA Research Pipeline Summary", Description: "HDSA's plain-language summary of the current HD research pipeline — what's in clinical trials, what's in preclinical development, and what treatments may be coming. Updated periodically.", "Link to Resource": "https://hdsa.org/research/", Notes: "Good overview for families who want to understand the research landscape without scientific jargon", Location: "National", Category: "Clinical Trials", Tags: "HD News & Research, Support Groups & Organizations" },
  { Resource: "Huntington's Study Group (HSG)", Description: "The Huntington's Study Group coordinates clinical research across North America — publishes the most complete listing of active HD trials in the US, enrolls patients in landmark trials, and advocates for better HD care standards. Sign up for the HSG newsletter to get trial updates by email.", "Link to Resource": "https://huntingtonstudygroup.org/", Notes: "Sign up for HSG newsletter for trial updates | HSG trials often recruit at VCU and UVA HD Centers in Virginia", Location: "National", Category: "Clinical Trials", Tags: "Support Groups & Organizations, HD News & Research" },
  { Resource: "NIH Clinical Center — HD Clinical Trials (Bethesda, MD)", Description: "The NIH Clinical Center in Bethesda, Maryland (~2 hours from Richmond, ~1 hour from Northern Virginia) is the world's largest research hospital and accepts HD patients for clinical trials at no cost to participants. Active HD research programs ongoing. Participants may receive experimental treatments, compensation, and travel reimbursement.", "Link to Resource": "https://clinicaltrials.gov/search?cond=Huntington+Disease&locStr=Bethesda%2C+MD&distance=50", Notes: "~2 hrs from Richmond | ~1 hr from Northern VA | Search clinicaltrials.gov for 'Huntington Disease NIH' for current studies | Travel reimbursement often provided | No cost to participants", Location: "Multiple locations", Category: "Clinical Trials", Tags: "Support Groups & Organizations" },


  // ── SWALLOWING & SPEECH THERAPY ──────────────────────────────────────
  { Resource: "HDSA Family Guide — Speech, Language & Swallowing Difficulties", Description: "HDSA's comprehensive family guide on speech and swallowing in HD — covers dysarthria (speech changes), dysphagia (swallowing problems), when to see a speech-language pathologist, safe swallowing strategies, dietary modifications, AAC devices, and feeding tube decisions. Free PDF download.", "Link to Resource": "https://hdsa.org/wp-content/uploads/2015/03/Speech-Language-Swallowing-Difficulties.pdf", Notes: "Free download | Share with your SLP before your first appointment | Covers all HD stages | Essential reading for caregivers managing mealtimes", Location: "National", Category: "Symptom Management", Tags: "" },
  { Resource: "HD Speech & Swallowing — Huntington's Disease News Guide", Description: "Comprehensive plain-language guide to speech therapy and swallowing difficulties in HD — covers hyperkinetic dysarthria, dysphagia symptoms, modified barium swallow tests, chin tuck technique, thickened liquids, AAC devices, and when to consider a feeding tube. Written specifically for HD families.", "Link to Resource": "https://huntingtonsdiseasenews.com/speech-therapy-huntingtons-disease/", Notes: "Warning signs requiring immediate SLP evaluation: frequent choking, unexplained weight loss, recurrent pneumonia, taking more than 30 minutes to eat a meal", Location: "National", Category: "Symptom Management", Tags: "Caregiver Support, Food & Nutrition" },
  { Resource: "Find a Speech-Language Pathologist — ASHA ProFind", Description: "American Speech-Language-Hearing Association's official locator to find certified speech-language pathologists near you across Virginia. Filter by specialty including swallowing disorders (dysphagia), AAC devices, and neurological conditions. Request an SLP referral from your HD neurologist at VCU or UVA.", "Link to Resource": "https://www.asha.org/profind/", Notes: "Search by zip code and specialty | Filter for 'Swallowing' or 'AAC' | Ask your HD neurologist for a referral — insurance usually requires one | SLPs who work in hospital outpatient settings often have the most neurological experience", Location: "National", Category: "Symptom Management", Tags: "Caregiver Support" },
  { Resource: "Sheltering Arms Institute — Speech & Swallowing Therapy", Description: "Sheltering Arms Institute in Richmond offers outpatient speech-language pathology including swallowing evaluations (MBSS, FEES), dysphagia therapy, dysarthria treatment, and AAC device assessment. One of Virginia's leading rehabilitation hospitals with HD experience. Multiple Richmond-area locations.", "Link to Resource": "https://www.shelteringarms.com/services/speech-language-pathology/", Notes: "Multiple Richmond locations | Accepts most insurance including Medicare and Medicaid | Ask your VCU or UVA HD neurologist for a referral | (804) 764-5275", Location: "Richmond", Category: "Symptom Management", Tags: "Caregiver Support" },
  { Resource: "VCU Health — Speech-Language Pathology & Swallowing Center", Description: "VCU Health's outpatient speech-language pathology services include modified barium swallow studies, swallowing therapy, voice and communication treatment for neurological conditions including HD. Coordinated with the VCU HD Center of Excellence for seamless care.", "Link to Resource": "https://www.vcuhealth.org/", Notes: "Ask your VCU HD neurologist to place an SLP referral | Outpatient and telehealth options available | (804) 828-0090", Location: "Richmond", Category: "Symptom Management", Tags: "Caregiver Support" },
  { Resource: "UVA Health — Speech-Language Pathology & Swallowing", Description: "UVA Health's speech-language pathology program serves HD patients from central and western Virginia — swallowing evaluations, dysphagia therapy, AAC assessment, and dysarthria treatment. Coordinated with UVA's HD Center of Excellence.", "Link to Resource": "https://uvahealth.com/services/rehabilitation-services/speech-language-pathology", Notes: "Ask your UVA HD neurologist to place a referral | Charlottesville outpatient plus some telehealth | (434) 243-3675", Location: "Charlottesville", Category: "Symptom Management", Tags: "Caregiver Support" },
  { Resource: "Thickened Liquids & Dysphagia Diet — IDDSI Framework", Description: "International Dysphagia Diet Standardisation Initiative (IDDSI) — the global standard for food and liquid textures for people with swallowing difficulties. Your SLP will prescribe a specific IDDSI level. Understanding these levels helps caregivers prepare safe meals and purchase the right thickening agents.", "Link to Resource": "https://iddsi.org/", Notes: "Free charts and guides at iddsi.org | Thickening agents available at pharmacies (SimplyThick, Thick-It) and Amazon | Always follow your SLP's prescribed texture level — using the wrong level can cause aspiration", Location: "National", Category: "Symptom Management", Tags: "Caregiver Support, Food & Nutrition" },
  { Resource: "AAC (Augmentative & Alternative Communication) — ASHA Resource", Description: "As HD progresses, speech may become too difficult — AAC devices range from simple picture boards to eye-tracking voice output devices. An SLP who specializes in AAC can evaluate which system works best at your current stage. Voice banking (recording your voice while you can still speak) is an option in early HD.", "Link to Resource": "https://www.asha.org/public/speech/disorders/AAC/", Notes: "Voice banking apps: ModelTalker, VocaliD, Acapela Voice Banking — do this EARLY before speech changes | Eye-tracking devices: Tobii Dynavox covered by Medicare Part B and Medicaid with prescription | Virginia DARS Assistive Technology program offers AAC evaluations", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Symptom Management, Caregiver Support, Financial & Legal" },
  { Resource: "Carilion Clinic — Speech & Swallowing Therapy (Roanoke)", Description: "Carilion Clinic offers speech-language pathology and swallowing therapy across the Roanoke and southwest Virginia region. HD patients at the Carilion HD Program can receive coordinated SLP care. Locations in Roanoke, Salem, Christiansburg, and other areas.", "Link to Resource": "https://www.carilionclinic.org/services/speech-language-pathology", Notes: "Ask your Carilion HD team for an SLP referral | Multiple locations across SW Virginia | (540) 981-7000", Location: "Roanoke", Category: "Symptom Management", Tags: "Caregiver Support" },
  { Resource: "Inova Rehabilitation — Speech & Swallowing (Northern Virginia)", Description: "Inova Health System offers outpatient speech-language pathology and swallowing therapy across Northern Virginia including Fairfax, Alexandria, and Loudoun. Coordinated with Inova's HD neurology services.", "Link to Resource": "https://www.inova.org/", Notes: "Multiple Northern Virginia locations | Ask your Inova or Georgetown HD neurologist for referral | (703) 776-3800", Location: "Northern Virginia", Category: "Symptom Management", Tags: "Caregiver Support" },
  { Resource: "Sentara Rehab — Speech & Swallowing (Hampton Roads)", Description: "Sentara Rehabilitation offers speech-language pathology and swallowing evaluations across Hampton Roads including Virginia Beach, Norfolk, and Chesapeake. Coordinates with HD providers Dr. Karen Thomas and Dr. Villasis.", "Link to Resource": "https://www.sentara.com/", Notes: "Multiple Hampton Roads locations | Ask your HD provider for a referral | (757) 455-7300", Location: "Hampton Roads", Category: "Symptom Management", Tags: "Caregiver Support" },
  { Resource: "EHDN — Oral Feeding in HD Guidelines for SLPs", Description: "European Huntington's Disease Network's clinical guidelines for speech-language therapists managing HD — covers swallowing assessment, feeding recommendations by disease stage, and caregiver education. Useful for both families and their SLPs to share.", "Link to Resource": "https://ehdn.org/wp-content/uploads/2016/08/Oral_feeding_in_HD_a_guideline_document_for_speech_and_language_therapists.pdf", Notes: "Free PDF | Share with your SLP if they are unfamiliar with HD | Covers early, mid, and late-stage swallowing management", Location: "National", Category: "Symptom Management", Tags: "Caregiver Support" },

  // ── VA-SPECIFIC SWALLOWING & SPEECH (Veterans tab only) ──────────────
  { Resource: "VA Speech-Language Pathology & Swallowing — Community Referral", Description: "Veterans with HD experiencing swallowing or speech difficulties can receive a Community Care referral to an outside SLP if VA services are not locally available or wait times are excessive. Ask your VA primary care provider or HD social worker to request a Community Care SLP referral. Modified barium swallow studies, FEES evaluations, and dysphagia therapy are all covered under VA benefits when medically justified.", "Link to Resource": "https://www.va.gov/COMMUNITYCARE/programs/veterans/General_Information.asp", Notes: "Ask your VA provider for a Community Care SLP consult | Require physician prescription for modified barium swallow study | PADRECC social worker can help coordinate: vondra.harrell@vcuhealth.org", Location: "National", Category: "Symptom Management", Tags: "Veterans Only, Veterans, Caregiver Support" },
  { Resource: "VA Prosthetics — AAC Device Coverage for Veterans", Description: "VA covers AAC devices including high-tech speech generating devices (SGDs) and eye-tracking systems for veterans when prescribed by a VA speech-language pathologist and deemed medically necessary. Veterans with HD should request an SLP evaluation early — voice banking is most effective before significant speech decline.", "Link to Resource": "https://www.prosthetics.va.gov/", Notes: "Request VA SLP referral for AAC evaluation | VA covers: speech generating devices, eye-tracking systems, communication boards, voice amplifiers | Contact Richmond VAMC Prosthetics for device orders | Voice banking: start early with ModelTalker or VocaliD", Location: "National", Category: "Adaptive Clothing & Medical Equipment", Tags: "Veterans Only, Veterans, Financial & Legal, Symptom Management" },
];

const centers = [
  {
    id: "centralva",
    name: "Central Virginia HD Centers",
    shortName: "Central Virginia",
    isGroup: true,
    tag: " HDSA Centers of Excellence",
    color: "#1e3a6e", accent: "#e8f0fa",
    badges: ["VCU — Richmond", "UVA — Charlottesville", "2 HDSA Centers of Excellence"],
    providers: [
      {
        name: "VCU Parkinson's & Movement Disorders Center",
        practice: "HDSA Center of Excellence — Richmond",
        address: "11958 W. Broad St., Henrico, VA 23233",
        altAddress: "Clinic also at: 1001 E. Leigh St., Richmond, VA 23219",
        phone: "(804) 627-1398",
        email: "pdcenter@vcuhealth.org",
        website: "https://parkinsons.vcu.edu/",
        badges: ["HDSA Center of Excellence", "HDSA CoE since 2015", "Parkinson's Foundation CoE"],
        hdClinicDay: "1st and 3rd Wednesday of every month: whole team on the 1st; Dr. Bissonnette and genetic counseling on the 3rd",
        services: ["Interdisciplinary HD clinic", "Genetic testing & pre-symptomatic counseling", "PT, OT & speech therapy (PM&R referral)", "Neuropsychology, psychiatry & psychological therapy", "Dietitian", "Clinical research / trials"],
        notes: "New patients: Ginger Norris, genetic counselor and research coordinator (804) 627-1398, or Cassandra Hammond, nurse navigator (804) 229-2669 | Financial assist: VCC (804) 628-0600",
        warning: null,
      },
      {
        name: "UVA Parkinson's & Movement Disorders Center",
        practice: "HDSA Center of Excellence — Charlottesville",
        address: "1221 Lee St, Adult Neurology 4th Floor, Charlottesville, VA 22903",
        phone: "(434) 297-5711",
        altPhone: "(434) 999-8303",
        email: "DLM3W@uvahealth.org",
        website: "https://hdsa.org/hdsaceouva/",
        badges: ["HDSA Center of Excellence"],
        services: ["HD specialty neurology", "Multidisciplinary team care", "Genetic counseling & testing", "ENROLL-HD clinical research site", "Caregiver research & support studies", "Access to UVA Health full specialist network"],
        notes: "Director: Dr. W. Alex Dalrymple, MD | Co-Director: Dr. M. Agustina Rossetti, PhD | Coordinator: Dana Morrissey, MSW, MPH | Caregiver Research: UVA is actively developing caregiver support studies through ENROLL-HD. Caregivers are eligible to participate as control participants. Contact the coordinator to learn about current opportunities.",
        warning: null,
      },
    ],
  },
  {
    id: "swva",
    name: "Southwest Virginia HD Providers",
    shortName: "Southwest Virginia",
    isGroup: true,
    tag: "Roanoke, Durham NC & Nashville TN",
    color: "#6b1a1a", accent: "#f5e6e6",
    badges: ["Carilion — Roanoke", "Duke Health — Durham NC", "Vanderbilt — Nashville TN"],
    providers: [
      {
        name: "Carilion Clinic HD Program",
        practice: "Dedicated HD Program — Roanoke",
        address: "3 Riverside Cir SW, Roanoke, VA 24016",
        phone: "(540) 521-8306",
        email: "blhennigtrestma@carilionclinic.org",
        website: "https://www.carilionclinic.org/huntingtons-disease",
        badges: ["Dedicated HD Program", "Neurology + Psychiatry Partnership"],
        services: ["HD-specific multidisciplinary clinic", "Neurology & psychiatry collaboration", "Behavioral & mental health care", "Clinical research participation", "HD education & support", "Telehealth options available"],
        notes: "Director: Dr. Bonnie Hennig-Trestman, LCSW, DSW (540) 521-8306 | Psychiatry: Dr. Robert Trestman, PhD, MD | Visits at 3 Riverside Circle or by video through MyChart | Referrals accepted through Epic",
        warning: null,
      },
      {
        name: "Duke Health HD Program",
        practice: "HDSA Center of Excellence — Durham, NC",
        address: "932 Morreene Road, Durham, NC 27705",
        phone: "(919) 681-0707",
        website: "https://www.dukehealth.org/treatments/neurological-disorders/huntingtons-disease",
        badges: ["HDSA Center of Excellence", "NC's only designated HD COE"],
        services: ["Full multidisciplinary HD team", "Genetic counseling & testing", "Clinical research / trials", "Accepts referrals from southern Virginia"],
        notes: "Regional option for Southside VA and Hampton Roads families",
        warning: null,
      },
      {
        name: "Vanderbilt University Medical Center HD Program",
        practice: "HDSA Center of Excellence — Nashville, TN (~6 hrs from SW Virginia)",
        address: "2220 Pierce Avenue, Suite B1053, Nashville, TN 37232",
        phone: "(615) 936-1924",
        email: "spencer.diehl@vumc.org",
        website: "https://www.vanderbilthealth.com/program/huntingtons-disease",
        badges: ["HDSA Level 1 Center of Excellence", "Clinical Trials Site", "Telehealth Available"],
        services: ["HD specialty multidisciplinary care", "Genetic counseling & testing", "Clinical research / trials", "Neuropsychology & psychiatry", "Social work support", "Partnered with Erlanger Health System (Chattanooga) for regional access"],
        notes: "Social Worker: Spencer Diehl | Social Worker: Elisa Cancino (elisa.cancino@vumc.org | 615-936-6302) | Telehealth available | Regional option for SW Virginia families",
        warning: null,
      },
    ],
  },
  {
    id: "hamptonroads",
    name: "Hampton Roads & Williamsburg HD Providers",
    shortName: "Hampton Roads & Williamsburg",
    isGroup: true,
    tag: "Virginia Beach, Chesapeake, Williamsburg & the Peninsula",
    color: "#2a5c8a", accent: "#e6f0f8",
    badges: ["Virginia Beach", "Chesapeake", "Williamsburg", "Newport News"],
    providers: [
      {
        name: "Dr. Karen Thomas, DO",
        practice: "Sentara Neurology Specialists — Virginia Beach",
        address: "1950 Glenn Mitchell Dr, Suite 200, Virginia Beach, VA 23456",
        phone: "(757) 507-5000",
        website: "https://www.sentara.com/find-a-doctor-or-provider/Thomas-Karen-12717",
        badges: ["Board-Certified Neurologist", "30+ Years Experience", "Sentara Health System"],
        services: ["Huntington's disease management", "Neurology & movement disorders", "Deep brain stimulation (DBS) follow-up", "Telehealth available", "Accepts Medicare, Aetna, Cigna, Anthem BCBS, United"],
        notes: "",
        warning: null,
      },
      {
        name: "Dr. Felipe C. Villasis, MD",
        practice: "Chesapeake Neurology",
        address: "736 Battlefield Blvd N, Chesapeake, VA 23320",
        altAddress: "Also affiliated: 688 Kingsborough Square, Chesapeake, VA 23320",
        phone: "(757) 312-8121",
        altPhone: "(757) 547-9111",
        website: null,
        badges: ["Board-Certified Neurologist", "58+ Years Experience", "Affiliated: Sentara Leigh Hospital"],
        services: ["Neurology & neuropsychiatry", "Huntington's disease management", "General neurological care", "Telehealth available (confirm with office)", "Accepts Medicare assignment"],
        notes: "",
        warning: "Note: At least one directory lists this practice as not currently accepting new patients. Call to confirm availability before planning a visit.",
      },
      {
        name: "Dr. Jonathan Ty Butler, MD",
        practice: "Riverside Neurology Specialists — Williamsburg & Newport News",
        address: "120 Kings Way, Williamsburg, VA 23185",
        altAddress: "Also: 12200 Warwick Blvd, Newport News, VA 23601",
        phone: "(757) 221-0110",
        altPhone: "(757) 534-5100",
        website: "https://www.riversideonline.com/find-a-doctor/find-a-doctor-results/jonathan-butler",
        badges: ["Movement Disorders Fellowship (Vanderbilt)", "Board-Certified Neurologist", "Riverside Health"],
        services: ["Movement disorders care, including chorea and dystonia", "Botulinum toxin injections", "Deep brain stimulation evaluation and management", "Sees patients in Williamsburg and Newport News"],
        notes: "Movement disorders specialist on the Peninsula. Ask the office about experience with Huntington's disease when you call.",
        warning: null,
      },
    ],
  },
  {
    id: "northernva",
    name: "Northern Virginia HD Providers",
    shortName: "Northern Virginia",
    isGroup: true,
    tag: "Northern VA, DC & Baltimore",
    color: "#0a4a3a", accent: "#e5f2ef",
    badges: ["Inova — Alexandria/Fairfax", "Georgetown — Washington DC", "Johns Hopkins — Baltimore MD"],
    providers: [
      {
        name: "Inova Parkinson's & Movement Disorders Center",
        practice: "4 Northern VA Locations",
        address: "1500 N Beauregard St, Suite 300, Alexandria, VA 22311",
        altAddress: "Also: 3620 Joseph Siewick Dr Ste 400, Fairfax | 8081 Innovation Park Dr Ste 900, Fairfax | 3800 Fettler Park Dr Ste 312, Dumfries",
        phone: "(571) 472-4200",
        altPhone: "(703) 845-1500",
        email: "sonia.gow@inova.org",
        website: "https://ipmdc.org",
        badges: ["4 Northern VA Locations", "Remote Neuromodulation Available"],
        services: ["HD specialty care", "Deep brain stimulation (DBS)", "Remote neuromodulation / telehealth", "PT, OT & speech therapy", "Caregiver support programs", "Community exercise & education programs"],
        notes: "Medical Director: Dr. Ramsey (Drew) Falconer, MD, FAAN | Movement disorders neurologists: Dr. Sean Rogers, Dr. Abigail Lawler, Dr. Mick Reedy, Dr. David Whitney | Neuropsychologist: Dr. Emma-Catherine Scott | Nurse practitioners: Zahra Mohseni, Therese Findjieu, Rebecca Patel | Program & Community Care Manager: Sonia Gow (703) 375-9987, sonia.gow@inova.org | Team verified December 2026",
        warning: null,
      },
      {
        name: "Georgetown HD Center",
        practice: "HDSA Center of Excellence — Washington DC (~2.5 hrs from Richmond)",
        address: "MedStar Georgetown University Hospital, Washington, DC 20007",
        phone: "(202) 444-8525",
        website: "https://neurology.georgetown.edu/hdcerc/",
        badges: ["HDSA Center of Excellence", "Full Multidisciplinary Team"],
        services: ["HD specialty neurology", "Neuropsychology & genetic counseling", "Social work support", "Clinical research / trials", "Full-time HD social worker"],
        notes: "Regional option for Northern VA families",
        warning: null,
      },
      {
        name: "Johns Hopkins HD Center of Excellence",
        practice: "HDSA Center of Excellence — Baltimore, MD (~1 hr from Northern VA)",
        address: "600 N. Wolfe Street, Meyer Building, Suite 2-181, Baltimore, MD 21287",
        phone: "(410) 955-2398",
        email: "adailey4@jhmi.edu",
        website: "https://www.hopkinsmedicine.org/psychiatry/specialty-areas/huntingtons-disease",
        badges: ["HDSA Center of Excellence", "Clinical Trials Site", "Medicare & Medicaid Accepted", "Sliding Scale Available"],
        services: ["HD specialty neurology & psychiatry", "Genetic counseling & presymptomatic testing", "Clinical research / trials", "Neuroimaging research", "Social work & case management", "Continuing Care Program", "Telehealth for follow-up"],
        notes: "Director: Dr. Jee Bang, MD, MPH | Co-Director: Dr. Christopher A. Ross, MD, PhD | Clinic Coordinator: Arletta Dailey (adailey4@jhmi.edu) | Social Worker: Anjana Chacko (achacko1@jhmi.edu | 410-955-2497) | Evaluation clinic: Tuesdays 1–4pm | Trial inquiries: hdresearch@jhmi.edu | ~1 hr drive from Northern VA | Accepts Medicare & Medicaid, sliding scale available",
        warning: null,
      },
    ],
  },
];


const NATIONAL_RESOURCES = [
  {name:"HDVA Facebook Group",role:"Virginia-wide HD community group for patients, families, and caregivers.",url:HDVA_FACEBOOK},
  {name:"HDSA – Huntington's Disease Society of America",role:"National HD nonprofit — support groups, social workers, Centers of Excellence locator.",phone:"1-800-345-HDSA",url:"https://hdsa.org"},
  {name:"HD Reach",role:"US nonprofit offering education, genetic testing support, service referrals, and care management.",url:"https://www.hdreach.org"},

  {name:"HDYO – HD Youth Organization",role:"Resources for young people and families affected by HD.",url:"https://hdyo.org"},
];

function ccol(cat) { return CATEGORY_COLORS[cat] || CATEGORY_COLORS["default"]; }

let trialsLoaded = false;
function switchTab(id, btn) {
  document.querySelectorAll('.pane').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  markNav(id);
  var pane = document.getElementById('pane-' + id);
  if (pane) pane.classList.add('active');
  if (btn && btn.classList) btn.classList.add('active');
  if (id === 'trials' && !trialsLoaded) { trialsLoaded = true; loadLiveTrials(); }
  if (id === 'news' && !newsLoaded) { newsLoaded = true; loadNews(); }
  if (id === 'youth') { renderYouth(); }
  if (id === 'faces') { renderMural(); }
  if (id === 'photos') { renderAlbums(); }
  if (id === 'picks') { renderPicks(); }
  if (id === 'watch') { renderVideos(); }
  if (id === 'events') { renderEvVideos(); }
  if (id === 'plan') { plRender(); plCalRender(); }
  document.body.classList.toggle('on-resources', id === 'resources'); document.body.classList.toggle('on-picks', id === 'picks'); try { updateCart(); } catch (e) {}
  if (id === 'veterans') {
    document.querySelectorAll('.vet-nav-section').forEach(function(s){ s.style.display='none'; });
    var vd = document.getElementById('vet-section-directory');
    if (vd) { vd.style.display = 'block'; }
    var cf = document.getElementById('vet-catFilter');
    if (cf && cf.options.length <= 1) { populateVetFilters(); }
    renderVeterans();
  }
}

// ── RESOURCE DIRECTORY ────────────────────────────────────────────────────
const nonVetResources = EMBEDDED_RESOURCES.filter(r => (r["Category"]||"").trim() !== "Veterans" && !(r["Tags"]||"").includes("Veterans Only"));


// ── FULL DIRECTORY: every resource on the site in one place ───────────────
var _dirAll = null;
function dirKey(n) { return String(n || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim(); }
function dirResources() {
  if (_dirAll) return _dirAll;
  var out = [], seen = {};
  var add = function(r) {
    var k = dirKey(r["Resource"]); if (!k) return;
    if (seen[k]) {
      var o = seen[k];
      if ((r["Description"] || '').length > (o["Description"] || '').length) o["Description"] = r["Description"];
      var t = (o["Tags"] || '').split(',').concat((r["Tags"] || '').split(',')).map(function(x) { return x.trim(); }).filter(Boolean);
      o["Tags"] = t.filter(function(x, i) { return t.indexOf(x) === i; }).join(', ');
      if (!o["Link to Resource"] && r["Link to Resource"]) o["Link to Resource"] = r["Link to Resource"];
      if (!o["Notes"] && r["Notes"]) o["Notes"] = r["Notes"];
      if (r._vet) o._vet = true;
      return;
    }
    seen[k] = r; out.push(r);
  };
  EMBEDDED_RESOURCES.forEach(function(r) {
    var c = Object.assign({}, r), vet = (c["Category"] || '').trim() === 'Veterans' || /Veterans Only/.test(c["Tags"] || '');
    if (vet) { c._vet = true; if ((c["Category"] || '').trim() === 'Veterans') c["Category"] = 'Financial & Legal'; }
    add(c);
  });
  var provCat = function(t) { t = String(t || ''); return /mental|counsel|psych/i.test(t) ? 'Mental Health Support' : /home health|home care|aide/i.test(t) ? 'In Home Assistance & Care' : 'Symptom Management'; };
  var provLoc = { centralva: 'Central Virginia', northernva: 'Northern Virginia', hamptonroads: 'Hampton Roads & Williamsburg', swva: 'Roanoke' };
  var prov = function(p, loc) {
    add({ Resource: p.name, Category: provCat(p.type + ' ' + p.name), Location: loc,
      Tags: [p.type].concat((p.badges || []).map(function(b) { return String(b).trim(); })).filter(Boolean).join(', '),
      Description: p.desc || '', Notes: p.phone ? 'Phone: ' + p.phone : '', "Link to Resource": p.url || '' });
  };
  try { Object.keys(SUPPORTING_PROVIDERS).forEach(function(k) { (SUPPORTING_PROVIDERS[k].providers || []).forEach(function(p) { prov(p, provLoc[k] || 'Virginia'); }); }); } catch (e) {}
  try { SUPPORTING_ALL_REGIONS.forEach(function(p) { prov(p, 'Virginia'); }); } catch (e) {}
  try { YOUTH_RESOURCES.forEach(function(y) { add({ Resource: y.title, Category: 'Support Groups & Organizations', Location: 'National', Tags: ['Youth & Families'].concat(y.tags || []).join(', '), Description: y.desc || '', Notes: y.note || '', "Link to Resource": y.url || '' }); }); } catch (e) {}
  try { NATIONAL_RESOURCES.forEach(function(n) { add({ Resource: n.name, Category: 'Support Groups & Organizations', Location: /Virginia/.test(n.role || '') ? 'Virginia' : 'National', Tags: '', Description: n.role || '', Notes: n.phone ? 'Phone: ' + n.phone : '', "Link to Resource": n.url || '' }); }); } catch (e) {}
  // second pass: same organization listed twice under slightly different names
  var STOP = { the:1, of:1, and:1, for:1, a:1, in:1, to:1, va:1 };
  var toks = function(n) { return dirKey(String(n).replace(/huntington'?s disease/ig, 'hd')).split(' ').filter(function(w) { return w && !STOP[w]; }); };
  var urlk = function(u) { try { var x = new URL(u); return { h: x.host.replace(/^www\./, ''), p: x.host.replace(/^www\./, '') + x.pathname.replace(/\/$/, '') }; } catch (e) { return null; } };
  var ALIAS = [['goodwill industries valleys'], ['jaunt'], ['huntington s study group'], ['senior connections', 'ride connection services']];
  var aliasOf = function(n) { var k = dirKey(n); for (var i = 0; i < ALIAS.length; i++) for (var j = 0; j < ALIAS[i].length; j++) if (k.replace(/ of the /g, ' ').indexOf(ALIAS[i][j]) === 0) return i; return -1; };
  var info = out.map(function(r) { return { t: toks(r["Resource"]), u: urlk(r["Link to Resource"] || ''), a: aliasOf(r["Resource"]) }; });
  var dead = {};
  for (var i = 0; i < out.length; i++) {
    if (dead[i] || !info[i].u || /amazon\./.test(info[i].u.h)) continue;
    for (var j = i + 1; j < out.length; j++) {
      if (dead[j] || !info[j].u) continue;
      var A = info[i], B = info[j];
      if (A.u.h !== B.u.h) continue;
      var inter = A.t.filter(function(w) { return B.t.indexOf(w) >= 0; }).length;
      var uni = A.t.length + B.t.length - inter, jac = uni ? inter / uni : 0;
      var short = Math.min(A.t.length, B.t.length);
      var same = A.u.p === B.u.p ? (jac > 0.5 || (short <= 2 && inter === short) || (A.a >= 0 && A.a === B.a)) : jac >= 0.75;
      if (!same) continue;
      var o = out[i], r = out[j];
      if ((r["Description"] || '').length > (o["Description"] || '').length) o["Description"] = r["Description"];
      var t = (o["Tags"] || '').split(',').concat((r["Tags"] || '').split(',')).map(function(x) { return x.trim(); }).filter(Boolean);
      o["Tags"] = t.filter(function(x, k) { return t.indexOf(x) === k; }).join(', ');
      if (!o["Notes"] && r["Notes"]) o["Notes"] = r["Notes"];
      if (r._vet) o._vet = true;
      o._locs = (o._locs || [o["Location"]]).concat([r["Location"]]).filter(function(x, k, arr) { return x && arr.indexOf(x) === k; });
      if (r["Resource"].length < o["Resource"].length && B.t.every(function(w) { return A.t.indexOf(w) >= 0; })) o["Resource"] = r["Resource"];
      dead[j] = 1;
    }
  }
  out = out.filter(function(r, k) { return !dead[k]; });
  out.forEach(function(r) { if (r._locs && r._locs.length > 1) r._locLabel = r._locs.join(', '); });
  _dirAll = out;
  return out;
}

function populateFilters() {
  const cats = [...new Set(dirResources().map(r => r["Category"]||"").filter(Boolean))].sort();
  const locs = [...new Set(dirResources().map(r => r["Location"]||"").filter(Boolean))].sort();
  const cf = document.getElementById('catFilter');
  const lf = document.getElementById('locFilter');
  cats.forEach(c => { const o=document.createElement('option'); o.value=c; o.textContent=c; cf.appendChild(o); });
  { const o=document.createElement('option'); o.value='__vet'; o.textContent='Veterans only'; cf.appendChild(o); }
  locs.forEach(l => { const o=document.createElement('option'); o.value=l; o.textContent=l; lf.appendChild(o); });
  document.getElementById('res-total').textContent = dirResources().length;
}

function renderResources() {
  const q = document.getElementById('search').value.toLowerCase();
  const cat = document.getElementById('catFilter').value;
  const loc = document.getElementById('locFilter').value;
  const filtered = dirResources().filter(r => {
    if (cat === '__vet') { if (!r._vet) return false; } else if (cat && (r["Category"]||"").trim() !== cat) return false;
    if (loc && (r._locs || [r["Location"]||""]).map(function(x){return String(x).trim();}).indexOf(loc) < 0) return false;
    if (q && !(r["Resource"]||"").toLowerCase().includes(q) && !(r["Description"]||"").toLowerCase().includes(q) && !(r["Tags"]||"").toLowerCase().includes(q)) return false;
    return true;
  }).slice().sort((a,b) => (a["Resource"]||"").localeCompare(b["Resource"]||""));
  document.getElementById('res-count').textContent = filtered.length + ' of ' + dirResources().length;
  shownResources = [];
  document.getElementById('res-list').innerHTML = filtered.map(r => resCard(r)).join('');
  updateCart();
}


// Preview images for directory cards (from each organization's own site preview image or logo).
var RES_IMG = {"https://parkinsons.vcu.edu/":"i:https://parkinsons.vcu.edu/media/compass/images/favicons/touch-icon-57.png","https://hdsa.org/hdsaceouva/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://www.carilionclinic.org/huntingtons-disease":"i:https://www.carilionclinic.org/themes/custom/cc_theme/apple-touch-icon.png","https://neurology.georgetown.edu/hdcerc/":"https://neurology.georgetown.edu/wp-content/uploads/sites/139/2019/05/brain-science-e1570212860936.jpg","https://www.dukehealth.org/treatments/neurological-disorders/huntingtons-disease":"https://www.dukehealth.org/sites/default/files/2026-07/treatment_huntingtons_1200x550.jpg","https://hdsa.org/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://hdsa.org/find-help/community-social-support/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://www.hdreach.org/":"https://cdn.firespring.com/images/98763283-f840-4387-bdc2-baa7e32801af.png","https://chdifoundation.org/":"i:https://chdifoundation.org/favicon/apple-icon-57x57.png","https://hdsa.org/hdsa-helpline/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://hdsa.org/find-help/community-social-support/social-workers/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://hdsa.org/find-help/clinical-care-services/suicide-prevention/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://hiddenheroes.org/":"https://hiddenheroes.org/wp-content/uploads/2024/09/open-graph-1.png","https://teepasnow.com/":"https://teepasnow.com/wp-content/uploads/sites/9/2022/11/Open-Graph.jpg","https://theconversationproject.org/":"https://theconversationproject.org/app/uploads/2021/11/tcp_ProfilePicTWITTER-180x180-1.png","https://www.hdyo.org/":"https://www.hdyo.org/wp-content/uploads/2026/07/HDYO-2026-06-08-221304-b68e.png","https://huntington-disease.org/":"i:https://huntington-disease.org/wp-content/uploads/2021/11/cropped-IHAlogo-180x180.png","https://clinicaltrials.gov/search?viewType=Card&cond=Huntington%20Disease":"i:https://clinicaltrials.gov/assets/favicons/favicon.svg?v=2","https://hdsa.org/what-is-hd/history-and-genetics-of-huntingtons-disease/genetic-testing-family-planning/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://hdsa.org/find-help/healthcare-and-future-planning/ask-allison/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://hdsa.org/find-help/healthcare-and-future-planning/disability-benefits-and-hd-2/disability-support/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://carrellblanton.com/":"i:https://carrellblanton.com/wp-content/uploads/favicon.png","https://www.justice4all.org/get-help/":"https://www.justice4all.org/wp-content/uploads/2023/04/Copia-de-MAP_V2-01-2-1.png","https://www.patientadvocate.org/":"i:https://www.patientadvocate.org/wp-content/uploads/PAF_Favicon.gif","https://www.vda.virginia.gov/vicap.htm":"i:https://dars.virginia.gov/wp-content/uploads/2026/02/cropped-DARS-logo-rainbow-5122-2-180x180.png","https://www.healthwellfoundation.org/fund/huntingtons-disease-medicare-access/":"https://www.healthwellfoundation.org/wp-content/uploads/2020/01/HealthWell_Foundation_Logo.png","https://www.ablenow.com/":"https://www.ablenow.com/uploads/social/ablenow-logo-1200x628-min.jpg","https://www.ssa.gov/benefits/disability/qualify.html":"i:https://www.ssa.gov/apple-touch-icon.png","https://ssabest.benefits.gov/benefits/benefit-finder":"i:https://www.ssa.gov/apple-touch-icon.png","https://www.irs.gov/credits-deductions/individuals/child-and-dependent-care-credit-information":"https://www.irs.gov/pub/image/irs_logo.jpg","https://www.irs.gov/credits-deductions/individuals/credit-for-the-elderly-or-the-disabled":"https://www.irs.gov/pub/image/irs_logo.jpg","https://www.irs.gov/publications/p502":"https://www.irs.gov/pub/image/irs_logo.jpg","https://www.irs.gov/publications/p907":"https://www.irs.gov/pub/image/irs_logo.jpg","https://www.mirecc.va.gov/visn19/finvet/index.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.dmas.virginia.gov/for-members/long-term-services-and-supports/ccc-plus-waiver/":"https://www.dmas.virginia.gov/media/5222/cardinal-program-logo.jpg","https://naborforce.com/":"https://naborforce.com/wp-content/uploads/2023/08/homepage-e1720461684483.jpg","https://ridegrtc.com/services/specialized-transportation/care":"https://www.ridegrtc.com/wp-content/uploads/2025/10/email-letter.png","https://home.mobilityworks.com/locations/norfolk-va/":"i:https://cdn-ilcipgb.nitrocdn.com/UODHoKvTknJsIyBLlBhWXTMrbSlKGmDo/assets/images/optimized/rev-dca3dbf/home.mobilityworks.com/wp-content/uploads/2019/09/mobilityworks-site-icon.png","https://home.mobilityworks.com/locations/richmond-va/":"i:https://cdn-ilcipgb.nitrocdn.com/UODHoKvTknJsIyBLlBhWXTMrbSlKGmDo/assets/images/optimized/rev-dca3dbf/home.mobilityworks.com/wp-content/uploads/2019/09/mobilityworks-site-icon.png","https://www.richmondramps.com/":"https://www.richmondramps.com/static/images/richmond-ramps-wooden-ramp-banner.jpg","https://amramp.com/central-virginia/":"https://amramp.com/wp-content/uploads/2024/08/amramp-logo-login2.png","https://www.101mobility.com/richmond/":"https://cdn.101mobility.com/wp-content/uploads/2024/07/24031210/D-101-mobility-in-home-consultation.jpg","https://homeaccess.nationalramp.com/our-ramps/richmond-and-virginia-beach-wheelchair-ramp-installers/":"https://homeaccess.nationalramp.com/cms/assets/media/homeaccess/sites/2/2022/04/a-rubber-threshold-access-ramp-for-the-home.jpg","https://www.nextdayaccess.com/richmond-va/residential/ramps/":"i:https://www.nextdayaccess.com/richmond-va/wp-content/uploads/sites/62/2025/07/cropped-next-day-access-logo-rgb-180x180.png","https://riseelevator.com/":"i:https://static.mywebsites360.com/d37903246fba40b4875a5ce8ac1e3f96/f/eb0003a906d0632452d0d3da0b60e59e0cc1b7b0/1/favicon-180x180.png","https://ezmobilitysolutions.com/":"https://ezmobilitysolutions.com/wp-content/uploads/2023/05/Residential-Ramp-1024x682.jpg","https://www.stairliftsadl.com/":"https://www.stairliftsadl.com/wp-content/uploads/2020/05/adl-home-about-us.jpg","https://www.liveinplace.com/":"https://static.wixstatic.com/media/021de8_570f7f94f5a64b848de7d12f458a2260%7Emv2.png/v1/fit/w_2500,h_1330,al_c/021de8_570f7f94f5a64b848de7d12f458a2260%7Emv2.png","https://www.handypro.com/local-service-category/northern-virginia-home-modification":"https://cdn.prod.website-files.com/64c93da6f9f661cffa20e087/6509cca3967e879e06f38699_RLD_D4_1996.CR2.p.jpg","https://medsourceinc.org/home-modification-services/":"https://medsourceinc.org/wp-content/uploads/2024/12/Medsource-Horizontal-Logo-scaled.webp","https://www.nahb.org/":"https://www.nahb.org/-/media/NAHB/general/nahb-logos/social-card-1600x900.jpg?rev=dfc4073469da46fb96708a30c6adf141","https://nmeda.org/consumer-resources/dealer-locator/":"i:https://nmeda.org/wp-content/uploads/2026/02/cropped-favicon-180x180.png","https://www.mobilityworks.com/locations/richmond-va/":"i:https://www.mobilityworks.com/wp-content/uploads/mobilityworks-site-icon.png","https://www.mobilityworks.com/":"https://www.mobilityworks.com/wp-content/uploads/Buy-Direct-500-Deposit-Web-Homepage.jpg","https://baliansprings.com/":"https://baliansprings.com/static/img/og-balian-springs.jpg","https://soar365.org/find-support/adult-day-support/":"https://soar365.org/wp-content/uploads/2025/03/Full_width_bar_VOL.webp","https://www.vda.virginia.gov/vlrv.htm":"i:https://dars.virginia.gov/wp-content/uploads/2026/02/cropped-DARS-logo-rainbow-5122-2-180x180.png","https://www.getluna.com/richmond-physical-therapy":"https://public-assets.getluna.com/images/social/facebook.png","https://www.zeel.com/":"https://assets.zeel.com/web/images/preview/b2c_female.jpg","https://www.exerciseforbrainchange.org/":"https://www.exerciseforbrainchange.org/wp-content/uploads/2022/01/pwr_rockstar_2color_square.jpg","https://www.youtube.com/watch?v=2Up3dZ-gMDc":"https://i.ytimg.com/vi/2Up3dZ-gMDc/maxresdefault.jpg","https://www.parkinson.org/resources-support/online-education/pdhealth":"https://www.parkinson.org/sites/default/files/styles/og_image/public/images/PDHealthAtHome-OG.png?itok=eCZoolBn","https://www.poweroverpd.org/":"https://static.wixstatic.com/media/c5e8c3_b03dce370a184a71833ba63ab0658881~mv2.png/v1/fill/w_1200,h_630,al_c/c5e8c3_b03dce370a184a71833ba63ab0658881~mv2.png","https://www.abbottnutrition.com/our-products/twocal-hn":"https://www.abbottnutrition.com/etc.clientlibs/abbott-platform/clientlibs/clientlib-site/resources/images/abbott-logo.png","https://feedmore.org/our-work/meals-on-wheels/":"https://feedmore.org/wp-content/uploads/2024/08/feed-more-meals-on-wheels.jpg","https://www.cccofva.org/groceries":"https://static.wixstatic.com/media/11062b_171c6d66faab4bff8c30422189697e20~mv2.jpg/v1/fill/w_2500,h_1666,al_c/11062b_171c6d66faab4bff8c30422189697e20~mv2.jpg","https://magnaready.com/":"i:https://magnaready.com/cdn/shop/files/Faviconpng.png?v=1772810866&width=180","https://kizik.com/":"https://kizik.com/cdn/shop/files/Bestseller_3_524bc943-5c8e-4d93-aa98-2d1ce56d0316.png?v=1793637882&width=2048","https://www.parkinsons.va.gov/Care.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.michaeljfox.org/news/ask-md-music-therapy-and-parkinsons":"https://www.michaeljfox.org/sites/default/files/styles/og_image/public/images/featured/gutiarcrop.jpg?itok=E8_zrbkn","https://www.parkinson.org/library/fact-sheets/speech-swallowing":"https://www.parkinson.org/sites/default/files/styles/og_image/public/images/SpeechLanguagePathologist-OG.png?itok=ubC92suO","https://www.parkinson.org/library/fact-sheets/occupational-therapy":"https://www.parkinson.org/sites/default/files/styles/og_image/public/images/OccupationalTherapists-OG.png?itok=rCFlIVAx","https://www.parkinson.org/library/fact-sheets/physical-therapy":"https://www.parkinson.org/sites/default/files/styles/og_image/public/images/PhysicalTherapists-OG.png?itok=tnXEDfjZ","https://www.parkinson.org/blog/awareness/managing-bladder":"https://www.parkinson.org/sites/default/files/styles/og_image/public/images/SN-constipation-blogOG.png?itok=vj4TPGZk","https://www.rehab.va.gov/PROSTHETICS/rectherapy/index.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://va.gov/geriatrics/pages/Home_Based_Primary_Care.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.va.gov/GERIATRICS/pages/Palliative_Care.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.va.gov/GERIATRICS/pages/Homemaker_and_Home_Health_Aide_Care.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.caregiver.va.gov/":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.caregiver.va.gov/Care_Caregivers.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.caregiver.va.gov/REACH_VA_Program.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.caregiver.va.gov/help_landing.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.prosthetics.va.gov/psas/hisa2.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.va.gov/housing-assistance/disability-housing-grants/":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.va.gov/disability/eligibility/special-claims/automobile-allowance-adaptive-equipment/":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.va.gov/careers-employment/vocational-rehabilitation/programs/independent-living/":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.va.gov/pension/aid-attendance-housebound/":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.va.gov/pension/eligibility/":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.va.gov/GERIATRICS/pages/Veteran_Directed_Care.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.benefits.va.gov/fiduciary/beneficiary.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://projectlifesaver.org/about-us/where-we-are/":"https://projectlifesaver.org/wp-content/uploads/2026/03/2a01d829844bab55717c6abbda43432e8d8e53f6.jpg","https://circlecenterva.org/":"i:https://circlecenterva.org/wp-content/uploads/2021/08/cropped-Picture1-180x180.png","https://www.insightmcc.org/day-programs/day-programs.html":"https://cdn.firespring.com/images/e2be76f5-6d79-44ff-9e02-0dc73ebb7faf.jpg","https://www.insightmcc.org/day-programs/":"https://cdn.firespring.com/images/e2be76f5-6d79-44ff-9e02-0dc73ebb7faf.jpg","https://www.accrv.org/":"https://www.accrv.org/uploads/banner_image/1629795640_1.jpg","https://www.egglestonservices.org/support-services/community-based-day-services/":"i:https://www.egglestonservices.org/wp-content/uploads/2026/07/favicon.png","https://www.wallresidences.com/day-support/":"https://www.wallresidences.com/uploads/_1200x630_crop_center-center_82_none/Wall_Residences_Share.png?mtime=1770306064","https://dominion.care/services/intellectual-and-developmental-disabilities-services/":"i:https://dominion.care/wp-content/uploads/2024/10/cropped-dominion_transparent-removebg-preview-180x180.webp","https://www.shelteringarms.com/":"https://www.shelteringarms.com/wp-content/uploads/2024/04/SAI-Gym-1024x683.jpg","https://www.shelteringarms.com":"https://www.shelteringarms.com/wp-content/uploads/2024/04/SAI-Gym-1024x683.jpg","https://www.shelteringarms.com/neurofit/":"https://www.shelteringarms.com/wp-content/uploads/2024/05/lokomat.png","https://www.goodwillvalleys.com/adult-services/":"https://www.goodwillvalleys.com/wp-content/uploads/2024/12/20211118_GII_606-400x267-1.png","https://www.dmas.virginia.gov/for-members/benefits-and-services/transportation-services/":"https://www.dmas.virginia.gov/media/5222/cardinal-program-logo.jpg","https://gohrt.com/paratransit/":"i:https://gohrt.com/_assets/120-icon-gohrt.png","https://pathva.org/":"i:https://pathva.org/wp-content/uploads/2024/07/Favicon.png","https://www.wmata.com/":"i:https://www.wmata.com/etc.clientlibs/wmata-com/clientlibs/clientlib-site-base/resources/css-assets/favicon/apple-touch-icon.png","https://www.mysherah.com/":"https://static.wixstatic.com/media/b682ca_31a354d8b09d4f3588c9bf79d6038cb5~mv2.png/v1/fill/w_1000,h_1000,al_c/b682ca_31a354d8b09d4f3588c9bf79d6038cb5~mv2.png","https://www.momsmeals.com/our-food-programs/how-to-qualify/virginia/":"https://www.momsmeals.com/Content/cms/images/State_Pages/Virginia/MM_BBQ_Chicken_Potato_Medley_Green_Beans_opt2_2022.jpg","https://mealsonwheelschesapeake.com/get-meals/":"https://mealsonwheelschesapeake.com/wp-content/uploads/2024/04/Get-Meals-banner-resized.png","https://www.williamsburgmealsonwheels.com/":"https://irp.cdn-website.com/451e01e5/dms3rep/multi/opt/50thglow-1200x630-1920w.png","https://mealsonwheelsarlington.com/":"https://mealsonwheelsarlington.com/wp-content/uploads/2024/10/steven-1.jpeg","https://www.dars.virginia.gov/":"i:https://dars.virginia.gov/wp-content/uploads/2026/02/cropped-DARS-logo-rainbow-5122-2-180x180.png","https://www.diningwithdignity.com/":"i:https://i0.wp.com/diningwithdignity.com/wp-content/uploads/2026/11/cropped-favicon.webp?fit=180%2C180&ssl=1","https://www.hdreach.org/living-well/adaptive-equipment.html":"https://cdn.firespring.com/images/045c1c89-7f84-44b6-98e9-45824107bc18.png","https://www.tobiidynavox.com/":"https://us.tobiidynavox.com/cdn/shop/files/og-td-logo_1200x.png?v=1691094958","https://prc-saltillo.com/":"https://prcsaltillo.bynder.com/m/1f287a9bf97b2306/original/PRC-Saltillo-logo-horizontal-RGB.png","https://huntingtonsdiseasenews.com/adaptive-devices-for-huntingtons-disease/":"https://huntingtonsdiseasenews.com/wp-content/uploads/2025/01/shutterstock_330125561-1200x630-cropped.jpg","https://www.psraaa.org/":"https://psraaa.org/wp-content/uploads/2026/11/cropped-site_logo.png","https://www.seniorshelpingseniors.com/":"https://seniorshelpingseniors.com/wp-content/uploads/2023/09/seniors-helping-seniors-fallback-image.jpeg","https://www.goodrx.com/":"https://images.ctfassets.net/4f3rgqwzdznj/6KLAAs03WU1o0mu3AcKrCG/47729e86e8936c0c3709b0f265b97c20/gdrx-meta-logo.png","https://www.dlcv.org/":"https://www.dlcv.org/wp-content/uploads/2019/03/1200-by-630-dLCV-SEO-Website-Header-Images.png","https://www.vplc.org/":"https://www.vplc.org/content/uploads/2025/09/pexels-rdne-7841508-scaled.jpg","https://www.feedingamerica.org/find-your-local-foodbank":"https://www.feedingamerica.org/themes/custom/ts_feeding_america/images/Feeding_America_logo.svg.png","https://pmdalliance.org/":"https://www.pmdalliance.org/wp-content/uploads/2025/05/TempHeader-e1748542605220.jpg","https://www.dbhds.virginia.gov/individuals-and-families/crisis-services/":"https://dbhds.virginia.gov/wp-content/uploads/2025/09/crisis-services-individuals-header.webp","https://www.sageusa.org/":"i:https://www.sageusa.org/wp-content/uploads/2025/08/cropped-SAGE_favicon-180x180.png","https://mentalhealthvirginia.org/":"i:https://mentalhealthvirginia.org/wp-content/uploads/2024/01/cropped-MHV-Favicon-180x180.png","https://vets4warriors.com/":"https://vets4warriors.com/wp-content/uploads/2023/12/Facebook-thumbnail-01-1.jpg","https://www.va.gov/burials-memorials/bereavement-counseling/":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.va.gov/health-care/about-va-health-benefits/vision-care/blind-low-vision-rehab-services/":"https://www.va.gov/img/design/logo/va-og-image.png","https://thedoorways.org/":"https://www.thedoorways.org/wp-content/uploads/2024/04/doorways_025-scaled.jpg","https://www.free-foundation.org/":"https://static.wixstatic.com/media/400e22_53310e09b020485cbe3b60b6df48527f~mv2.jpg/v1/fill/w_720,h_960,al_c/400e22_53310e09b020485cbe3b60b6df48527f~mv2.jpg","https://www.parkinson.org/understanding-parkinsons/treatment/surgical-treatment-options/deep-brain-stimulation":"https://www.parkinson.org/sites/default/files/styles/og_image/public/images/SurgicalTreatmentOptions-OG.png?itok=Zxei3uVZ","https://hdsa.org/about-hdsa/locate-resources/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://pmdalliance.org/support-groups/":"https://www.pmdalliance.org/wp-content/uploads/2023/06/Wordpress-Post-Headers-3-1024x640.png","https://hdgenetics.com/":"i:https://hdgenetics.com/wp-content/uploads/2026/05/HDG-Favicon-300x300.webp","https://getpalliativecare.org/whatis/disease-types/huntingtons-disease-and-palliative-care/":"i:https://getpalliativecare.org/apple-touch-icon.png","https://www.compassus.com/":"https://www.compassus.com/wp-content/uploads/2026/07/Slide21-768x401.jpg","https://allianceforcareathome.org/":"https://allianceforcareathome.org/wp-content/uploads/New-Strategy-Page-Header-pg2_600-x-450-1.png","https://allianceforcareathome.org/bereavement-support/":"i:https://allianceforcareathome.org/wp-content/themes/alliance-theme/assets/img/favicon/apple-touch-icon.png","https://www.cvacl.org/":"https://static.wixstatic.com/media/050985_445d69a88d094b889bdcb77501448200%7Emv2.png/v1/fit/w_2500,h_1330,al_c/050985_445d69a88d094b889bdcb77501448200%7Emv2.png","https://www.aarp.org/caregiving/":"i:https://www.aarp.org/content/dam/aarp/uxdia/icons/apple-touch-icon.png","https://www.vda.virginia.gov/ltcombudsman.htm":"i:https://dars.virginia.gov/wp-content/uploads/2026/02/cropped-DARS-logo-rainbow-5122-2-180x180.png","https://polst.org/":"https://polst.org/wp-content/uploads/2025/11/Living-with-Purpose-at-the-End-of-Life-e1764267484114.jpg","https://en.hdbuzz.net/":"i:https://en.hdbuzz.net/wp-content/uploads/2025/05/favicon-2-300x300.png","https://huntingtonsdiseasenews.com/":"https://huntingtonsdiseasenews.com/wp-content/uploads/2021/05/Bionews_Illustrations_Treatments-e1620847490789.png","https://hdsa.org/news/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://huntingtonstudygroup.org/":"https://huntingtonstudygroup.org/wp-content/uploads/2023/11/HSG7739_DJI_0548-e1701447579605.jpg","https://huntington-disease.org/news/":"i:https://huntington-disease.org/wp-content/uploads/2021/11/cropped-IHAlogo-180x180.png","https://www.solace.health/":"https://cdn.prod.website-files.com/632a21d0ec93a082b11988a0/63765a32d5c2301e68bf8a20_Opengraph%20(2).png","https://huntingtonstudygroup.org/research/":"https://huntingtonstudygroup.org/wp-content/uploads/2023/09/HSG-Logo-positive.png","https://hdsa.org/research/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://hdsa.org/research/participate-in-research/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://huntingtonsdiseasenews.com/speech-therapy-huntingtons-disease/":"https://huntingtonsdiseasenews.com/wp-content/uploads/2021/05/Bionews_Illustrations_Treatments-e1620847490789.png","https://www.shelteringarms.com/services/speech-language-pathology/":"i:https://www.shelteringarms.com/wp-content/uploads/2024/04/SA-Tree-01.png","https://www.vcuhealth.org/":"https://vcuhealth.org/media/vcuhealth/site-assets/css/media/vcu-logo-og.png","https://uvahealth.com/services/rehabilitation-services/speech-language-pathology":"https://media.ffycdn.net/us/uva-health/dgia52CdLeTmYT5LD8cW.png?format=png&width=1200&height=1200","https://iddsi.org/":"https://www.iddsi.org/images/GeneralPictures/ManSwallowing.webp","https://www.carilionclinic.org/services/speech-language-pathology":"i:https://www.carilionclinic.org/themes/custom/cc_theme/apple-touch-icon.png","https://www.inova.org/":"https://www.inova.org/themes/custom/inova_public/img/inova-opengraph.jpg","https://www.sentara.com/":"https://shc-p-001.sitecorecontenthub.cloud/api/public/content/4d57a7e017df4c0cb74d0511ec40b109?v=472b2074","https://www.va.gov/COMMUNITYCARE/programs/veterans/General_Information.asp":"https://www.va.gov/img/design/logo/va-og-image.png","https://www.prosthetics.va.gov/":"https://www.va.gov/img/design/logo/va-og-image.png","https://ivyrehab.com":"i:https://ivyrehab.com/wp-content/uploads/2024/05/cropped-favicon-196x196-1-180x180.png","https://www.getluna.com":"https://public-assets.getluna.com/images/social/facebook.png","https://uvahealth.com/services/rehabilitation":"https://media.ffycdn.net/us/uva-health/dgia52CdLeTmYT5LD8cW.png?format=png&width=1200&height=1200","https://www.sentara.com/medicalservices/home-health-hospice":"https://shc-p-001.sitecorecontenthub.cloud/api/public/content/4d57a7e017df4c0cb74d0511ec40b109?v=472b2074","https://www.dispatchhealth.com":"https://www.dispatchhealth.com/wp-content/uploads/2026/07/DispatchNurseStock_03-V4-4-scaled.jpg","https://www.zeel.com":"https://assets.zeel.com/web/images/preview/b2c_female.jpg","https://www.amusictherapy.com":"https://static.wixstatic.com/media/783783_7cc981e17cb14dd88372570b493e04a6%7Emv2.jpg/v1/fit/w_2500,h_1330,al_c/783783_7cc981e17cb14dd88372570b493e04a6%7Emv2.jpg","https://thejacksonclinics.com":"i:https://thejacksonclinics.com/wp-content/uploads/cropped-thejacksons-180x180.png","https://www.sentara.com/hospitalslocations/sentara-northern-virginia-medical-center/medical-services/rehabilitation-and-therapy":"https://shc-p-001.sitecorecontenthub.cloud/api/public/content/4d57a7e017df4c0cb74d0511ec40b109?v=472b2074","https://www.medstarhealth.org/":"https://www.medstarhealth.org/-/media/project/mho/medstar/logos/medstar-logo.jpg","https://lifeenrichmentcounseling.com/music-therapy/":"i:https://lifeenrichmentcounseling.com/seo/favicon.jpg","https://www.sentara.com/hospitalslocations/sentara-therapy-centers/locations/sentara-therapy-center-neuro-rehab":"https://shc-p-001.sitecorecontenthub.cloud/api/public/content/4d57a7e017df4c0cb74d0511ec40b109?v=472b2074","https://tidewatermusictherapy.com":"https://img1.wsimg.com/isteam/ip/ffb216cf-52f9-481f-a037-254073f5ba78/logo/93751d20-2685-4024-bcba-c8ca3e8d8eff.jpeg","https://tailwindsranch.org":"https://i.vimeocdn.com/video/1956162465-1758a4d8c13e6778e024386eeb331deb4550a94842057a2910a0d79a1fdd6d8b-d_1920x1080?r=pad","https://virginiamusictherapy.org":"https://img1.wsimg.com/isteam/ip/e7d1a0f1-fb68-4b51-816b-d970f111c3e9/ChatGPT%20Image%20Mar%208%2C%202026%2C%2005_36_55%20PM.png","https://www.carilionclinic.org/services/rehabilitation":"i:https://www.carilionclinic.org/themes/custom/cc_theme/apple-touch-icon.png","https://www.medicare.gov/care-compare/":"i:https://www.medicare.gov/care-compare/en/assets/icons/icon-72x72.png","https://www.aota.org/":"https://www.aota.org/-/media/aota/global/og-images/aota-og.png","https://www.musictherapy.org/":"https://www.musictherapy.org/wp-content/uploads/2026/06/icons-1-subtitles.png","https://www.psychologytoday.com/us/therapists/virginia":"i:https://directory-resources.psychologytoday.com/pt/bfa71965/apple-touch-icon.psychologytoday.com.png","https://bebravehealth.com":"https://bebravehealth.com/wp-content/uploads/2025/10/Mental-Health-Care-That-Works-for-You-scaled.webp","https://www.psychiatry.org/psychiatrists/practice/telepsychiatry":"https://www.psychiatry.org/getContentAsset/0f48967f-3cce-44d3-a4c9-50d0eb04732b/dfc3d011-8f63-43f6-9ed8-4b444333a1d0/apa-logo-og-social-default.png?language=en","https://pathintl.org/":"i:https://pathintl.org/wp-content/uploads/2021/06/PATHIntl_favicon_blue-200x200.png","https://www.hdyo.org/a/881-hdyo-camp":"https://www.hdyo.org/wp-content/uploads/2026/07/HDYO-2025-06-23-182729-fafe.jpg","https://hdsa.org/find-help/community-social-support/youth-programs/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://join-hd.org/":"i:https://join-hd.org/wp-content/uploads/sites/5/2022/04/cropped-join-hd-logo-180x180.png","https://soar365.org/":"https://soar365.org/wp-content/uploads/2025/03/Full_width_bar_VOL.webp","https://hdsa.org/what-is-hd/juvenile-huntingtons-disease/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://nya.hdsa.org/":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://nya.hdsa.org/nya-day-retreats":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://nya.hdsa.org/research":"https://hdsa.org/wp-content/uploads/2019/03/HDSA-Logo-stacked-2018.jpg","https://www.hdyo.org/c/1-get-support-resources":"https://www.hdyo.org/wp-content/uploads/2026/07/HDYO-2026-06-08-221304-b68e.png"};
var CAT_ICON = {
  'Food & Nutrition': '<path d="M4 11h16a8 8 0 0 1-16 0zM8 7c0-1.5 1-2 1-3M12 7c0-1.5 1-2 1-3M16 7c0-1.5 1-2 1-3"/>',
  'Transportation': '<rect x="3" y="7" width="18" height="10" rx="2"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/><path d="M3 12h18"/>',
  'Vehicle Modification': '<rect x="3" y="7" width="18" height="10" rx="2"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/><path d="M14 7v5h7"/>',
  'Financial & Legal': '<path d="M12 3v18M5 7l7-4 7 4M4 21h16M6 10v8M18 10v8"/>',
  'Caregiver Support': '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  'Mental Health Support': '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>',
  'Support Groups & Organizations': '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 5.5"/>',
  'Home Accessibility, Safety & Assistive Technology': '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  'In Home Assistance & Care': '<path d="M3 11l9-7 9 7"/><path d="M12 19s-4-2.5-4-5.5a2.2 2.2 0 0 1 4-1.3 2.2 2.2 0 0 1 4 1.3C16 16.5 12 19 12 19z"/>',
  'Adult Day Programs': '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  'Adaptive Clothing & Medical Equipment': '<path d="M8 3l-5 4 3 3 2-1v12h8V9l2 1 3-3-5-4a4 4 0 0 1-8 0z"/>',
  'Symptom Management': '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  'Clinical Trials': '<path d="M9 3v6l-5 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-5-9V3M8 3h8"/>',
  'Genetic Counseling & Family Planning': '<path d="M7 3c0 4 10 5 10 9s-10 5-10 9M17 3c0 4-10 5-10 9s10 5 10 9M8 7h8M8 17h8"/>',
  'HD News & Research': '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/>',
  'Center of Excellence': '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><path d="M12 7v6M9 10h6"/>'
};
function resPic(r, big) {
  var url = resUrl(r), v = RES_IMG[url] || RES_IMG[url.replace(/\/$/, '')] || RES_IMG[url + '/'] || '';
  var cat = (r["Category"] || "").trim();
  var ic = '<svg class="ci" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (CAT_ICON[cat] || CAT_ICON['Support Groups & Organizations']) + '</svg>';
  if (!v) return { cls: '', html: ic };
  var logo = v.indexOf('i:') === 0, src = logo ? v.slice(2) : v;
  if (!logo && /logo|favicon|icon/i.test(src)) logo = true;
  return { cls: logo ? ' has-logo' : ' has-photo', html: ic + '<img class="' + (logo ? 'lg' : 'ph') + '" src="' + escHtml(src) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="var p=this.parentNode;p.classList.remove(\'has-logo\',\'has-photo\');p.classList.add(\'fail\');this.remove()">' };
}

var shownResources = [];
function resInitials(n) { var w = String(n || '').replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(function(x) { return x && !/^(the|of|and|for|a|an|in|at)$/i.test(x); }); return ((w[0] || '?').charAt(0) + (w[1] ? w[1].charAt(0) : '')).toUpperCase(); }
function resUrl(r) { var link = (r["Link to Resource"] || "").trim(); return link && !/^https?:/i.test(link) ? "https://" + link : link; }
function resInList(r) { var m = pkLoad(), n = r["Resource"]; return m.i.some(function(x) { return x.n === n; }); }
function resCard(r) {
  var i = shownResources.length; shownResources.push(r);
  var cat = (r["Category"] || "").trim(), cc = ccol(cat), url = resUrl(r);
  var tags = (r["Tags"] || "").split(",").map(function(t) { return t.trim(); }).filter(Boolean).slice(0, 3);
  var on = resInList(r);
  var pic = resPic(r);
  return '<div class="shop-card"><button type="button" class="shop-img' + pic.cls + '" style="background:linear-gradient(135deg,' + cc.bg + ',' + cc.bg + 'bb)" onclick="openResource(' + i + ')" aria-label="Details for ' + escHtml(r["Resource"]) + '">' + (cat ? '<em>' + escHtml(cat) + '</em>' : '') + pic.html + '</button>' +
    '<div class="shop-body"><button type="button" class="shop-name" onclick="openResource(' + i + ')">' + escHtml(r["Resource"]) + '</button>' +
    (r["Location"] ? '<span class="shop-loc">' + escHtml(r._locLabel || r["Location"]) + '</span>' : '') +
    (r["Description"] ? '<p class="shop-desc">' + escHtml(r["Description"]) + '</p>' : '') +
    (tags.length ? '<div class="shop-tags">' + tags.map(function(t) { return '<span>' + escHtml(t) + '</span>'; }).join('') + '</div>' : '') +
    '<div class="shop-acts"><button type="button" class="shop-add' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="resToggle(' + i + ',this)">' + (on ? '&#10003; Saved' : '&#9825; Save') + '</button>' +
    '<button type="button" class="shop-more" onclick="openResource(' + i + ')">Details</button>' + '</div></div></div>';
}
function resPickFrom(r) {
  var d = String(r["Description"] || ''), first = d.split(/(?<=\.)\s/)[0] || d;
  return { n: String(r["Resource"]).slice(0, 80), u: pkSafeUrl(resUrl(r)), k: 'help', w: first.slice(0, 240) };
}
function resToggle(i, btn) {
  var r = shownResources[i]; if (!r) return;
  var m = pkLoad(), n = r["Resource"], at = -1;
  m.i.forEach(function(x, j) { if (x.n === n) at = j; });
  if (at >= 0) { m.i.splice(at, 1); } else { m.i.push(resPickFrom(r)); if (btn) sparkle(btn); }
  pkStore(); updateCart(); try { svToast(at < 0); } catch (e) {}
  if (btn) { var on = at < 0; btn.classList.toggle('on', on); btn.innerHTML = on ? '&#10003; Saved' : '&#9825; Save'; btn.setAttribute('aria-pressed', String(on)); }
  var rb = document.getElementById('rd-add'); if (rb) { rb.textContent = at < 0 ? 'Saved to My Plan' : 'Save to My Plan'; }
}
function updateCart() {
  var n = pkLoad().i.length, pill = document.getElementById('cart-pill'), c = document.getElementById('cart-n');
  if (c) c.textContent = n; if (pill) pill.classList.toggle('has', n > 0);
}
function openResource(i) {
  var r = shownResources[i]; if (!r) return;
  var cat = (r["Category"] || "").trim(), cc = ccol(cat), url = resUrl(r), host = url ? url.replace(/^https?:\/\//, '').split('/')[0] : '';
  var tags = (r["Tags"] || "").split(",").map(function(t) { return t.trim(); }).filter(Boolean);
  var notes = String(r["Notes"] || '').split('|').map(function(x) { return x.trim(); }).filter(Boolean);
  var on = resInList(r);
  openReader(cat || 'Resource', cc.bg,
    (function() { var pic = resPic(r); return '<div class="shop-img' + pic.cls + '" style="position:relative;height:190px;border-radius:16px;margin:0 0 14px;background:linear-gradient(135deg,' + cc.bg + ',' + cc.bg + 'bb)">' + pic.html + '</div>'; })() +
    '<h2 id="rd-title">' + escHtml(r["Resource"]) + '</h2><p class="rd-meta">' + escHtml([r._locLabel || r["Location"], cat].filter(Boolean).join(' · ')) + '</p>' +
    (r["Description"] ? '<div class="rd-body"><p>' + escHtml(r["Description"]) + '</p></div>' : '') +
    (notes.length ? '<h3>Good to know</h3><ul class="rd-sites">' + notes.map(function(x) { return '<li>' + escHtml(x) + '</li>'; }).join('') + '</ul>' : '') +
    (tags.length ? '<div class="shop-tags" style="margin:14px 0">' + tags.map(function(t) { return '<span>' + escHtml(t) + '</span>'; }).join('') + '</div>' : '') +
    '<div class="rd-cta"><button type="button" class="btn-plum" id="rd-add" onclick="resToggle(' + i + ');renderResources()">' + (on ? 'Saved to My Plan' : 'Save to My Plan') + '</button>' + (url ? '<a class="btn-line" href="' + escHtml(url) + '" target="_blank" rel="noopener">Visit ' + escHtml(host) + '</a>' : '') + '</div>' +
    '<div class="rd-credit">Listed in HDVA’s Virginia HD Resource Directory. Details can change, so call ahead. Something out of date? Email huntingtonsdiseaseva@gmail.com.</div>' + '<p class="rd-report"><button type="button" onclick="reportProblem(' + escHtml(JSON.stringify(String(r["Resource"]))).replace(/'/g, '&#39;') + ')">Something wrong with this listing? Tell us</button></p>');
}

// ── VETERANS ──────────────────────────────────────────────────────────────
const vetResources = EMBEDDED_RESOURCES.filter(r =>
  (r["Category"]||"").trim() === "Veterans" || (r["Tags"]||"").includes("Veterans")
);

function populateVetFilters() {
  const cats = [...new Set(nonVetResources.concat(vetResources).map(r => r["Category"]||"").filter(Boolean))].sort();
  const cf = document.getElementById('vet-catFilter');
  cats.forEach(c => { const o=document.createElement('option'); o.value=c; o.textContent=c; cf.appendChild(o); });
  document.getElementById('vet-total').textContent = vetResources.length;
}

function renderVeterans() {
  const q = document.getElementById('vet-search').value.toLowerCase();
  const cat = document.getElementById('vet-catFilter').value;
  const filtered = vetResources.filter(r => {
    if (cat && (r["Category"]||"").trim() !== cat) return false;
    if (q && !((r["Resource"]||"") + ' ' + (r["Description"]||"") + ' ' + (r["Tags"]||"")).toLowerCase().includes(q)) return false;
    return true;
  }).slice().sort((a,b) => (a["Resource"]||"").localeCompare(b["Resource"]||""));
  document.getElementById('vet-count').textContent = filtered.length + ' of ' + vetResources.length + ' veteran resources';
  const list = document.getElementById('vet-list');
  list.className = 'shop'; list.removeAttribute('style');
  list.innerHTML = filtered.map(r => resCard(Object.assign({}, r, { "Category": ((r["Category"]||"").trim() === 'Veterans' ? 'Financial & Legal' : r["Category"]), "Tags": (r["Tags"]||"").split(',').map(t => t.trim()).filter(t => t && !/^Veterans( Only)?$/.test(t)).join(', ') }))).join('');
}

// ── HD CLINICS & DOCTORS ──────────────────────────────────────────────────
let activeClinic = centers[0].id;

function renderPills() {
  document.getElementById('clinic-pills').innerHTML = centers.map(c => `
    <button class="cpill" onclick="selectClinic('${c.id}')"
      style="border-color:${activeClinic===c.id?c.color:'#ccc'};background:${activeClinic===c.id?c.color:'white'};color:${activeClinic===c.id?'white':'#444'}">
      <div class="cpill-name">${c.shortName}</div>
      <div class="cpill-tag">${c.tag}</div>
    </button>`).join('');
}

function goRegion(id) { selectClinic(id); var s = document.getElementById('region-sec'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
function selectClinic(id) { activeClinic=id; renderPills(); renderClinicCard(); renderSupportingProviders(id); }

var COE_NAME_MAP = [[/VCU Parkinson/i, 'vcu'], [/UVA Parkinson/i, 'uva'], [/Carilion/i, 'carilion'], [/Duke/i, 'duke'], [/Vanderbilt/i, 'vanderbilt'], [/Georgetown/i, 'georgetown'], [/Johns Hopkins/i, 'hopkins']];
function coeIdFor(name) { for (var i = 0; i < COE_NAME_MAP.length; i++) if (COE_NAME_MAP[i][0].test(name)) return COE_NAME_MAP[i][1]; return ''; }
function renderClinicCard() {
  const c = centers.find(x => x.id === activeClinic);
  if (!c) return;
  var tel = function(p) { return 'tel:' + String(p).replace(/[^\d]/g, ''); };
  document.getElementById('clinic-card').innerHTML = '<div class="rg"><div class="rg-head"><h3>' + escHtml(c.name) + '</h3><div class="rg-badges">' + (c.badges || []).map(function(b) { return '<span>' + escHtml(b) + '</span>'; }).join('') + '</div></div><div class="rg-grid">' +
    c.providers.map(function(p) {
      var cid = coeIdFor(p.name), coe = cid && COE.filter(function(x) { return x.id === cid; })[0];
      if (coe) {
        return '<div class="rg-card rg-coe"><span class="rg-k">' + (coe.hdsa ? 'HDSA Center of Excellence' : 'Dedicated HD program') + '</span><b>' + escHtml(coe.name) + '</b><span class="rg-w">' + escHtml(coe.where) + ' &middot; ' + escHtml(coe.address) + '</span>' +
          '<span class="rg-n">Full care team, clinical trials and caregiver support on its profile.</span><div class="rg-acts"><a href="' + tel(coe.book) + '">Call ' + escHtml(coe.book) + '</a><button type="button" onclick="goCenter(\'' + coe.id + '\')">See full profile &rarr;</button></div></div>';
      }
      return '<div class="rg-card">' + (p.warning ? '<div class="rg-warn">' + escHtml(p.warning) + '</div>' : '') + '<span class="rg-k">' + escHtml(p.practice || '') + '</span><b>' + escHtml(p.name) + '</b>' +
        '<span class="rg-w">' + escHtml(p.address || '') + (p.altAddress ? '<br>' + escHtml(p.altAddress) : '') + '</span>' +
        ((p.badges || []).length ? '<div class="rg-tags">' + p.badges.map(function(b) { return '<span>' + escHtml(b) + '</span>'; }).join('') + '</div>' : '') +
        (p.hdClinicDay ? '<span class="rg-day">' + escHtml(p.hdClinicDay) + '</span>' : '') +
        (p.services && p.services.length ? '<ul>' + p.services.map(function(x) { return '<li>' + escHtml(x) + '</li>'; }).join('') + '</ul>' : '') +
        (p.notes ? '<p class="rg-notes">' + escHtml(p.notes).replace(/ \| /g, '<br>') + '</p>' : '') +
        '<div class="rg-acts">' + (p.phone ? '<a href="' + tel(p.phone) + '">Call ' + escHtml(p.phone) + '</a>' : '') + (p.altPhone ? '<a href="' + tel(p.altPhone) + '">Alt ' + escHtml(p.altPhone) + '</a>' : '') + (p.email ? '<a href="mailto:' + escHtml(p.email) + '">Email</a>' : '') + (p.website ? '<a href="' + escHtml(p.website) + '" target="_blank" rel="noopener">Website</a>' : '') + '</div></div>';
    }).join('') + '</div></div>';
}

function renderNational() {
  document.getElementById('nat-cards').innerHTML = '<div class="sp-grid">' + NATIONAL_RESOURCES.map(function(r) {
    return '<div class="sp-card"><b>' + escHtml(r.name) + '</b><p>' + escHtml(r.role) + '</p><div class="sp-acts">' + (r.phone ? '<a href="tel:' + String(r.phone).replace(/[^\dA-Z]/g, '') + '">' + escHtml(r.phone) + '</a>' : '') + (r.url ? '<a href="' + escHtml(r.url) + '" target="_blank" rel="noopener">' + escHtml(r.url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]) + '</a>' : '') + '</div></div>';
  }).join('') + '</div>';
}

// ── CLINICAL TRIALS TAB ──────────────────────────────────────────────
const trialsResources = EMBEDDED_RESOURCES.filter(r => (r["Category"]||"").trim() === "Clinical Trials")
  .slice().sort((a,b) => (a["Resource"]||"").localeCompare(b["Resource"]||""));

let allLiveTrials = [];
let activeTrialsSection = 'live';

const trialsSections = [
  { id: 'live',     label: ' Active Trials',         color: '#1a5c3a', tag: 'Worldwide' },
  { id: 'virginia', label: ' VA & Nearby States Trial Sites', color: '#1e3a6e', tag: 'VA & Nearby States' },
  { id: 'tools',    label: ' Research Tools',        color: '#6b2d6b', tag: '' },
];

// Virginia HD trial sites (VCU & UVA Centers of Excellence)
const vaTrialSites = [
  {
    name: "VCU Parkinson's & Movement Disorders Center",
    subtitle: "HDSA Center of Excellence — Richmond",
    address: "11958 W. Broad St., Henrico, VA 23233",
    phone: "(804) 627-1398",
    email: "",
    website: "https://parkinsons.vcu.edu/",
    notes: "Research Coordinator: Ginger Norris, contact for Enroll-HD and FALCON-HD | Ask your VCU HD neurologist about currently enrolling trials at this site",
    color: "#1e3a6e",
    accent: "#e8f0fa",
  },
  {
    name: "UVA Health Adult Neurology — HD Program",
    subtitle: "HDSA Center of Excellence — Charlottesville",
    address: "1221 Lee St, Adult Neurology 4th Floor, Charlottesville, VA 22903",
    phone: "(434) 297-5711",
    email: "DLM3W@uvahealth.org",
    website: "https://hdsa.org/hdsaceouva/",
    notes: "Director: Dr. W. Alex Dalrymple, MD | Coordinator: Dana Morrissey, MSW, MPH | Ask your UVA HD neurologist about currently enrolling trials at this site",
    color: "#2a5c8a",
    accent: "#e6f0f8",
  },
  {
    name: "Johns Hopkins HD Center of Excellence",
    subtitle: "HDSA Center of Excellence — Baltimore, MD (~3.5 hrs from Richmond, ~1 hr from Northern VA)",
    address: "600 N. Wolfe Street, Meyer Building, Suite 2-181, Baltimore, MD 21287",
    phone: "(410) 955-2398",
    email: "adailey4@jhmi.edu",
    website: "https://www.hopkinsmedicine.org/psychiatry/specialty-areas/huntingtons-disease",
    notes: "Director: Dr. Jee Bang, MD, MPH | Co-Director: Dr. Christopher A. Ross, MD, PhD | Clinic Coordinator: Arletta Dailey | Social Worker: Anjana Chacko, LCSW-C (410-955-2497 | achacko1@jhmi.edu) | Evaluation clinic every Tuesday 1–4pm | To inquire about trials email: hdresearch@jhmi.edu | Telehealth available for follow-up | Accepts Medicare and Medicaid with sliding scale",
    color: "#002d72",
    accent: "#e6eaf5",
  },
  {
    name: "Vanderbilt University Medical Center HD Program",
    subtitle: "HDSA Center of Excellence — Nashville, TN (~6 hrs from SW Virginia)",
    address: "2220 Pierce Avenue, Suite B1053, Nashville, TN 37232",
    phone: "(615) 936-1924",
    email: "spencer.diehl@vumc.org",
    website: "https://www.vanderbilthealth.com/program/huntingtons-disease",
    notes: "Social Worker: Spencer Diehl | Social Worker: Elisa (Ely) Cancino (elisa.cancino@vumc.org | 615-936-6302) | To inquire about clinical trials at Vanderbilt, email the HD clinic directly | Partnered with Erlanger Health System (Chattanooga) to expand regional access | Telehealth available | Level 1 HDSA Center of Excellence",
    color: "#866300",
    accent: "#fdf6e3",
  },
];

function renderTrialsPills() {
  document.getElementById('trials-pills').innerHTML = trialsSections.map(s => `
    <button class="cpill" onclick="selectTrialsSection('${s.id}')"
      style="border-color:${activeTrialsSection===s.id?s.color:'#ccc'};background:${activeTrialsSection===s.id?s.color:'white'};color:${activeTrialsSection===s.id?'white':'#444'}">
      <div class="cpill-name">${s.label}</div>
      ${s.tag ? `<div class="cpill-tag">${s.tag}</div>` : '<div class="cpill-tag"> </div>'}
    </button>`).join('');
}

function selectTrialsSection(id) {
  activeTrialsSection = id;
  renderTrialsPills();
  document.querySelectorAll('.trials-section').forEach(s => s.style.display = 'none');
  document.getElementById('trials-section-' + id).style.display = 'block';
}

async function loadLiveTrials() {
  const CT_API = 'https://clinicaltrials.gov/api/v2/studies?query.cond=Huntington+Disease&filter.overallStatus=RECRUITING,NOT_YET_RECRUITING&pageSize=100&sort=LastUpdatePostDate:desc';
  // Try direct first, fall back to CORS proxy if blocked
  const url = CT_API;
  async function tryFetch(fetchUrl) {
    const res = await fetch(fetchUrl, { headers: { 'Accept': 'application/json' }, signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  async function tryAllOrigins(apiUrl) {
    const res = await fetch('https://api.allorigins.win/get?url=' + encodeURIComponent(apiUrl), { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error('allorigins HTTP ' + res.status);
    const wrapper = await res.json();
    return JSON.parse(wrapper.contents);
  }

  try {
    let data;
    const proxies = [
      () => tryFetch(CT_API),
      () => tryFetch('https://corsproxy.io/?' + encodeURIComponent(CT_API)),
      () => tryAllOrigins(CT_API),
      () => tryFetch('https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(CT_API)),
    ];
    let lastErr;
    const TRIALS_CACHE_KEY = 'hdva_trials_cache_v1';
    let tcache = null;
    try { tcache = JSON.parse(localStorage.getItem(TRIALS_CACHE_KEY) || 'null'); } catch (e) {}
    if (tcache && tcache.studies && Date.now() - tcache.saved < 6 * 60 * 60 * 1000) {
      data = { studies: tcache.studies }; // cached for 6 hours
    } else {
      // Try the direct API first; start the proxies too if it is slow, and use the first answer.
      const withData = function(p) { return p.then(function(d) { if (!d || !d.studies) throw new Error('no studies'); return d; }); };
      const later = function(ms, fn) { return new Promise(function(r) { setTimeout(r, ms); }).then(fn); };
      try {
        data = await firstSuccess([
          withData(proxies[0]()),
          withData(later(2500, proxies[1])),
          withData(later(2500, proxies[2])),
          withData(later(4000, proxies[3]))
        ]);
        try { localStorage.setItem(TRIALS_CACHE_KEY, JSON.stringify({ saved: Date.now(), studies: data.studies })); } catch (e) {}
      } catch (e) {
        lastErr = e;
        if (tcache && tcache.studies) data = { studies: tcache.studies }; // stale is better than nothing
      }
    }
    if (!data || !data.studies) throw lastErr || new Error('All proxies failed');
    allLiveTrials = data.studies || [];
    try { renderHomeTrials(); } catch (e) {}
    document.getElementById('trials-live-loading').style.display = 'none';
    filterLiveTrials();
    renderVATrialSites();
  } catch(e) {
    console.error('ClinicalTrials API error:', e);
    document.getElementById('trials-live-loading').innerHTML =
      '<div style="padding:16px;background:#f5f0f8;border:1px solid #d0b8d8;border-radius:5px;font-size:13px;line-height:1.6">' +
      '<strong>Live trial data could not be loaded automatically.</strong><br><br>' +
      ' <a href="https://clinicaltrials.gov/search?viewType=Card&cond=Huntington+Disease&aggFilters=status:rec%20nre" ' +
      'target="_blank" style="color:#1a5c3a;font-weight:600">View all active & recruiting HD trials on ClinicalTrials.gov →</a><br><br>' +
      ' <a href="https://hdtrialfinder.org" target="_blank" style="color:#1a5c3a;font-weight:600">Search HD-specific trials on HD TrialFinder →</a><br><br>' +
      '<span style="color:#5F5670;font-size:12px">Use the Research Tools tab above for more ways to find HD trials near you.</span>' +
      '</div>';
  }
}

function trialCard(s) {
  const proto = s.protocolSection || {};
  const id = proto.identificationModule || {};
  const status = proto.statusModule || {};
  const design = proto.designModule || {};
  const desc = proto.descriptionModule || {};
  const contacts = proto.contactsLocationsModule || {};
  const sponsor = proto.sponsorCollaboratorsModule || {};
  const nctId = id.nctId || '';
  const title = id.briefTitle || 'Unknown Title';
  const overallStatus = status.overallStatus || '';
  const phase = (design.phases||[]).join(', ') || '';
  const summary = desc.briefSummary || '';
  const startDate = status.startDateStruct?.date || '';
  const completionDate = status.primaryCompletionDateStruct?.date || '';
  const sponsorName = sponsor.leadSponsor?.name || '';
  const centralContacts = contacts.centralContacts || [];
  const locations = contacts.locations || [];
  const vaLocations = locations.filter(l => (l.state||l.locationState||'') === 'Virginia' || (l.country||l.locationCountry||'') === 'United States' && ['Richmond','Charlottesville','Norfolk','Roanoke','Fairfax','Alexandria'].includes(l.city||l.locationCity||''));
  const statusColor = overallStatus === 'RECRUITING' ? '#1a5c3a' : '#8B4513';
  const statusBg = overallStatus === 'RECRUITING' ? '#e8f5ec' : '#f5ede6';
  const statusLabel = overallStatus === 'RECRUITING' ? '● Recruiting' : '◐ Not Yet Recruiting';
  return `<div class="res-card">
    <div style="width:5px;background:${statusColor};flex-shrink:0"></div>
    <div class="res-body">
      <div class="res-top">
        <div>
          <span class="res-name" style="font-size:14px">${title}</span>
          <span style="margin-left:8px;padding:2px 8px;border-radius:10px;font-size:11px;font-weight:600;background:${statusBg};color:${statusColor}">${statusLabel}</span>
          ${phase ? `<span style="margin-left:6px;padding:2px 8px;border-radius:10px;font-size:11px;background:#f0eaf8;color:#6b2d6b;border:1px solid #d0b8d8">${phase}</span>` : ''}
        </div>
      </div>
      ${sponsorName ? `<p style="font-size:12px;color:#5F5670;margin-top:4px">Sponsor: ${sponsorName}</p>` : ''}
      ${summary ? `<p class="res-desc" style="margin-top:6px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${summary}</p>` : ''}
      ${startDate||completionDate ? `<p style="font-size:12px;color:#5F5670;margin-top:6px">${startDate?'Start: '+startDate:''}${startDate&&completionDate?' · ':''}${completionDate?'Est. Completion: '+completionDate:''}</p>` : ''}
      ${vaLocations.length ? `<p style="font-size:12px;color:#1a5c3a;margin-top:6px;font-weight:600"> Virginia: ${vaLocations.map(l=>`${l.facility||l.locationFacility||(l.city||l.locationCity)||''}`).join(', ')}</p>` : ''}
      ${centralContacts.length ? `<p style="font-size:12px;color:#555;margin-top:4px"> ${centralContacts[0].name||''}${centralContacts[0].phone?' · '+centralContacts[0].phone:''}${centralContacts[0].email?' · '+centralContacts[0].email:''}</p>` : ''}
      <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center"><a href="https://clinicaltrials.gov/study/${nctId}" target="_blank" rel="noreferrer" style="font-size:13px;color:#1e3a6e;text-decoration:none"> clinicaltrials.gov/study/${nctId}</a>${svBtn('trial', String(title).replace(/<[^>]*>/g, ''), 'https://clinicaltrials.gov/study/' + nctId, (overallStatus === 'RECRUITING' ? 'Recruiting' : 'Not yet recruiting') + (vaLocations.length ? ' · Virginia site' : ''))}</div>
    </div>
  </div>`;
}

function filterLiveTrials() {
  const q = (document.getElementById('trials-search').value||'').toLowerCase();
  const statusFilter = document.getElementById('trials-status-filter').value;
  const filtered = allLiveTrials.filter(s => {
    const proto = s.protocolSection || {};
    const id = proto.identificationModule || {};
    const status = proto.statusModule || {};
    const title = (id.briefTitle||'').toLowerCase();
    const summary = (proto.descriptionModule?.briefSummary||'').toLowerCase();
    if (statusFilter && (status.overallStatus||'') !== statusFilter) return false;
    if (q && !title.includes(q) && !summary.includes(q)) return false;
    return true;
  });
  document.getElementById('trials-live-count').textContent = `(${filtered.length} trials)`;
  document.getElementById('trials-live-list').innerHTML = filtered.map(trialCard).join('') ||
    '<p style="padding:16px;color:#5F5670;font-size:13px">No trials match your search.</p>';
}

function renderVATrialSites() {
  // Show VA-located trials from live data
  const vaTrials = allLiveTrials.filter(s => {
    const locs = (s.protocolSection?.contactsLocationsModule?.locations||[]);
    return locs.some(l => (l.state||l.locationState) === 'Virginia');
  });

  const sitesHtml = vaTrialSites.map(site => {
    const siteTrials = allLiveTrials.filter(s => {
      const locs = (s.protocolSection?.contactsLocationsModule?.locations||[]);
      return locs.some(l => (l.state||l.locationState) === 'Virginia' &&
        (l.facility||l.locationFacility||'').toLowerCase().includes(site.name.split(' ')[0].toLowerCase()) ||
        (l.city||l.locationCity||'') === (site.address.includes('Charlottesville') ? 'Charlottesville' : 'Richmond')
      );
    });
    return `<div class="ccard" style="border-color:${site.color};margin-top:0">
      <div class="ccard-hdr" style="background:${site.color}">
        <h2 style="font-size:17px">${site.name}</h2>
        <div style="margin-top:4px;font-size:13px;opacity:.85">${site.subtitle}</div>
        <div class="cbadges" style="margin-top:10px"><span class="cbadge">HDSA Center of Excellence</span><span class="cbadge">${siteTrials.length > 0 ? siteTrials.length+' Active Trial(s)' : 'Contact for current trials'}</span></div>
      </div>
      <div style="padding:14px 20px;font-size:13px;display:flex;flex-wrap:wrap;gap:14px;color:#555;background:${site.accent}">
        <span> ${site.address}</span>
        <span> ${site.phone}</span>
        ${site.email ? `<span> <a href="mailto:${site.email}" style="color:${site.color}">${site.email}</a></span>` : ''}
        <span> <a href="${site.website}" target="_blank" style="color:${site.color}">Website</a></span>
      </div>
      <div style="padding:10px 20px 6px;font-size:12px;color:#5F5670;font-style:italic;background:${site.accent};border-top:1px solid ${site.color}22"> ${site.notes}</div>
      ${siteTrials.length ? `<div style="padding:12px 20px 16px">
        <div style="font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${site.color};margin-bottom:10px">Currently Active Trials at This Site</div>
        <div style="display:flex;flex-direction:column;gap:10px">${siteTrials.map(trialCard).join('')}</div>
      </div>` : `<div style="padding:12px 20px 16px;font-size:13px;color:#5F5670">Contact the center directly to ask about currently enrolling trials at this location.</div>`}
    </div>`;
  }).join('<div style="height:16px"></div>');

  document.getElementById('trials-va-list').innerHTML = sitesHtml;
}

function renderTrialsResources() {
  const cc = CATEGORY_COLORS["Clinical Trials"] || CATEGORY_COLORS["default"];
  document.getElementById('trials-resources-list').innerHTML = trialsResources.map(r => {
    const link = (r["Link to Resource"]||"").trim();
    const url = link && !link.startsWith("http") ? "https://"+link : link;
    const tags = (r["Tags"]||"").split(",").map(t=>t.trim()).filter(Boolean);
    return `<div class="res-card">
      <div class="res-stripe" style="background:${cc.bg}"></div>
      <div class="res-body">
        <div class="res-top">
          <span class="res-name">${r["Resource"]}</span>
          ${r["Location"] ? `<span class="res-loc"> ${r["Location"]}</span>` : ''}
        </div>
        ${r["Description"] ? `<p class="res-desc">${r["Description"]}</p>` : ''}
        ${r["Notes"] ? `<p class="res-note"> ${r["Notes"]}</p>` : ''}
        ${tags.length ? `<div class="res-tags">${tags.map(t=>`<span class="res-tag">${t}</span>`).join('')}</div>` : ''}
        ${url ? `<div class="res-link"><a href="${url}" target="_blank" rel="noreferrer"> ${url.replace(/^https?:\/\//, '').split('/')[0]}</a></div>` : ''}
      </div>
    </div>`;
  }).join('');
}

function renderTrials() {
  renderTrialsPills();
  renderTrialsResources();
}

// ── HD NEWS TAB ───────────────────────────────────────────────────────────
let allNewsItems = [];
let activeNewsSource = 'all';
let newsLoaded = false;

const NEWS_SOURCES = [
  {
    id: 'hdbuzz',
    label: 'HDBuzz',
    color: '#5b2d8e',
    rss: 'https://en.hdbuzz.net/rss/',
    fallback: 'https://en.hdbuzz.net/'
  },
  {
    id: 'hdnews',
    label: 'HD News',
    color: '#1e3a8a',
    rss: 'https://huntingtonsdiseasenews.com/feed/',
    fallback: 'https://huntingtonsdiseasenews.com/'
  },
  {
    id: 'hdsa',
    label: 'HDSA',
    color: '#0f766e',
    rss: 'https://hdsa.org/news/feed/',
    fallback: 'https://hdsa.org/news/'
  },
  {
    id: 'googlenews',
    label: 'Google News',
    color: '#b45309',
    rss: 'https://news.google.com/rss/search?q=huntingtons+disease&hl=en-US&gl=US&ceid=US:en',
    fallback: 'https://news.google.com/search?q=huntingtons+disease'
  }
];

const NEWS_CACHE_KEY = 'hdva_news_cache_v2';
const NEWS_CACHE_MAX_AGE = 30 * 60 * 1000; // refresh feeds every 30 minutes

// Resolve with the first fetch that succeeds; reject only if every one fails.
function firstSuccess(promises) {
  return new Promise(function(resolve, reject) {
    let left = promises.length;
    if (!left) reject(new Error('no sources'));
    promises.forEach(function(p) {
      p.then(resolve, function() { if (--left === 0) reject(new Error('all sources failed')); });
    });
  });
}

function fetchFeedText(url, ms) {
  return fetch(url, { signal: AbortSignal.timeout(ms) }).then(async function(res) {
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const ct = res.headers.get('content-type') || '';
    const raw = ct.includes('json') ? ((await res.json()).contents || '') : await res.text();
    if (!raw || raw.indexOf('<item') < 0) throw new Error('no items');
    return raw;
  });
}

async function fetchRSS(source) {
  // Ask all proxies at once and use whichever answers first.
  const enc = encodeURIComponent(source.rss);
  const raw = await firstSuccess([
    fetchFeedText(PROXY_BASE + '/api/rss?url=' + enc, 8000),
    new Promise(function(r) { setTimeout(r, 1500); }).then(function() { return fetchFeedText('https://api.allorigins.win/get?url=' + enc, 8000); }),
    new Promise(function(r) { setTimeout(r, 1500); }).then(function() { return fetchFeedText('https://corsproxy.io/?' + enc, 8000); })
  ]);
  const doc = new DOMParser().parseFromString(raw, 'text/xml');
  const items = Array.from(doc.querySelectorAll('item')).slice(0, 10);
  return items.map(item => {
    const title = item.querySelector('title')?.textContent?.trim() || '';
    const link = item.querySelector('link')?.textContent?.trim() || source.fallback;
    const pubDate = item.querySelector('pubDate')?.textContent?.trim() || '';
    const rawDesc = item.querySelector('description')?.textContent || '';
    const rawContent = (item.getElementsByTagName('content:encoded')[0] || {}).textContent || '';
    const sum = newsText(rawDesc || rawContent).substring(0, 900);
    const desc = sum.substring(0, 200);
    const img = newsImage(item, rawDesc + ' ' + rawContent);
    const date = pubDate ? new Date(pubDate) : null;
    const ts = date && !isNaN(date) ? date.getTime() : 0;
    const dateStr = ts ? date.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}) : '';
    return { title: newsText(title), link, desc, sum, img, dateStr, ts, source: source.id, sourceLabel: source.label, color: source.color, home: source.fallback };
  }).filter(i => i.title);
}

function showNewsItems(items) {
  allNewsItems = items.slice().sort(function(a, b) { return (b.ts || 0) - (a.ts || 0); });
  document.getElementById('news-loading').style.display = 'none';
  renderNews();
  paintHomeNews();
}

async function loadNews() {
  // Show saved headlines instantly, then refresh in the background.
  let cache = null;
  try { cache = JSON.parse(localStorage.getItem(NEWS_CACHE_KEY) || 'null'); } catch (e) {}
  const hasCache = !!(cache && cache.items && cache.items.length);
  if (hasCache) showNewsItems(cache.items);
  if (hasCache && Date.now() - cache.saved < NEWS_CACHE_MAX_AGE) return;

  const fresh = [];
  await Promise.allSettled(NEWS_SOURCES.map(function(s) {
    return fetchRSS(s).then(function(items) {
      if (!items.length) return;
      fresh.push.apply(fresh, items);
      showNewsItems(fresh); // each feed appears as soon as it arrives
    }).catch(function(e) { console.log('RSS failed for ' + s.label + ':', e.message); });
  }));

  if (fresh.length) {
    try { localStorage.setItem(NEWS_CACHE_KEY, JSON.stringify({ saved: Date.now(), items: fresh })); } catch (e) {}
    return;
  }
  if (hasCache) return; // keep showing saved headlines
  document.getElementById('news-loading').style.display = 'block';
  document.getElementById('news-loading').innerHTML = `
      <div style="padding:16px 18px;background:white;border:1.5px solid #ddd6fe;border-radius:10px;text-align:left">
        <p style="font-weight:700;color:#1e1b4b;margin-bottom:8px">Live news feeds could not load automatically.</p>
        <p style="font-size:13px;color:#4B5563;margin-bottom:12px">Browser security restrictions may block external RSS feeds. Visit these sources directly:</p>
        <div style="display:flex;flex-direction:column;gap:10px">
          <a href="https://en.hdbuzz.net" target="_blank"
            style="display:flex;align-items:center;gap:10px;padding:12px 16px;background:#ede9fe;border:1.5px solid #c4b5fd;border-radius:8px;text-decoration:none;color:#1e1b4b">
            <span style="font-size:20px"></span>
            <div><div style="font-weight:700;color:#4c1d95">HDBuzz</div><div style="font-size:12px;color:#4B5563">Research news in plain language, by scientists</div></div>
          </a>
          <a href="https://huntingtonsdiseasenews.com" target="_blank"
            style="display:flex;align-items:center;gap:10px;padding:12px 16px;background:#e0e7ff;border:1.5px solid #a5b4fc;border-radius:8px;text-decoration:none;color:#1e1b4b">
            <span style="font-size:20px"></span>
            <div><div style="font-weight:700;color:#1e3a8a">Huntington's Disease News</div><div style="font-size:12px;color:#4B5563">Daily HD news and patient stories</div></div>
          </a>
          <a href="https://hdsa.org/news/" target="_blank"
            style="display:flex;align-items:center;gap:10px;padding:12px 16px;background:#d1fae5;border:1.5px solid #6ee7b7;border-radius:8px;text-decoration:none;color:#1e1b4b">
            <span style="font-size:20px"></span>
            <div><div style="font-weight:700;color:#065f46">HDSA News</div><div style="font-size:12px;color:#4B5563">Official HDSA announcements and advocacy</div></div>
          </a>
          <a href="https://news.google.com/search?q=huntingtons+disease" target="_blank"
            style="display:flex;align-items:center;gap:10px;padding:12px 16px;background:#fef3c7;border:1.5px solid #fbbf24;border-radius:8px;text-decoration:none;color:#1e1b4b">
            <span style="font-size:20px"></span>
            <div><div style="font-weight:700;color:#92400e">Google News</div><div style="font-size:12px;color:#4B5563">Latest HD news from across the web</div></div>
          </a>
        </div>
      </div>`;
}

function filterNews(btn) {
  document.querySelectorAll('.news-filter-btn').forEach(b => {
    b.style.background = '#f5f3ff';
    b.style.color = '#4c1d95';
    b.style.borderColor = '#c4b5fd';
  });
  btn.style.background = '#7c3aed';
  btn.style.color = 'white';
  btn.style.borderColor = '#7c3aed';
  activeNewsSource = btn.dataset.source;
  renderNews();
}

function renderNews() {
  document.querySelectorAll('[data-source]').forEach(function(b) { var src = b.dataset.source; if (src && src !== 'all') b.style.display = allNewsItems.some(function(i) { return i.source === src; }) ? '' : 'none'; });
  const filtered = activeNewsSource === 'all' ? allNewsItems : allNewsItems.filter(i => i.source === activeNewsSource);
  const nd = document.getElementById('np-date');
  if (nd) nd.textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) + ' · Tap any story to read it here';
  const box = document.getElementById('news-list');
  if (!filtered.length) { box.innerHTML = '<p style="color:#6B6478;padding:16px;font-size:13px">No articles found for this source.</p>'; return; }
  const idx = function(it) { return allNewsItems.indexOf(it); };
  const im = function(it, cls) { return it.img ? '<div class="im" style="background-image:url(\'' + escHtml(it.img).replace(/'/g, '%27') + '\')"></div>' : '<div class="im np-noim" style="background:' + escHtml(it.color) + '">' + escHtml((it.sourceLabel || 'N').charAt(0)) + '</div>'; };
  const src = function(it) { return '<span class="np-src" style="color:' + escHtml(it.color) + '">' + escHtml(it.sourceLabel) + (it.dateStr ? ' <i>· ' + escHtml(it.dateStr) + '</i>' : '') + '</span>'; };
  const lead = filtered[0];
  box.innerHTML = '<button type="button" class="np-lead" onclick="openNews(' + idx(lead) + ')">' + im(lead) + '<div class="tx">' + src(lead) + '<h3>' + escHtml(lead.title) + '</h3><p>' + escHtml((lead.sum || lead.desc || '').substring(0, 280)) + ((lead.sum || '').length > 280 ? '…' : '') + '</p></div></button>' +
    '<div class="np-grid">' + filtered.slice(1).map(function(it) {
      return '<button type="button" class="np-card" onclick="openNews(' + idx(it) + ')">' + im(it) + '<div class="tx">' + src(it) + '<h4>' + escHtml(it.title) + '</h4>' + (it.desc ? '<p>' + escHtml(it.desc) + (it.desc.length >= 200 ? '…' : '') + '</p>' : '') + '</div></button>';
    }).join('') + '</div>';
}
function newsText(html) {
  var d = document.createElement('div'); d.innerHTML = String(html || '').replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '');
  return (d.textContent || '').replace(/\s+/g, ' ').replace(/The post .* appeared first on .*$/i, '').trim();
}
function newsImage(item, html) {
  var u = '';
  var mc = item.getElementsByTagName('media:content')[0] || item.getElementsByTagName('media:thumbnail')[0];
  if (mc) u = mc.getAttribute('url') || '';
  if (!u) { var en = item.querySelector('enclosure'); if (en && /image/.test(en.getAttribute('type') || 'image')) u = en.getAttribute('url') || ''; }
  if (!u) { var m = String(html).match(/<img[^>]+src=["']([^"']+)["']/i); if (m) u = m[1]; }
  return /^https:\/\//.test(u) ? u : '';
}

// ── IN-SITE READER ───────────────────────────────────────────────────────
var readerReturn = null;
function openReader(kicker, color, html) {
  var r = document.getElementById('reader');
  readerReturn = document.activeElement;
  document.getElementById('rd-kick').textContent = kicker; document.getElementById('rd-kick').style.color = color || '#5B2D8E';
  document.getElementById('rd-content').innerHTML = html;
  r.hidden = false; r.classList.add('open'); document.body.style.overflow = 'hidden';
  var pnl = document.getElementById('rd-panel'); pnl.scrollTop = 0; pnl.focus();
  try { history.pushState({ reader: 1 }, ''); } catch (e) {}
}
function closeReader(fromPop) {
  var r = document.getElementById('reader'); if (!r || r.hidden) return;
  r.hidden = true; r.classList.remove('open'); document.body.style.overflow = '';
  if (readerReturn && readerReturn.focus) try { readerReturn.focus(); } catch (e) {}
  if (!fromPop) try { if (history.state && history.state.reader) history.back(); } catch (e) {}
}
window.addEventListener('popstate', function() { closeReader(true); });
document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeReader(); });
function openNews(i) {
  var it = allNewsItems[i]; if (!it) return;
  var paras = String(it.sum || it.desc || '').split(/(?<=[.!?])\s+(?=[A-Z])/).reduce(function(acc, sn) { var last = acc[acc.length - 1]; if (last && last.length < 260) acc[acc.length - 1] = last + ' ' + sn; else acc.push(sn); return acc; }, []);
  var host = ''; try { host = new URL(it.link).hostname.replace(/^www\./, ''); } catch (e) {}
  openReader(it.sourceLabel, it.color,
    '<h2 id="rd-title">' + escHtml(it.title) + '</h2><p class="rd-meta">' + escHtml(it.sourceLabel) + (it.dateStr ? ' · ' + escHtml(it.dateStr) : '') + '</p>' +
    (it.img ? '<img class="rd-hero" src="' + escHtml(it.img) + '" alt="" referrerpolicy="no-referrer" onerror="this.remove()">' : '') +
    '<div class="rd-body">' + (paras.length ? paras.map(function(x) { return '<p>' + escHtml(x) + '</p>'; }).join('') : '<p>This source shares headlines only. Read the full story on their site.</p>') + '</div>' +
    '<div class="rd-credit">This summary comes from <b>' + escHtml(it.sourceLabel) + '</b>' + (host ? ' (' + escHtml(host) + ')' : '') + ', shared through their public news feed. All credit belongs to the original publisher. The full article is on their website.</div>' +
    '<div class="rd-cta"><a class="btn-plum" href="' + escHtml(it.link) + '" target="_blank" rel="noopener">Read the full story at ' + escHtml(it.sourceLabel) + '</a>' + svBtn('article', it.title, it.link, it.sourceLabel + (it.dateStr ? ' · ' + it.dateStr : ''), 'btn-line') + '<button type="button" class="btn-line" onclick="closeReader()">Back to the news</button></div>');
}

// ── HD YOUTH TAB ─────────────────────────────────────────────────────────
const YOUTH_RESOURCES = [
  {
    title: "HDYO — Huntington's Disease Youth Organization",
    groups: ["all","kids","teens","youngadults","parents","jhd"],
    color: "#be185d",
    desc: "The only global nonprofit dedicated solely to supporting young people (up to 35) impacted by HD. Offers age-specific content for kids, teens, young adults, parents, and professionals in 15 languages. Provides peer support, mentorship, educational resources, and runs youth camps worldwide. Free support available at support@hdyo.org.",
    url: "https://www.hdyo.org/",
    tags: ["Free","Global","Ages 0–35","15 Languages","Peer Support"],
    note: "Your first stop — content specifically tailored to your age group and relationship to HD."
  },
  {
    title: "HDSA National Youth Alliance (NYA)",
    groups: ["all","teens","youngadults","kids"],
    color: "#7c3aed",
    desc: "Youth-run organization within HDSA for young people ages 9–35 impacted by HD. 500+ members nationwide. Hosts NYA Day at the annual HDSA Convention with scholarships available, plus year-round retreats across the US with all travel and hotel costs covered. Mentorship program pairs new members with experienced youth.",
    url: "https://nya.hdsa.org/",
    tags: ["Ages 9–35","Free Retreats","Scholarships Available","Mentorship","Advocacy"],
    note: "NYA Board: nyaboard@gmail.com | Supervisor: mperez@hdsa.org | Retreats fully funded — transportation and hotel covered."
  },
  {
    title: "HDYO North American HD Youth Camp",
    groups: ["all","teens","youngadults"],
    color: "#be185d",
    desc: "HDYO's flagship annual summer camp in North America — held at Camp St Charles in Maryland. Free to attend! Includes swimming, rock climbing, hiking, archery, and educational workshops on HD research and coping. For young people ages ~18–25 (some flexibility). Scholarships available for travel costs. No religious component for HD camp groups.",
    url: "https://www.hdyo.org/a/881-hdyo-camp",
    tags: ["FREE","Summer Camp","Ages 18–25","Scholarships","Maryland"],
    note: "Camp contact: marisa@hdyo.org | Apply early — spots fill quickly | Travel reimbursement available"
  },
  {
    title: "HDYO International Young Adult Congress",
    groups: ["youngadults"],
    color: "#1e3a8a",
    desc: "Biennial international gathering designed by and for young people (18–35) impacted by HD. The 2025 Congress was held March 14–16 in Prague, Czech Republic. Covers mental health, community-building, research updates, advocacy, and peer connection. Scholarships available to cover travel and costs.",
    url: "https://www.hdyo.org/",
    tags: ["Ages 18–35","International","Biennial","Scholarships","Leadership"],
    note: "Next congress TBD — check hdyo.org for dates | Scholarship applications typically open 6 months before"
  },
  {
    title: "HDYO Land — Interactive Learning Game for Kids",
    groups: ["kids","teens"],
    color: "#be185d",
    desc: "Fun, interactive online game created by HDYO specifically to help young kids understand Huntington's Disease in an age-appropriate way. Helps children process what's happening in their family without feeling overwhelmed. Free to play.",
    url: "https://www.hdyo.org/",
    tags: ["FREE","Kids","Interactive","Educational","Online"],
    note: "Search 'HDYO Land' on hdyo.org | Great for ages 6–12"
  },
  {
    title: "HDYO Mentorship Program",
    groups: ["teens","youngadults"],
    color: "#7c3aed",
    desc: "HDSA and HDYO joint program that trains experienced young adults impacted by HD to serve as mentors for those new to the community or going through a hard time. Mentors are paired based on similar circumstances, relationship to HD, and geographic location. Extensive training provided.",
    url: "https://nya.hdsa.org/",
    tags: ["Mentorship","Peer Support","Ages 18–35","Free","Trained Mentors"],
    note: "Contact HDYO or NYA to request a mentor or apply to become one"
  },
  {
    title: "NYA Day at HDSA Annual Convention",
    groups: ["teens","youngadults","kids"],
    color: "#7c3aed",
    desc: "Annual full-day youth event held the Thursday before the HDSA Convention each summer. Youth-focused sessions on HD research, advocacy, fundraising, and peer connection. Scholarships covering convention fees, travel, and hotel available for those who need financial help.",
    url: "https://nya.hdsa.org/nya-day-retreats",
    tags: ["Annual","Scholarships Available","All Ages 9–35","Education","Advocacy"],
    note: "Scholarship applications open in spring — check nya.hdsa.org | nyaboard@gmail.com"
  },
  {
    title: "HDYO — Resources for Kids",
    groups: ["kids","parents"],
    color: "#be185d",
    desc: "Age-appropriate HD education written specifically for children — explains what HD is, why mom or dad moves differently, and that none of it is the child's fault. Includes fun activities and ways kids can help at home. Available in 15 languages.",
    url: "https://www.hdyo.org/c/1-get-support-resources",
    tags: ["FREE","Ages 5–12","15 Languages","Age-Appropriate","Family"],
    note: "Select 'Kids' on hdyo.org for content tailored to younger children"
  },
  {
    title: "HDYO — Resources for Teens",
    groups: ["teens"],
    color: "#be185d",
    desc: "HDYO's dedicated teen section covers understanding HD, dealing with emotions, school challenges, talking to friends, and self-care. Written by and for teens who've experienced HD in their family. Peer stories and video content included.",
    url: "https://www.hdyo.org/c/1-get-support-resources",
    tags: ["FREE","Ages 13–17","Peer Stories","Mental Health","School Help"],
    note: "Select 'Teens' on hdyo.org | Also available: HDYO's private peer support via email"
  },
  {
    title: "HOPES for Kids — HD Education for Students",
    groups: ["kids","teens"],
    color: "#0f766e",
    desc: "Stanford University's HOPES project created HD education materials specifically for students. Includes a genetics presentation for grades 5–9 with fun activities, a whiteboard animation video explaining HD, and science-of-HD articles for high schoolers. Great for school projects or just understanding HD better.",
    url: "https://hopes.stanford.edu/",
    tags: ["FREE","Grades 5–12","Science-Based","School Projects","Stanford"],
    note: "Search 'HOPES for Kids' on hopes.stanford.edu | Includes teacher resources"
  },
  {
    title: "Talking to Kids About HD — Dr. Bonnie Hennig-Trestman",
    groups: ["parents"],
    color: "#1e3a8a",
    desc: "Recorded presentation by Dr. Bonnie Hennig-Trestman (Carilion HD Program) — a leading expert on how to discuss HD with children of all ages. Covers age-appropriate language, what to say and what not to say, and how to handle tough questions. Essential for any parent navigating HD with children at home.",
    url: "https://www.hdyo.org/",
    tags: ["FREE","Parents","Expert Guidance","All Ages","Video"],
    note: "Search 'Dr. Bonnie Hennig-Trestman' on HDYO YouTube or penn HD center resources"
  },
  {
    title: "How to Talk to Your Kids About HD — HDSA Guide",
    groups: ["parents"],
    color: "#7c3aed",
    desc: "HDSA's comprehensive guide for parents on discussing HD and juvenile HD with children at any age — from toddlers to young adults. Covers what to say at different developmental stages, how to handle genetic testing conversations, and how to support children emotionally.",
    url: "https://hdsa.org/find-help/community-social-support/youth-programs/",
    tags: ["FREE","Parents","All Ages","Genetic Testing","Emotional Support"],
    note: "Also see HDSA's video series 'Here's the Deal' for parent conversations about HD"
  },
  {
    title: "JOIN-HD — Juvenile HD Global Registry",
    groups: ["jhd","parents"],
    color: "#be185d",
    desc: "Global registry for families affected by Juvenile Onset Huntington's Disease (JoHD), managed by HDYO. Open to people who have JoHD and their caregivers. Data contributed helps researchers understand JoHD better and advocate for improved care and research funding.",
    url: "https://join-hd.org/",
    tags: ["FREE","JoHD","Research Registry","Global","Caregivers Welcome"],
    note: "All information is confidential | Joining takes ~15 minutes | Directly enables JoHD research"
  },
  {
    title: "Juvenile HD (JoHD) — HDSA Overview & Handbook",
    groups: ["jhd","parents","kids","teens"],
    color: "#be185d",
    desc: "HDSA's comprehensive Juvenile HD Handbook (2nd Edition) — a guide for families and caregivers covering JoHD diagnosis, medical care, educational rights (IEP/504), financial and legal services, and caregiver resources. JoHD progresses more rapidly than adult HD and requires specialized care.",
    url: "https://hdsa.org/what-is-hd/juvenile-huntingtons-disease/",
    tags: ["FREE","JoHD","Medical Guide","School Rights IEP","Caregiver Resource"],
    note: "JoHD affects ~10% of HD cases — onset before age 20 | Contact VCU or UVA HD Center for pediatric HD referrals"
  },
  {
    title: "HDSA's 'Here's the Deal' Video Series — Youth & Family",
    groups: ["kids","teens","parents","youngadults"],
    color: "#7c3aed",
    desc: "HDSA's video series featuring social workers and HD experts answering common questions. Youth-relevant episodes include: talking to kids about HD, parenting a child with juvenile HD, talking to your children about genetic testing, and caregiving as a young adult.",
    url: "https://hdsa.org/find-help/community-social-support/youth-programs/",
    tags: ["FREE","Video Series","All Ages","Social Workers","Expert Q&A"],
    note: "Available on HDSA YouTube channel | New episodes added regularly"
  },
  {
    title: "SOAR 365 — Youth Camps & Adult Day Support",
    groups: ["kids","teens","youngadults"],
    color: "#0f766e",
    desc: "Richmond-based organization offering youth camps and adult day support for individuals with disabilities including HD. Summer camp programs provide respite for caregiving families and enriching experiences for young people with HD. Adult day support also available.",
    url: "https://soar365.org/",
    tags: ["Richmond VA","Summer Camp","Adult Day","Disabilities","Caregiver Respite"],
    note: "Contact SOAR 365 directly for current camp availability and enrollment | Serves the greater Richmond area"
  },
  {
    title: "HDYO Peer Support — Ask for Help",
    groups: ["all","teens","youngadults","kids"],
    color: "#be185d",
    desc: "HDYO offers direct peer support by email for any young person impacted by HD — whether you need someone to talk to, have questions about HD, or just want to connect with someone who understands. Staffed by trained professionals and peer supporters.",
    url: "https://www.hdyo.org/c/1-get-support-resources",
    tags: ["FREE","Email Support","All Ages","Confidential","Peer Support"],
    note: "Email: support@hdyo.org | Response typically within 48 hours | Available in multiple languages"
  },
  {
    title: "HDSA Online Support Groups — Young Adults (18–25)",
    groups: ["youngadults"],
    color: "#7c3aed",
    desc: "HDSA hosts free virtual support groups specifically for young adults ages 18–25 impacted by HD. Limited spots — register early. Video capability required. Facilitated by HDSA social workers.",
    url: "https://hdsa.org/find-help/community-social-support/",
    tags: ["FREE","Ages 18–25","Virtual","Limited Spots","Social Worker Facilitated"],
    note: "Register early — groups fill quickly | Contact HDSA Helpline to sign up: 1-800-345-HDSA"
  },
  {
    title: "NYA Research Resources for Youth",
    groups: ["teens","youngadults"],
    color: "#1e3a8a",
    desc: "The NYA maintains a dedicated page on how youth can participate in HD research — including PREDICT-HD, PREVENT-HD, ENROLL-HD, and other studies open to young people from HD families. Youth can contribute to research even without symptoms.",
    url: "https://nya.hdsa.org/research",
    tags: ["Research","Ages 9–35","ENROLL-HD","Pre-symptomatic","Contribute to Science"],
    note: "Joining ENROLL-HD is the single most impactful thing any HD family member can do for research"
  },
];

var YOUTH_AGE = 'all';
var YOUTH_COLORS = ['#7c3aed', '#db2777', '#0891b2', '#ea580c', '#4f46e5', '#16a34a'];
function youthAges(r) {
  var t = (r.title + ' ' + (r.tags || []).join(' ') + ' ' + (r.desc || '')).toLowerCase(), g = [];
  if (/kid|ages 5|ages 0|grades 5|all ages|land|9.35/.test(t)) g.push('kids');
  if (/teen|13.17|grades|all ages|9.35|ages 0/.test(t)) g.push('teens');
  if (/18.2|18.3|young adult|9.35|0.35|congress|camp|mentor|support group|research|johd|join-hd/.test(t)) g.push('young');
  if (/parent|caregiver|talk to|talking|johd|handbook|soar|juvenile/.test(t)) g.push('parents');
  return g.length ? g : ['kids', 'teens', 'young', 'parents'];
}
function setYouthAge(btn) {
  document.querySelectorAll('.y-age').forEach(function(b) { b.classList.toggle('on', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
  YOUTH_AGE = btn.getAttribute('data-age');
  renderYouth();
  var l = document.getElementById('youth-list'); if (l && l.getBoundingClientRect().top > window.innerHeight) l.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function renderYouth() {
  var list = YOUTH_RESOURCES.filter(function(r) { return YOUTH_AGE === 'all' || youthAges(r).indexOf(YOUTH_AGE) >= 0; });
  var c = document.getElementById('youth-count'); if (c) c.textContent = list.length + ' places to start';
  document.getElementById('youth-list').innerHTML = list.map(function(r, i) {
    return '<div class="y-res" style="--yc:' + YOUTH_COLORS[i % YOUTH_COLORS.length] + '">' +
      '<b>' + r.title + '</b><p>' + r.desc + '</p>' +
      (r.note ? '<p class="y-note">' + r.note + '</p>' : '') +
      '<div class="y-tags">' + (r.tags || []).map(function(t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
      '<a href="' + r.url + '" target="_blank" rel="noreferrer">Visit ' + r.url.replace(/^https?:\/\//, '').split('/')[0] + ' &rarr;</a></div>';
  }).join('');
}

// ── #FACESOFHD TAB ────────────────────────────────────────────────────────
let facesQueue = [];

function handleFacesDrop(e) {
  e.preventDefault();
  document.getElementById('faces-drop-zone').style.borderColor = '#c4b5fd';
  document.getElementById('faces-drop-zone').style.background = 'white';
  const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
  if (files.length) processFiles(files);
}

function handleFacesUpload(e) {
  const files = Array.from(e.target.files);
  if (files.length) processFiles(files);
}

function processFiles(files) {
  facesQueue = files;
  const preview = document.getElementById('faces-preview-container');
  preview.innerHTML = '';
  files.forEach(function(file) {
    const reader = new FileReader();
    reader.onload = function(ev) {
      const img = document.createElement('img');
      img.src = ev.target.result;
      img.style.cssText = 'width:80px;height:80px;object-fit:cover;border-radius:8px;border:2px solid #c4b5fd';
      preview.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
  document.getElementById('faces-form').style.display = 'block';
}

async function submitFaces() {
  if (!facesQueue.length) return;
  const name = document.getElementById('faces-name').value.trim() || 'Anonymous';
  const caption = document.getElementById('faces-caption').value.trim();
  const btn = document.querySelector('[onclick="submitFaces()"]');
  btn.textContent = 'Uploading...';
  btn.disabled = true;

  const uploads = facesQueue.map(function(file) {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('upload_preset', CLOUDINARY_PRESET);
    fd.append('tags', CLOUDINARY_TAG);
    fd.append('context', 'name=' + encodeURIComponent(name) + '|caption=' + encodeURIComponent(caption));
    return fetch('https://api.cloudinary.com/v1_1/' + CLOUDINARY_CLOUD + '/image/upload', {
      method: 'POST', body: fd
    }).then(function(r) { return r.json(); });
  });

  try {
    await Promise.all(uploads);
    facesQueue = [];
    document.getElementById('faces-form').style.display = 'none';
    document.getElementById('faces-preview-container').innerHTML = '';
    document.getElementById('faces-name').value = '';
    document.getElementById('faces-caption').value = '';
    document.getElementById('faces-file-input').value = '';
    btn.textContent = 'Add My Face to the Mural';
    btn.disabled = false;
    await renderMural();
    const toast = document.createElement('div');
    toast.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#5b2d8e,#be185d);color:white;padding:14px 24px;border-radius:50px;font-family:Lato,sans-serif;font-size:14px;font-weight:700;z-index:9999;box-shadow:0 4px 20px rgba(0,0,0,0.3)';
    toast.textContent = 'Thank you for sharing your photo!';
    document.body.appendChild(toast);
    setTimeout(function() { toast.remove(); }, 3500);
  } catch(e) {
    console.error('Upload error:', e);
    btn.textContent = 'Upload failed - try again';
    btn.disabled = false;
  }
}

const FACES_CACHE_KEY = 'hdva_faces_cache_v1';
let muralLoading = null;

function escHtml(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, function(c) {
    return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
  });
}

function fetchWithTimeout(url, ms) {
  const ctrl = new AbortController();
  const t = setTimeout(function() { ctrl.abort(); }, ms);
  return fetch(url, { cache: 'no-cache', signal: ctrl.signal }).finally(function() { clearTimeout(t); });
}

// Try the Worker proxy (twice), then Cloudinary's public tag list directly.
async function fetchFacesList() {
  const sources = [
    PROXY_BASE + '/api/cloudinary',
    PROXY_BASE + '/api/cloudinary',
    'https://res.cloudinary.com/' + CLOUDINARY_CLOUD + '/image/list/' + CLOUDINARY_TAG + '.json?t=' + Date.now()
  ];
  let lastErr;
  for (let i = 0; i < sources.length; i++) {
    try {
      const res = await fetchWithTimeout(sources[i], 8000);
      if (!res.ok) throw new Error('fetch failed ' + res.status);
      const data = await res.json();
      if (data && Array.isArray(data.resources)) return data.resources;
      throw new Error('unexpected response');
    } catch (e) {
      lastErr = e;
      if (i === 0) await new Promise(function(r) { setTimeout(r, 800); });
    }
  }
  throw lastErr || new Error('no source');
}

function facesFromResources(list) {
  return (list || []).filter(function(r) {
    var c = (r.context && r.context.custom) ? r.context.custom : {};
    return c.type !== 'album' && (r.tags || []).indexOf('album_submission') < 0;
  }).map(function(r) {
    const ctx = (r.context && r.context.custom) ? r.context.custom : {};
    const safeDecode = function(v) { try { return decodeURIComponent(v); } catch (e) { return v; } };
    return {
      url: 'https://res.cloudinary.com/' + CLOUDINARY_CLOUD + '/image/upload/w_400,c_fill,q_auto,f_auto/' + r.public_id,
      name: ctx.name ? safeDecode(ctx.name) : 'Anonymous',
      caption: ctx.caption ? safeDecode(ctx.caption) : '',
      created: r.created_at || ''
    };
  }).sort(function(a, b) { return (b.created || '').localeCompare(a.created || ''); });
}

// If an image fails, retry it twice with a cache-buster before giving up on it.
function faceImgError(img) {
  const tries = +(img.dataset.tries || 0);
  if (tries < 2) {
    img.dataset.tries = tries + 1;
    setTimeout(function() {
      img.src = img.dataset.src + (img.dataset.src.indexOf('?') < 0 ? '?' : '&') + 'r=' + Date.now();
    }, 1000 * (tries + 1));
  } else {
    const card = img.closest('.face-card');
    if (card) card.style.display = 'none';
  }
}

function paintMural(faces) {
  paintHomeFaces(faces);
  const mural = document.getElementById('faces-mural');
  const empty = document.getElementById('faces-empty');
  const stats = document.getElementById('faces-stats');
  if (!faces.length) {
    mural.innerHTML = '';
    if (empty) empty.style.display = 'block';
    if (stats) stats.textContent = '';
    return;
  }
  if (empty) empty.style.display = 'none';
  if (stats) stats.innerHTML = '<strong style="color:#5b2d8e">' + faces.length + '</strong> face' + (faces.length !== 1 ? 's' : '') + ' in the mural';
  mural.innerHTML = faces.map(function(face, i) {
    const date = face.created ? new Date(face.created).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}) : '';
    return '<div class="face-card" style="border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(91,45,142,0.15);background:white;display:flex;flex-direction:column">' +
      '<div style="aspect-ratio:1/1;overflow:hidden;flex-shrink:0;background:linear-gradient(135deg,#f3e8ff,#fce7f3)">' +
      '<img src="' + escHtml(face.url) + '" data-src="' + escHtml(face.url) + '" alt="' + escHtml(face.name) + '" loading="' + (i < 9 ? 'eager' : 'lazy') + '" decoding="async" style="width:100%;height:100%;display:block;object-fit:cover" onerror="faceImgError(this)"/>' +
      '</div>' +
      '<div style="padding:10px 12px 12px;flex:1">' +
      '<div style="font-size:13px;font-weight:700;color:#1e1b4b;line-height:1.3">' + escHtml(face.name) + '</div>' +
      (face.caption ? '<div style="font-size:12px;color:#4b5563;margin-top:4px;line-height:1.5">' + escHtml(face.caption) + '</div>' : '') +
      (date ? '<div style="font-size:11px;color:#6B6478;margin-top:4px">' + escHtml(date) + '</div>' : '') +
      '</div></div>';
  }).join('');
}

function renderMural() {
  if (muralLoading) return muralLoading;
  const mural = document.getElementById('faces-mural');
  const stats = document.getElementById('faces-stats');

  // Show the last good mural right away so the tab is never blank.
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(FACES_CACHE_KEY) || 'null'); } catch (e) {}
  const shownCache = !!(cached && cached.length && !mural.children.length);
  if (shownCache) paintMural(cached);
  if (!mural.children.length && stats) stats.innerHTML = '<span style="color:#6B6478;font-size:13px">Loading mural...</span>';

  muralLoading = fetchFacesList().then(function(list) {
    const faces = facesFromResources(list);
    paintMural(faces);
    try { localStorage.setItem(FACES_CACHE_KEY, JSON.stringify(faces)); } catch (e) {}
  }).catch(function(e) {
    console.log('Cloudinary fetch error:', e && e.message, e);
    if (mural.children.length) return; // keep showing what we have
    if (stats) stats.innerHTML = '<span style="color:#6B6478;font-size:12px">Could not load photos. <a href="#" onclick="renderMural();return false" style="color:#5b2d8e;font-weight:700">Try again</a>. If this persists, text your photo to (804) 396-3568.</span>';
  }).finally(function() { muralLoading = null; });
  return muralLoading;
}


// ── AI SEARCH ─────────────────────────────────────────────────────────────
const AI_SYSTEM_PROMPT = `You are a compassionate, expert assistant for the Virginia HD (Huntington's Disease) Resource Guide (hdvaguide.org). You have complete knowledge of every resource in this guide across ALL tabs. Be warm, specific, and practical. Always name real resources with phone numbers and details.

EMERGENCY: Anyone mentions emergency → CALL 911 IMMEDIATELY first.
CRISIS: Always provide 988 (call or text) for mental health crises. HD significantly increases suicide risk.

CRITICAL CAVEATS:
- Veterans programs require specific eligibility — HD diagnosis alone does NOT automatically qualify for all VA programs
- Palliative care begins at diagnosis, not just end of life
- ENROLL-HD is the most impactful thing any HD family can do for research
- Consult VCU or UVA HD neurologist before enrolling in clinical trials
- Anosognosia (lack of awareness of own deficits) is common in HD — caregiver reports are often more accurate
- Aspiration pneumonia is a leading cause of death in HD — swallowing issues are urgent
- When a gap exists, flag it: GAP NOTE: Consider adding [resource, URL, category] to the guide.

DISCLAIMER: Remind users this is general information, not medical/legal/financial advice.


=== RESOURCE DIRECTORY (General — All Virginians) ===

Adaptive Clothing & Medical Equipment (16):
  * Virginia Medicaid DME Coverage [Virginia]: Requires a prescription and medical necessity documentation | Must use
  * The Wright Stuff — Adaptive Daily Living Aids [National]: Specialty ADL products not available elsewhere | Ships nationwide
  * Silverts — Adaptive Clothing for Seniors & Disabilities [National]: Ships nationwide | Also carries JLine Fashions for younger adults with
  * Dining with Dignity — Adaptive Silverware [National]: Weighted utensils recommended by HD occupational therapists to reduce 
  * HD Reach — Adaptive Equipment Guide [National]: Start here for HD-specific guidance before purchasing equipment | Alwa
  * Liftware Steady — Anti-Tremor Stabilizing Utensil [National]: Starter Kit ~$195 | Fork attachment sold separately | Veterans may be 
  * GYENNO Spoon & Fork — Tremor-Canceling Utensils [National]: Rechargeable via USB | Medical-grade food-safe materials | Check Amazo
  * Performance Health — Adaptive Equipment for HD & Parkinson's [National]: Shop at performancehealth.com | Includes HD-specific guidance on choos
  * Tobii Dynavox — AAC Speech Generating Devices [National]:  May be covered by Medicare Part B or Medicaid as DME — requires SLP 
  * PRC-Saltillo — AAC Communication Devices [National]:  Medicare Part B may cover AAC devices as DME with SLP prescription |
  * Rollator Walkers for HD — HDSA Recommendation [National]:  Medicare Part B covers rollators and walkers with a doctor's prescri
  * Dycem Non-Slip Material — Mealtime & ADL Aid [National]: Widely recommended by HD occupational therapists | Inexpensive and reu
  * Ableware / Maddak — Adaptive Daily Living Products [National]: Search 'Maddak Ableware' on Amazon for individual product availability
  * FREE Foundation of Virginia — Medical Equipment Donation [Richmond]: 6301 Midlothian Turnpike, Richmond VA 23225 | 804-920-9828 | richmond@
  * HD Reach — Adaptive Equipment Guide for HD [National]: Start here for HD-specific guidance before purchasing equipment | Cons
  * AAC (Augmentative & Alternative Communication) — ASHA Resource [National]: Voice banking apps: ModelTalker, VocaliD, Acapela Voice Banking — do t

Adult Day Programs (26):
  * Virginia DSS — Find an Adult Day Center [Virginia]: Search by county to find licensed centers near you
  * Circle Center Adult Day Services — Richmond [Richmond]: 4900 W Marshall St, Richmond VA 23230 | Contact: 804-355-5717 | Jay Bu
  * South Richmond Adult Day Center [Richmond]: 801 Prince Hall Dr, Richmond, VA 23224
  * Insight Memory Care Center — Northern Virginia [Northern Virginia]: Multiple Northern VA locations — Fairfax, Sterling, Alexandria
  * Adult Care Center of Roanoke Valley [Roanoke]: Roanoke, VA | Call for address and hours
  * Eggleston Services — Day Support Hampton Roads [Hampton Roads]: Serves Norfolk, Virginia Beach, and surrounding Hampton Roads area
  * Wall Residences — Day Support Programs [Multiple locations]: Multiple locations statewide — contact for nearest center
  * Dominion Care — Group Day Services [Multiple locations]: Roanoke: (540) 798-5314 | Multiple locations statewide
  * Chimes Virginia — Adult Day Services [Northern Virginia]: Fairfax County, Northern Virginia
  * Sheltering Arms — Club Rec Adult Day Program [Richmond]: 2805 West Broad St, Richmond VA 23230 | Phone: (804) 764-5275 | Not co
  * Sheltering Arms — NeuroFit Exercise Recovery Program [Richmond]: Phone: (804) 764-5275 | Requires PT evaluation at Sheltering Arms Inst
  * Goodwill of Central & Coastal Virginia — Disability Services [Multiple locations]: Richmond: (804) 745-6300 | Coastal VA (Hampton Roads): (757) 248-9405 
  * Goodwill Industries of the Valleys — Day Support & Employment [Roanoke]: Serves Roanoke, Lynchburg, New River Valley, and surrounding areas | F
  * Virginia DSS — Find an Adult Day Center [Virginia]: Search by county to find licensed centers near you statewide
  * Circle Center Adult Day Services — Richmond [Richmond]: 4900 W Marshall St, Richmond VA 23230 | 804-355-5717 | Mon–Fri
  * South Richmond Adult Day Center [Richmond]: 801 Prince Hall Dr, Richmond VA 23224
  * SOAR 365 — Adult Day Support & Youth Camps [Richmond]: Richmond area | Contact SOAR 365 for current program availability and 
  * Insight Memory Care Center — Northern Virginia Adult Day [Northern Virginia]: Multiple NoVA locations: Fairfax, Sterling, Alexandria | (703) 204-466
  * Adult Care Center of Roanoke Valley [Roanoke]: Roanoke, VA | Call for address and hours
  * Eggleston Services — Hampton Roads Day Support [Hampton Roads]: Serves Norfolk, Virginia Beach, and surrounding Hampton Roads
  * Wall Residences — Day Support Programs [Multiple locations]: Multiple locations statewide | Contact for nearest center
  * Dominion Care — Group Day Services [Multiple locations]: Roanoke: (540) 798-5314 | Multiple locations statewide
  * Chimes Virginia — Northern Virginia Day Services [Northern Virginia]: Fairfax County, Northern Virginia
  * Sheltering Arms Club Rec — Richmond Adult Day Program [Richmond]: 2805 West Broad St, Richmond VA 23230 | (804) 764-5275 | $40/day; slid
  * Goodwill of Central & Coastal Virginia — Disability Services [Multiple locations]: Richmond: (804) 745-6300 | Hampton Roads: (757) 248-9405
  * Goodwill Industries of the Valleys — Roanoke Disability Services [Roanoke]: Serves Roanoke, Lynchburg, New River Valley

Caregiver Support (4):
  * ARCH National Respite Network — Respite Locator [National]: Search by zip code for respite options in your area across Virginia
  * Lotsa Helping Hands — Caregiver Coordination [National]: Free | Helps caregivers coordinate help from friends, family, faith co
  * AARP Caregiving Resources [National]: AARP Helpline: 877-333-5885 | Free resources | AARP also offers local 
  * Solace Health — Patient Advocate (Medicare Covered) [National]:  Covered by Medicare — check eligibility in minutes at solace.health 

Clinical Trials (6):
  * HDSA — How to Participate in HD Research [National]: Talk to your HD neurologist at VCU or UVA before enrolling in any tria
  * ENROLL-HD — Longitudinal HD Research Study [National]: Ask your VCU or UVA HD neurologist about enrolling | No experimental t
  * Huntington's Study Group — Active Trial Listings [National]: Sign up for HSG newsletter to get trial updates by email | HSG trials 
  * HDSA Research Pipeline Summary [National]: Good overview for families who want to understand the research landsca
  * Huntington's Study Group (HSG) [National]: Sign up for HSG newsletter for trial updates | HSG trials often recrui
  * NIH Clinical Center — HD Clinical Trials (Bethesda, MD) [Multiple locations]: ~2 hrs from Richmond | ~1 hr from Northern VA | Search clinicaltrials.

Financial & Legal (8):
  * GoodRx — Prescription Discount Card [National]: Free to use — no enrollment required | Works at most major pharmacy ch
  * Lifeline — Affordable Connectivity Program [National]: 877-959-1748 | Medicaid, SNAP, SSI, or Veterans Pension recipients lik
  * Dominion Energy Assistance Programs [Virginia]: 1-866-366-4357 | Serious Medical Condition form available if electrici
  * Disability Law Center of Virginia [Virginia]: 804-225-2042 | info@dlcv.org | Free to eligible individuals with disab
  * Virginia Poverty Law Center [Virginia]: 804-782-9430 | 866-534-5243
  * Virginia Long-Term Care Ombudsman Program [Virginia]: 1-800-552-3402 | Free and confidential | Local ombudsmen are based at 
  * Virginia CommonHelp — Medicaid & Benefits Application [Virginia]: Apply online 24/7 | Can apply for Medicaid, SNAP, and other benefits s
  * POLST — Portable Medical Orders for Virginia [Virginia]: Must be signed by a physician | More actionable than a Living Will in 

Food & Nutrition (15):
  * Meals on Wheels America — Find Local Provider [Virginia]: Search by zip code to find your nearest provider statewide
  * Mom's Meals — Medically Tailored Home-Delivered Meals [National]:  May be covered by Medicaid or Medicare Advantage — contact your heal
  * LOA Meals on Wheels — Roanoke Region [Roanoke]: Call (540) 345-0451 to apply | Age 60+ and homebound to qualify | Spou
  * Meals on Wheels of Charlottesville / Albemarle [Charlottesville]: Serves Charlottesville and Albemarle County
  * Meals on Wheels of Virginia Beach [Hampton Roads]: Serves Virginia Beach
  * Meals on Wheels of Chesapeake [Hampton Roads]: Call 757-382-2000 for food assistance, Medicare, and Medicaid programs
  * Williamsburg Area Meals on Wheels [Hampton Roads]: Serves Williamsburg and Virginia Beach areas
  * Meals on Wheels of Arlington [Northern Virginia]: Serves Arlington County
  * Senior Farmers Market Nutrition Program (SFMNP) — Virginia [Virginia]: Contact your local Area Agency on Aging to apply | Income limit ~$2,41
  * LAMB's Basket Food Pantry — Henrico [Richmond]: 804-565-8007 | lbfoodpantry@gmail.com | Tues & Thurs 10am–12pm
  * Dignity Food Pantry — Discovery United Methodist Church [Richmond]: 804-360-4442 | 1st and 3rd Tuesdays 4:30–6:00pm
  * Feeding America — Find Your Local Food Bank [Virginia]: Search by zip code to find food banks and pantries across all of Virgi
  * Meals on Wheels — Roanoke/LOA [Roanoke]: 540-345-0451 | Age 60+ and homebound to qualify | Spouses and disabled
  * Meals on Wheels — Fredericksburg Region [Multiple locations]: 540-371-3375 | Serves Fredericksburg, Stafford, Spotsylvania, Caroline
  * Virginia Cooperative Extension — Food & Nutrition Programs [Virginia]: Find local offices at ext.vt.edu | Programs in every Virginia county |

Genetic Counseling & Family Planning (3):
  * HDSA Genetic Testing Guide [National]: Always see an HD genetic counselor before and after testing | VCU gene
  * National Society of Genetic Counselors — Find a Counselor [National]: Search by zip code and specialty | Look for 'neurogenetics' or 'heredi
  * HD Genetics — Predictive Testing Information [National]: Genetic counseling is required before and after predictive testing for

HD News & Research (7):
  * HDBuzz — HD Research News in Plain Language [National]: Free | Subscribe for email updates | Pharma-free, scientist-written | 
  * Huntington's Disease News — BioNews [National]: Free | Subscribe to daily newsletter | Includes patient and caregiver 
  * HDSA News & Research Updates [National]: Subscribe to HDSA e-newsletter for monthly updates | HDSA Convention i
  * CHDI Foundation — HD Research Updates [National]: Free | CHDI publishes annual pipeline reports and research updates | F
  * Hereditary Disease Foundation — HD Research News [National]: Free | Focuses on basic science that underpins future HD treatments
  * Huntington's Study Group — Clinical Trial Updates [National]: Free | Lists active trials recruiting in Virginia | Sign up for HSG ne
  * International Huntington Association — HD World News [National]: Free | Covers global HD research and advocacy | 50+ year track record

Home Accessibility, Safety & Assistive Technology (8):
  * Amazon — Home Safety & Adaptive Equipment Finder [National]: Search specifically for: grab bars, shower chairs, transfer benches, b
  * Grab Bars & Bathroom Safety — National Safety Standards [National]: Must be installed into studs or with toggle bolts rated for 250+ lbs |
  * Smart Home Technology for Neurological Conditions [National]: Start with Amazon Echo or Google Nest | Ask your HD OT or the VA Assis
  * Personal Emergency Response Systems (PERS) — Medical Alert [National]: Virginia CCC Plus Waiver may cover PERS for eligible Medicaid members 
  * Bed Rails & Transfer Aids for HD [National]:  Medicare Part B may cover bed rails as DME with doctor's prescriptio
  * Shower Chairs, Transfer Benches & Bath Safety [National]:  Medicare Part B may cover shower chairs and transfer benches as DME 
  * Door Hardware Adaptations — Lever Handles & Easy-Open Knobs [National]: Lever handle adapters install in minutes over existing knobs | Full le
  * Huntington's Disease News — Adaptive Devices Guide [National]: Excellent starting point for understanding which devices are most rele

In Home Assistance & Care (9):
  * Sherah — Personal Assistant Service [Multiple locations]: In-person in Richmond, Charlottesville, and Northern Virginia | Virtua
  * Seniors Helping Seniors — Richmond [Richmond]: 804-921-4280 | lurene.reck@shsgreaterrichmond.com | Peer model — activ
  * Home Organization & Decluttering Services — Richmond Area [Richmond]: Richmond-area providers include: Abundance Organizing (804-212-2160), 
  * The Doorways — Richmond Medical Lodging [Richmond]: 804-828-6901 | 612 East Marshall Street, Richmond VA 23219 | For patie
  * Virginia Association of Area Agencies on Aging (V4A) [Virginia]: Find your local AAA at vaaaa.org | Each AAA connects you to local Meal
  * Senior Connections — Central Virginia AAA [Richmond]: 804-343-3000 | Serves City of Richmond and Chesterfield, Henrico, Hano
  * Healthy Generations AAA — Fredericksburg Region [Multiple locations]: 540-371-3375 | Serves Fredericksburg, Stafford, Spotsylvania, Caroline
  * Central Virginia Alliance for Community Living (CVACL) — Lynchburg AAA [Multiple locations]: Serves City of Lynchburg and Amherst, Appomattox, Campbell, and Bedfor
  * Valley Program for Aging Services (VPAS) — Shenandoah Valley [Multiple locations]: Serves Harrisonburg, Staunton, Waynesboro and Rockingham, Augusta, Hig

Mental Health Support (5):
  * Virginia Regional Crisis Lines [Virginia]: Region 1 (SW VA): 434-230-9704 | Region 2 (NoVA): 703-527-4077 | Regio
  * SAGE National LGBTQ+ Elder Hotline [National]: 877-360-5428 | Free and confidential | Available to LGBTQ+ elders and 
  * Mental Health America of Virginia Warm Line [Virginia]: 866-400-6428 | Mon–Fri 9am–9pm | Sat/Sun/Holidays 5–9pm | Non-crisis p
  * Bereavement Counseling — General Community [National]: 800-658-8898 | Local hospice organizations provide bereavement support
  * HDSA Suicide Prevention & Crisis Guide [National]: Crisis: call or text 988 | HD-specific risk factors include pre-sympto

Support Groups & Organizations (5):
  * PMD Alliance — Parkinson & Movement Disorder Alliance [National]: Virtual Real Talk Care Partner Group: 1st & 3rd Thursdays 4pm EST | Li
  * HDSA Locate Resources Tool [National]: Search by zip code | Updates regularly as new resources are added
  * Johns Hopkins HD Virtual Support Group [National]: Email: achacko4@jhmi.edu | Phone: 410-955-2497 | 3rd Wednesdays at 7pm
  * HOPES — Huntington's Outreach Project for Education at Stanford [National]: Free | Covers HD from genetics to end-of-life care | Good resource for
  * PMD Alliance — Support Groups by State [National]: Virtual Real Talk Care Partner Group: 1st & 3rd Thursdays 4pm EST | St

Symptom Management (19):
  * Deep Brain Stimulation (DBS) — Information Resource [National]: Discuss with your HD neurologist at VCU or Georgetown | CVHCS utilizes
  * Focused Ultrasound Foundation [National]: VCU Health offers focused ultrasound — ask your HD neurologist if you 
  * Palliative Care — General Community Resource [National]: Ask your HD neurologist for a palliative care referral — it can begin 
  * Hospice Care for HD — When and How to Access [National]: Ask your HD neurologist or social worker for hospice referral when lat
  * NHPCO — National Hospice & Palliative Care Organization [National]: 800-658-8898 | Find hospice providers in Virginia at nhpco.org | Hospi
  * Sheltering Arms NeuroFit — Neurological Exercise Program [Richmond]: (804) 764-5275 | Requires PT evaluation at Sheltering Arms Institute b
  * Deep Brain Stimulation (DBS) — HD Information [National]: Discuss eligibility with your HD neurologist | CVHCS uses Boston Scien
  * Focused Ultrasound Foundation — HD Resource [National]: Ask your HD neurologist at VCU or Georgetown if eligible | Being studi
  * HDSA Family Guide — Speech, Language & Swallowing Difficulties [National]: Free download | Share with your SLP before your first appointment | Co
  * HD Speech & Swallowing — Huntington's Disease News Guide [National]: Warning signs requiring immediate SLP evaluation: frequent choking, un
  * Find a Speech-Language Pathologist — ASHA ProFind [National]: Search by zip code and specialty | Filter for 'Swallowing' or 'AAC' | 
  * Sheltering Arms Institute — Speech & Swallowing Therapy [Richmond]: Multiple Richmond locations | Accepts most insurance including Medicar
  * VCU Health — Speech-Language Pathology & Swallowing Center [Richmond]: Ask your VCU HD neurologist to place an SLP referral | Outpatient and 
  * UVA Health — Speech-Language Pathology & Swallowing [Charlottesville]: Ask your UVA HD neurologist to place a referral | Charlottesville outp
  * Thickened Liquids & Dysphagia Diet — IDDSI Framework [National]: Free charts and guides at iddsi.org | Thickening agents available at p
  * Carilion Clinic — Speech & Swallowing Therapy (Roanoke) [Roanoke]: Ask your Carilion HD team for an SLP referral | Multiple locations acr
  * Inova Rehabilitation — Speech & Swallowing (Northern Virginia) [Northern Virginia]: Multiple Northern Virginia locations | Ask your Inova or Georgetown HD
  * Sentara Rehab — Speech & Swallowing (Hampton Roads) [Hampton Roads]: Multiple Hampton Roads locations | Ask your HD provider for a referral
  * EHDN — Oral Feeding in HD Guidelines for SLPs [National]: Free PDF | Share with your SLP if they are unfamiliar with HD | Covers

Transportation (15):
  * Virginia DMAS — Medicaid NEMT (ModivCare) [Virginia]: Call 24/7 to schedule: contact number on your Medicaid member card | S
  * HRT Paratransit — Hampton Roads [Hampton Roads]: Apply: call ADARIDE (877) 232-7433 or visit adaride.com | Reservations
  * JAUNT — Charlottesville Area Paratransit [Charlottesville]: Reservations: (434) 296-3184 | Mon–Fri 8:30am–5pm | Schedule at least 
  * PATH — Partnership for Accessible Transportation (Charlottesville) [Charlottesville]: Call toll-free: 888-879-7379 | Serves Charlottesville, Albemarle, Gree
  * MetroAccess — Northern Virginia Paratransit [Northern Virginia]: Apply: (202) 962-2700 | Schedule: (301) 562-5360 | Schedule 1–7 days i
  * SeniorNavigator — Transportation Finder [Virginia]: Search by city or county to find local options across Virginia
  * Hanover DASH — Accessible Transit [Richmond]: Phone: 804-365-3274 | Email: HanoverDASH@hanovercounty.gov
  * Chesterfield County Mobility Services [Richmond]: Contact Chesterfield County for eligibility and scheduling
  * Roundtrip — Medical Transportation Coordination [Virginia]: 877-396-8080 | May be used by your Medicaid health plan for appointmen
  * Shepherd's Center of Richmond — Transportation [Richmond]: 804-355-7282 | Serves Richmond area older adults
  * Piedmont Senior Resources AAA — Medical Transportation [Multiple locations]: Phone: 866-392-8432 | Email: medrides@psraaa.org | Serves southside/ce
  * Fredericksburg Regional Transit (FRED) — Paratransit [Multiple locations]: 540-372-1222 | Apply for eligibility before scheduling | Serves Freder
  * Greater Roanoke Transit (Valley Metro) — Paratransit [Roanoke]: 540-982-2222 | Apply for ADA eligibility | Serves Roanoke City, Salem,
  * JAUNT — Rural Transportation Charlottesville Region [Charlottesville]: 434-296-3184 | Fare-free paratransit | Serves Charlottesville plus Alb
  * Virginia Railway Express (VRE) — Accessibility Services [Northern Virginia]: Fully accessible trains and stations | Connects Fredericksburg and Nor

Vehicle Modification (1):
  * Driver Rehabilitation Programs — Virginia [Virginia]: Virginia DMV CDRS list: dmv.virginia.gov | DriveAbility Winchester: 54


=== VETERANS TAB (VA-Specific Programs) ===
  * Specially Adapted Housing (SAH) Grant [National]: Apply with VA Form 26-4555 at VA.gov | 800-827-1000 | Note: Cannot be com
  * Medicare DME Supplier Finder — Medicare.gov [National]:  Medicare covers 80% of approved DME costs | Requires doctor's prescr
  * Vets 4 Warriors — Veteran Peer Support Line [National]: 855-838-8255 | Available 24/7 | Peer support by veterans for veterans 
  * Bereavement Counseling [National]: Contact your nearest Vet Center: 1-877-927-8387 | No enrollment requir
  * Service Dogs & Companion Animals Program [National]: Requires VA provider approval stating dog is essential to treatment | 
  * Fisher House — Richmond VAMC Lodging [Richmond]: Ext: 6601 or 6639 at Richmond VAMC | Referral from VA Social Worker re
  * Medicare DME Supplier Finder — Medicare.gov [National]:  Medicare covers 80% of approved DME costs with doctor's prescription
  * Habitat for Humanity — Repair Corps Program [Virginia]: Find your local Habitat affiliate at habitat.org | Veterans only | Cri
  * Special Housing Adaptation (SHA) Grant [National]: Apply with VA Form 26-4555 at VA.gov | 800-827-1000 | Note: Cannot be com
  * VA Speech-Language Pathology & Swallowing — Community Referral [National]: Ask your VA provider for a Community Care SLP consult | Require physic
  * VA Prosthetics — AAC Device Coverage for Veterans [National]: Request VA SLP referral for AAC evaluation | VA covers: speech generat

KEY VA HD PROGRAMS:
  * Richmond VAMC PADRECC: (804) 675-5000 — HD specialty clinic
  * PADRECC IDT Clinic: Interdisciplinary evaluation (neurology, PT, OT, SLP, social work, psychology, pharmacy)
  * PADRECC Consortium: 51 VA sites nationwide — veterans outside Richmond can access HD care locally
  * Home-Based Primary Care (HBPC): VA primary care comes to veteran's home
  * Homemaker/Home Health Aide (H/HHA): Personal care at home
  * COACH Program: Home-based HD/dementia care coordination
  * Community Adult Day Healthcare (CADHC): VA-funded adult day program
  * PCAFC: Monthly stipend + health insurance + respite for caregivers — call 1-855-260-3274
  * PGCSS: General Caregiver Support for those not eligible for PCAFC
  * Veteran Directed Care (VDC): Veteran controls care budget, hires own workers
  * Aid & Attendance: Pension benefit for veterans needing ADL help
  * REACH Program: Caregiver education and support
  * Caregiver Support Line: 1-855-260-3274
  * Vets 4 Warriors: 1-855-838-8255 (veteran peer support)
  * Beneficiary Travel: Mileage reimbursement for VA appointments
  * Fisher House Richmond: Free lodging for families during VA treatment
  * Project Lifesaver: GPS bracelet for wandering prevention
  * VR&E (Chapter 31): Home modifications, assistive technology
  * Community Care Program: VA-funded outside care when VA can't provide it
  * Service Dogs: VA coverage for certified service dogs
  * FINVET: Financial resources for veterans
  * VA Advance Directive: VA Form 10-0137


=== HD CLINICS & DOCTORS TAB ===
REGIONAL HD CENTERS:
  * Central Virginia HD Centers: (804) 627-1398 (Ginger Norris) or (804) 229-2669 (Cassandra Hammond, nurse navigator)
  * VCU Parkinson's & Movement Disorders Center: (434) 297-5711
  * UVA Health Adult Neurology: (540) 224-5170
  * Southwest Virginia HD Providers: (919) 684-5713
  * Carilion Clinic HD Program: (615) 936-1924
  * Duke Health HD Program: (757) 507-5000
  * Vanderbilt University Medical Center HD Program: (757) 312-8121
  * Hampton Roads HD Providers: (571) 472-4200
  * Dr. Karen Thomas, DO: (202) 444-8525
  * Dr. Felipe C. Villasis, MD: (410) 955-2398
  * Northern Virginia HD Providers
  * Inova Parkinson's & Movement Disorders Center
  * Georgetown HD Center
  * Johns Hopkins HD Center of Excellence
NATIONAL RESOURCES:
  * HDSA: 1-800-345-4372 | hdsa.org | Social workers, COE finder, support groups
  * HD Reach: hdreach.org | Care navigation
  * HDYO: hdyo.org | Youth support ages 0-35


=== HD YOUTH TAB (Ages 0-35) ===
  * HDYO — Huntington's Disease Youth Organization
  * HDSA National Youth Alliance (NYA)
  * HDYO North American HD Youth Camp
  * HDYO International Young Adult Congress
  * HDYO Land — Interactive Learning Game for Kids
  * HDYO Mentorship Program
  * NYA Day at HDSA Annual Convention
  * HDYO — Resources for Kids
  * HDYO — Resources for Teens
  * HOPES for Kids — HD Education for Students
  * Talking to Kids About HD — Dr. Bonnie Hennig-Trestman
  * How to Talk to Your Kids About HD — HDSA Guide
  * JOIN-HD — Juvenile HD Global Registry
  * Juvenile HD (JoHD) — HDSA Overview & Handbook
  * HDSA's 'Here's the Deal' Video Series — Youth & Family
  * SOAR 365 — Youth Camps & Adult Day Support
  * HDYO Peer Support — Ask for Help
  * HDSA Online Support Groups — Young Adults (18–25)
  * NYA Research Resources for Youth
KEY YOUTH CONTACTS:
  * HDYO: hdyo.org | support@hdyo.org | Ages 0-35 | 15 languages | free camps & mentorship
  * NYA: nya.hdsa.org | nyaboard@gmail.com | Ages 9-35 | free retreats, travel covered
  * HDYO Camp: Free annual summer camp Maryland, ages ~18-25, travel scholarships
  * JOIN-HD: join-hd.org | Juvenile HD global registry
  * SOAR 365 Richmond: Youth camps + adult day for disabilities including HD

=== CLINICAL TRIALS TAB ===
  * ENROLL-HD: enrollhd.org — most important study, open to all HD families including pre-manifest
  * ClinicalTrials.gov: search Huntington Disease for all active trials
  * HSG: huntingtonstudygroup.org — coordinates trials across North America
  * NIH Clinical Center Bethesda MD: ~2 hrs from Richmond, no cost, travel reimbursement

VA & NEARBY TRIAL SITES:
  * VCU HD Center: (804) 627-1398 (Ginger Norris) or (804) 229-2669 (Cassandra Hammond, nurse navigator) — Richmond
  * UVA HD Center: (434) 297-5711 — Charlottesville
  * Johns Hopkins: Baltimore MD
  * Georgetown HD Clinic: Washington DC (~30 min from NoVA)
  * Vanderbilt: Nashville TN (SW Virginia patients)

=== HD NEWS TAB ===
  * HDBuzz: en.hdbuzz.net — research news in plain language
  * HD News: huntingtonsdiseasenews.com — daily patient stories
  * HDSA News: hdsa.org/news
  * Google News: live search for Huntington's Disease

=== FACESOFHD TAB ===
  * Community photo campaign — text photos to (804) 396-3568 or upload directly
  * Goal: end silence around HD and build community visibility`;

let chatHistory = [];
let isLoading = false;

function quickAsk(el) {
  const input = document.getElementById('ai-input');
  input.value = el.textContent;
  autoResize(input);
  sendMessage();
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

function appendMessage(role, content) {
  const container = document.getElementById('ai-messages');
  const isUser = role === 'user';
  const div = document.createElement('div');
  div.style.cssText = 'display:flex;gap:12px;align-items:flex-start' + (isUser ? ';flex-direction:row-reverse' : '');
  const avatar = document.createElement('div');
  avatar.style.cssText = 'width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;' + (isUser ? 'background:#1e3a6e;color:white' : 'background:#6b2d6b;color:white');
  avatar.textContent = isUser ? '' : '';
  const bubble = document.createElement('div');
  bubble.style.cssText = 'padding:12px 16px;font-size:14px;line-height:1.6;max-width:85%;white-space:pre-wrap;' + (isUser ? 'background:#1e3a6e;color:white;border-radius:12px 0 12px 12px' : 'background:#f5f0f8;border-radius:0 12px 12px 12px');
  bubble.textContent = content;
  div.appendChild(avatar);
  div.appendChild(bubble);
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return bubble;
}

function appendLoadingDots() {
  const container = document.getElementById('ai-messages');
  const div = document.createElement('div');
  div.id = 'ai-loading';
  div.style.cssText = 'display:flex;gap:12px;align-items:flex-start';
  div.innerHTML = '<div style="width:36px;height:36px;border-radius:50%;background:#6b2d6b;color:white;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0"></div>' +
    '<div style="background:#f5f0f8;border-radius:0 12px 12px 12px;padding:14px 18px;font-size:20px;letter-spacing:4px;color:#9b6b9b">•••</div>';
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

var AI_MODEL = 'claude-sonnet-5-5';
function aiText(j) { return ((j && j.content) || []).filter(function(b) { return b.type === 'text'; }).map(function(b) { return b.text; }).join('\n').trim(); }
async function sendMessage() {
  const input = document.getElementById('ai-input');
  const text = input.value.trim();
  if (!text || isLoading) return;
  isLoading = true;
  input.value = '';
  input.style.height = '44px';

  appendMessage('user', text);
  chatHistory.push({ role: 'user', content: text });
  appendLoadingDots();

  try {
    const response = await fetch(PROXY_BASE + '/api/claude', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: AI_MODEL,
        max_tokens: 1000,
        system: AI_SYSTEM_PROMPT,
        messages: chatHistory
      })
    });

    const rawText = await response.text();
    let data;
    try { data = JSON.parse(rawText); }
    catch(pe) { throw new Error('Bad response: ' + rawText.substring(0, 200)); }
    if (data.error) throw new Error(JSON.stringify(data.error));
    const reply = aiText(data) || 'Sorry, I could not generate a response. Please try again.';

    document.getElementById('ai-loading')?.remove();
    appendMessage('assistant', reply);
    chatHistory.push({ role: 'assistant', content: reply });
  } catch(e) {
    document.getElementById('ai-loading')?.remove();
    appendMessage('assistant', 'Sorry, I could not answer just now. Please try again in a minute. If it keeps happening, use Report a problem at the bottom of the page.');
    console.error('AI error:', e);
  }
  isLoading = false;
}


// ── SUPPORTING PROVIDERS ─────────────────────────────────────────────────
var SUPPORTING_PROVIDERS = {
  centralva: {
    regionLabel: 'Central Virginia — Richmond & Charlottesville',
    regionColor: '#1e3a6e',
    regionBg: '#e8f0fa',
    providers: [
      {
        name: 'Sheltering Arms Physical Rehabilitation',
        type: 'PT / OT / SLP',
        badges: ['Medicare ','Medicaid '],
        desc: 'One of Virginia\'s leading neurological rehabilitation programs. PT, OT, and SLP under one roof with deep movement disorder experience. HD patients may be referred from VCU HD Center. Multiple Richmond-area locations.',
        phone: '(804) 764-1000',
        url: 'https://www.shelteringarms.com',
        urlLabel: 'shelteringarms.com'
      },
      {
        name: 'Ivy Rehab Physical Therapy — Richmond',
        type: 'PT / OT / SLP',
        badges: ['Medicare '],
        desc: 'Neurological PT, OT, and SLP. Multiple Richmond locations including Midtown. In-home and telehealth therapy available. No prescription needed (Direct Access).',
        url: 'https://ivyrehab.com',
        urlLabel: 'ivyrehab.com'
      },
      {
        name: 'Luna PT — In-Home Physical Therapy',
        type: 'PT (In-Home)',
        badges: ['Medicare ','Medicare Advantage '],
        desc: 'Therapist comes to your home. Highest Medicare performance score 3 years running. Neurological specialization. No prescription required. 7 days/week.',
        phone: '(866) 525-3175',
        url: 'https://www.getluna.com',
        urlLabel: 'getluna.com'
      },
      {
        name: 'UVA Health Rehabilitation Services — Charlottesville',
        type: 'PT / OT / SLP',
        badges: ['Medicare ','Medicaid '],
        desc: 'Comprehensive PT, OT, and SLP integrated with UVA Health. HD patients at UVA can receive coordinated rehab referrals — ask your UVA neurologist directly.',
        phone: '(434) 924-5000',
        url: 'https://uvahealth.com/services/rehabilitation',
        urlLabel: 'uvahealth.com → Rehabilitation'
      },
      {
        name: 'Sentara Home Health — Central Virginia',
        type: 'Home Health Agency',
        badges: ['Medicare ','Medicaid '],
        desc: 'Skilled nursing, PT, OT, SLP, and home health aide services at home. $0 copay under Original Medicare when homebound. Find nearest Sentara home health office.',
        url: 'https://www.sentara.com/medicalservices/home-health-hospice',
        urlLabel: 'sentara.com → Home Health'
      },
      {
        name: 'DispatchHealth — At-Home Physician Care',
        type: 'Home Medical Care',
        badges: ['Medicare ','Medicare Advantage '],
        desc: 'Physician-led medical team at your home for acute care, medication management, and lab work. Same or next-day in Richmond. Ideal when clinic travel is too difficult or unsafe.',
        phone: '1-844-836-0831',
        url: 'https://www.dispatchhealth.com',
        urlLabel: 'dispatchhealth.com'
      },
      {
        name: 'Zeel — In-Home Massage Therapy',
        type: 'Massage',
        badges: ['Private Pay'],
        desc: 'On-demand licensed massage therapist comes to your home. Helpful for muscle rigidity, spasticity, and body tension. Not covered by Medicare as standalone massage.',
        url: 'https://www.zeel.com',
        urlLabel: 'zeel.com'
      },
      {
        name: 'Resilience Counseling — Richmond-Area Psychiatry & Therapy (Telehealth Available)',
        type: 'Psychiatry / Psychology',
        badges: ['Major Insurance '],
        desc: 'Psychiatrist and Psychiatric Nurse Practitioners providing evaluations, medication management, and therapy at Glen Allen and Midlothian locations. Telehealth available statewide for established patients. Specialties include depression, anxiety, mood disorders, and behavioral conditions relevant to HD.',
        phone: '(540) 699-0226',
        url: 'https://www.resiliencecounseling.care',
        urlLabel: 'resiliencecounseling.care'
      },
      {
        name: 'Anderson Music Therapy — Online Statewide (Based in Roanoke)',
        type: 'Music Therapy',
        badges: ['Private Pay','Some Insurance '],
        desc: 'Board-certified music therapist specializing in neurological conditions, TBI, dementia, and end-of-life care. Serves Roanoke, New River Valley, and all of Virginia via online therapy. Highly relevant for HD cognitive, mood, and motor symptoms.',
        url: 'https://www.amusictherapy.com',
        urlLabel: 'amusictherapy.com'
      },
      {
        name: 'Healing Strides of Virginia — Therapeutic Riding (Hampton Roads/Williamsburg Area)',
        type: 'Equine Therapy',
        badges: ['Non-Profit','Sliding Scale'],
        desc: 'PATH Intl. Premier Accredited Center offering therapeutic riding and equine-assisted activities for neurological disorders including MS, TBI, and movement disorders. Serves 60+ diagnoses. Located in the Williamsburg/Hampton Roads area. Non-profit — contact for financial assistance.',
        url: 'https://www.healingstridesofva.org',
        urlLabel: 'healingstridesofva.org'
      },
    ]
  },
  northernva: {
    regionLabel: 'Northern Virginia — DC Metro Area',
    regionColor: '#2d5a9e',
    regionBg: '#dce8f8',
    providers: [
      {
        name: 'Virginian Rehabilitation & Wellness — Fairfax & Chantilly',
        type: 'PT / OT / SLP',
        badges: ['Medicare ','Medicaid '],
        desc: 'Non-profit neurological rehabilitation PT, OT, and SLP since 1998. One of Northern Virginia\'s leading neurological rehab providers with movement disorder experience. Fairfax and Chantilly locations.',
        phone: 'Fairfax: (703) 844-8599 | Chantilly: (703) 844-0690',
        url: '',
        urlLabel: ''
      },
      {
        name: 'The Jackson Clinics — Northern Virginia',
        type: 'PT / Dry Needling',
        badges: ['Medicare '],
        desc: 'Neurological PT for movement disorders including dry needling, manual therapy, and neuroplasticity-based approaches. Multiple NoVA locations. Ask for a therapist with movement disorder experience.',
        url: 'https://thejacksonclinics.com',
        urlLabel: 'thejacksonclinics.com'
      },
      {
        name: 'Sentara Northern Virginia Medical Center — Neurological Rehab',
        type: 'PT / OT / SLP',
        badges: ['Medicare ','Medicaid '],
        desc: 'Neurological rehabilitation PT, OT, and SLP including dry needling. Experience with movement disorders. Inpatient and outpatient services.',
        url: 'https://www.sentara.com/hospitalslocations/sentara-northern-virginia-medical-center/medical-services/rehabilitation-and-therapy',
        urlLabel: 'sentara.com → Rehabilitation'
      },
      {
        name: 'Georgetown University Hospital — Coordinated Rehab',
        type: 'PT / OT / SLP',
        badges: ['Medicare ','Medicaid '],
        desc: 'PT, OT, and SLP integrated with the Georgetown HD Center. Ask your Georgetown HD neurologist for coordinated rehabilitation referrals within the same health system.',
        url: 'https://www.medstarhealth.org/',
        urlLabel: 'georgetownuniversityhospital.org'
      },
      {
        name: 'Luna PT — In-Home Physical Therapy (Northern Virginia)',
        type: 'PT (In-Home)',
        badges: ['Medicare ','Medicare Advantage '],
        desc: 'In-home PT across Northern Virginia. Neurological and geriatric specialization. No prescription required. 7 days/week.',
        phone: '(866) 525-3175',
        url: 'https://www.getluna.com',
        urlLabel: 'getluna.com'
      },
      {
        name: 'NeuroSound Music Therapy — Fairfax (In-Home, Clinic & Community)',
        type: 'Music Therapy',
        badges: ['Private Pay','Some Insurance '],
        desc: 'Board-certified music therapists providing home-based, clinic-based, and community music therapy in Northern Virginia. Individual and group sessions. Evidence-based neurologic music therapy approaches relevant to HD motor, cognitive, and mood symptoms.',
        url: 'https://www.neurosoundmusictherapy.com',
        urlLabel: 'neurosoundmusictherapy.com'
      },
      {
        name: 'Life Enrichment Counseling — Northern VA (Music Therapy & Mental Health)',
        type: 'Music Therapy / Psychology',
        badges: ['Some Insurance '],
        desc: 'Music therapy integrated with counseling services in Northern Virginia. Offers individual and group music therapy alongside licensed mental health services.',
        url: 'https://lifeenrichmentcounseling.com/music-therapy/',
        urlLabel: 'lifeenrichmentcounseling.com'
      },
      {
        name: 'Equine Connection Center — Nokesville (Prince William County)',
        type: 'Equine Therapy',
        badges: ['Non-Profit','Private Pay'],
        desc: 'Non-profit 501(c)(3) offering equine-assisted learning and mental health programs in Northern Virginia. Unmounted programs focused on mindfulness, emotional regulation, and connection — relevant for HD psychiatric and behavioral symptoms. Partners with licensed mental health providers.',
        url: 'https://www.equineconnectioncenter.com',
        urlLabel: 'equineconnectioncenter.com'
      },
    ]
  },
  hamptonroads: {
    regionLabel: 'Hampton Roads / Tidewater',
    regionColor: '#1a5276',
    regionBg: '#d6eaf8',
    providers: [
      {
        name: 'Sentara Therapy Center — Neurological Rehabilitation',
        type: 'PT / OT / SLP / Nursing',
        badges: ['Medicare ','Medicaid '],
        desc: 'Dedicated neurological outpatient rehab with PT, OT, SLP, and nursing. 90-foot unweighting gait track, ADL kitchen/bathroom retraining. Multiple Hampton Roads locations.',
        url: 'https://www.sentara.com/hospitalslocations/sentara-therapy-centers/locations/sentara-therapy-center-neuro-rehab',
        urlLabel: 'sentara.com → Neuro Rehab'
      },
      {
        name: 'Sentara Home Health — Hampton Roads',
        type: 'Home Health Agency',
        badges: ['Medicare ','Medicaid '],
        desc: 'Skilled nursing, PT, OT, SLP, and home health aide services at home. $0 copay under Original Medicare when homebound. Multiple Hampton Roads service areas.',
        url: 'https://www.sentara.com/medicalservices/home-health-hospice',
        urlLabel: 'sentara.com → Home Health'
      },
      {
        name: 'Luna PT — In-Home Physical Therapy (Hampton Roads)',
        type: 'PT (In-Home)',
        badges: ['Medicare ','Medicare Advantage '],
        desc: 'In-home PT across Hampton Roads. Ideal for HD patients for whom traveling to a clinic is difficult or unsafe. No prescription required.',
        phone: '(866) 525-3175',
        url: 'https://www.getluna.com',
        urlLabel: 'getluna.com'
      },
      {
        name: 'Tidewater Music Therapy — Yorktown',
        type: 'Music Therapy',
        badges: ['Private Pay','Some Insurance '],
        desc: 'Board-certified music therapy services for the Hampton Roads community since 2019. In-home and in-office individual and group sessions. Music therapy is evidence-based for neurological motor symptoms, emotional regulation, and cognitive engagement in HD.',
        phone: 'Located at 4030 C George Washington Memorial Hwy, Yorktown VA 23692',
        url: 'https://tidewatermusictherapy.com',
        urlLabel: 'tidewatermusictherapy.com'
      },
      {
        name: 'Healing Strides of Virginia — Therapeutic Riding',
        type: 'Equine Therapy',
        badges: ['Non-Profit','Sliding Scale'],
        desc: 'PATH Intl. Premier Accredited Center since 2013 offering therapeutic riding and equine-assisted activities for neurological disorders. Serves 60+ diagnoses including movement disorders, TBI, and cognitive conditions. Non-profit — contact for financial assistance.',
        url: 'https://www.healingstridesofva.org',
        urlLabel: 'healingstridesofva.org'
      },
      {
        name: 'Tailwinds Ranch — Equine-Assisted Counseling for Veterans (Williamsburg)',
        type: 'Equine Therapy / Veterans',
        badges: ['Non-Profit','Private Pay'],
        desc: 'Located in Williamsburg. Offers equine-assisted counseling for veterans and military families alongside trauma-informed therapy. Relevant for HD veterans dealing with psychological and behavioral symptoms. Staff includes veterans with lived experience.',
        phone: '702-238-5870',
        url: 'https://tailwindsranch.org',
        urlLabel: 'tailwindsranch.org'
      },
      {
        name: 'Tidewater Arts Outreach — Music Therapy (Hampton Roads/Williamsburg/Richmond)',
        type: 'Music Therapy',
        badges: ['Private Pay','Some Insurance '],
        desc: 'Provides music therapy services across Hampton Roads, Williamsburg, and expanding into Richmond. Board-certified music therapists. Virginia Music Therapy Association affiliated.',
        url: 'https://virginiamusictherapy.org',
        urlLabel: 'virginiamusictherapy.org → Find a Therapist'
      },
    ]
  },
  swva: {
    regionLabel: 'Southwest Virginia — Roanoke & Beyond',
    regionColor: '#1b4f72',
    regionBg: '#d4e6f1',
    providers: [
      {
        name: 'Carilion Clinic Rehabilitation Services — Roanoke',
        type: 'PT / OT / SLP',
        badges: ['Medicare ','Medicaid '],
        desc: 'Integrated with the Carilion HD Program. PT, OT, and SLP referrals coordinated through the HD neurology team. Ask your Carilion neurologist for a coordinated plan. Multiple Roanoke Valley locations.',
        phone: '(540) 981-7000',
        url: 'https://www.carilionclinic.org/services/rehabilitation',
        urlLabel: 'carilionclinic.org → Rehabilitation'
      },
      {
        name: 'Luna PT — In-Home Physical Therapy (Check Availability)',
        type: 'PT (In-Home)',
        badges: ['Medicare '],
        desc: 'Home-based PT especially valuable in Southwest Virginia where clinic distances are significant. Check availability in the Roanoke region.',
        phone: '(866) 525-3175',
        url: 'https://www.getluna.com',
        urlLabel: 'getluna.com'
      },
      {
        name: 'Anderson Music Therapy — Roanoke & New River Valley (Online Statewide)',
        type: 'Music Therapy',
        badges: ['Private Pay','Some Insurance '],
        desc: 'Board-certified music therapist based in Roanoke specializing in neurological conditions, TBI, dementia, and end-of-life care. In-person in Roanoke/NRV and online statewide. Highly relevant for HD cognitive, motor, mood, and palliative care needs.',
        url: 'https://www.amusictherapy.com',
        urlLabel: 'amusictherapy.com'
      },
      {
        name: 'Blue Ridge Center for Therapeutic Horsemanship — Shenandoah Valley',
        type: 'Equine Therapy',
        badges: ['Non-Profit','Sliding Scale'],
        desc: 'PATH Intl. certified therapeutic riding and equine-assisted activities for individuals with disabling conditions. Benefits include improved coordination, muscle tone, range of motion, attention, and emotional wellbeing — all relevant to HD. Equine Serving Elders program available.',
        url: 'https://brcth.org',
        urlLabel: 'brcth.org'
      },
    ]
  },
};

var SUPPORTING_ALL_REGIONS = [
      {
        name: 'Medicare Care Compare — Find Any Medicare/Medicaid Provider',
        type: 'Finder',
        badges: [],
        desc: 'Search for Medicare-approved home health agencies, PT, OT, and SLP providers in your zip code. Includes quality ratings and inspection reports.',
        url: 'https://www.medicare.gov/care-compare/',
        urlLabel: 'medicare.gov/care-compare'
      },
      {
        name: 'APTA — Find a Neurological Physical Therapist',
        type: 'PT Finder',
        badges: [],
        desc: 'Filter by neurology specialty and location. Look for Parkinson disease or movement disorder experience.',
        url: 'https://www.neuropt.org/',
        urlLabel: 'neuropt.org/find-a-pt'
      },
      {
        name: 'ASHA — Find a Speech-Language Pathologist',
        type: 'SLP Finder',
        badges: [],
        desc: 'Filter by dysphagia and neurological conditions. Aspiration pneumonia is a leading cause of death in HD — early SLP evaluation is urgent, not optional.',
        url: 'https://www.asha.org/profind/',
        urlLabel: 'asha.org/profind'
      },
      {
        name: 'AOTA — Find an Occupational Therapist',
        type: 'OT Finder',
        badges: [],
        desc: 'Search by specialty and location. OT is critical for ADL documentation for VA benefits and adaptive equipment.',
        url: 'https://www.aota.org/',
        urlLabel: 'aota.org/practice/find-ot'
      },
      {
        name: 'AMTA — Find a Licensed Massage Therapist',
        type: 'Massage Finder',
        badges: ['Private Pay'],
        desc: 'Helpful for muscle rigidity and spasticity. Generally not covered by Medicare as standalone massage — but manual therapy by a licensed PT as part of a PT plan may be covered. Dry needling covered by some Medicare Advantage plans.',
        url: 'https://www.amtamassage.org/find-massage-therapist/',
        urlLabel: 'amtamassage.org'
      },
      {
        name: 'AMTA — Find a Music Therapist Statewide',
        type: 'Music Therapy Finder',
        badges: ['Private Pay','Some Insurance '],
        desc: 'The American Music Therapy Association directory for finding board-certified music therapists (MT-BC) in Virginia. Music therapy is evidence-based for neurological motor symptoms (rhythmic auditory stimulation for gait), cognitive engagement, and emotional regulation — all relevant for HD.',
        url: 'https://www.musictherapy.org/',
        urlLabel: 'musictherapy.org/find'
      },
      {
        name: 'Psychology Today — Find a Psychologist or Psychiatrist (Virginia)',
        type: 'Psychology / Psychiatry Finder',
        badges: ['Medicare ','Medicaid '],
        desc: 'Filter by neurological conditions, Medicare, Medicaid, and telehealth availability. HD patients often need mental health support for depression, anxiety, behavioral dyscontrol, and caregiver stress.',
        url: 'https://www.psychologytoday.com/us/therapists/virginia',
        urlLabel: 'psychologytoday.com → Virginia'
      },
      {
        name: 'Brave Health — Telehealth Mental Health (Statewide)',
        type: 'Telehealth Psychiatry / Therapy',
        badges: ['Medicare ','Medicaid '],
        desc: 'Telehealth therapy and psychiatric medication management via phone or video. Accepts Medicare, Medicaid, and most insurance statewide. Ideal for HD patients who cannot travel or have cognitive/mobility limitations.',
        url: 'https://bebravehealth.com',
        urlLabel: 'bebravehealth.com'
      },
      {
        name: 'e-Psychiatry — Online Psychiatry & Therapy (All Virginia)',
        type: 'Telehealth Psychiatry',
        badges: ['Medicaid ','Most Insurance '],
        desc: 'Secure online platform for therapy and psychiatric medication management across all 50 states. Accepts Medicaid and most major insurance. Useful for HD patients needing ongoing psychiatric medication management for depression, irritability, anxiety, or behavioral symptoms.',
        url: 'https://www.e-psychiatry.com',
        urlLabel: 'e-psychiatry.com'
      },
      {
        name: 'Medicare Telehealth Note — Important for New Patients',
        type: 'Coverage Note',
        badges: [],
        desc: 'Congress has repeatedly delayed Medicare\'s in-person visit requirement for mental health telehealth. Under current law it is delayed for new patients until January 1, 2028. These rules change often, so confirm with your provider before your visit.',
        url: 'https://www.psychiatry.org/psychiatrists/practice/telepsychiatry',
        urlLabel: 'psychiatry.org → Medicare Telehealth Updates'
      },
      {
        name: 'Medicare Home Health — $0 Copay When Homebound',
        type: 'Home Health',
        badges: ['Medicare  $0 copay','Medicaid '],
        desc: 'Covers skilled nursing, PT, OT, SLP, and home health aide services when the patient is homebound. Your physician must certify homebound status and order services. Find certified agencies in your zip code.',
        url: 'https://www.medicare.gov/care-compare/',
        urlLabel: 'medicare.gov/care-compare → Home Health'
      },
      {
        name: 'PATH Intl. — Find Therapeutic Riding Centers Nationwide',
        type: 'Equine Therapy Finder',
        badges: ['Non-Profit'],
        desc: 'The Professional Association of Therapeutic Horsemanship International directory of certified therapeutic riding centers. Search by state and disability type. Equine therapy benefits for HD include improved balance, coordination, core strength, emotional wellbeing, and sensory engagement.',
        url: 'https://pathintl.org/',
        urlLabel: 'pathintl.org/find-center'
      },
];

function renderSupportingProviders(regionId) {
  var container = document.getElementById('supporting-providers');
  if (!container) return;
  var region = SUPPORTING_PROVIDERS[regionId];
  var html = '<h2 class="h-sec" style="margin-top:8px">Therapy, home care and support near you</h2>' +
    '<p class="sp-lead">HD care goes beyond the neurologist. These providers help with movement, speech and swallowing, mental health, home care and caregiver support. Always confirm Medicare or Medicaid acceptance and movement disorder experience before you book.</p>' +
    '<div class="sp-cover"><b>Coverage tips:</b> Medicare Part B covers physical, occupational and speech therapy when medically necessary. In Virginia you can see a physical therapist without a referral (direct access). Home therapy is covered when someone is homebound. Telehealth mental health care is covered by Medicare and Medicaid.</div>';
  if (region) html += '<h3 class="sp-h">' + escHtml(region.regionLabel) + '</h3><div class="sp-grid">' + region.providers.map(buildSupportingCard).join('') + '</div>';
  html += '<h3 class="sp-h">Anywhere in Virginia: finders, telehealth and home care</h3><div class="sp-grid">' + SUPPORTING_ALL_REGIONS.map(buildSupportingCard).join('') + '</div>';
  container.innerHTML = html;
}

function buildSupportingCard(p) {
  var tel = p.phone ? 'tel:' + String(p.phone).replace(/[^\d]/g, '') : '';
  var host = p.url ? (p.urlLabel || p.url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]) : '';
  return '<div class="sp-card"><div class="sp-top">' + (p.type ? '<span class="sp-type">' + escHtml(p.type) + '</span>' : '') + (p.badges || []).map(function(b) { return '<span class="sp-b">' + escHtml(String(b).trim()) + '</span>'; }).join('') + '</div>' +
    '<b>' + escHtml(p.name) + '</b>' + (p.desc ? '<p>' + escHtml(p.desc) + '</p>' : '') +
    '<div class="sp-acts">' + (p.phone ? '<a href="' + tel + '">Call ' + escHtml(p.phone) + '</a>' : '') + (p.url ? '<a href="' + escHtml(p.url) + '" target="_blank" rel="noopener">' + escHtml(host) + '</a>' : '') + '</div></div>';
}

// ── ADVOCACY COPY ACTIONS ────────────────────────────────────────────────
function copyAction(textareaId, confirmId) {
  var ta = document.getElementById(textareaId);
  var nameInput = document.getElementById(textareaId.replace('-msg','-name'));
  if (nameInput && nameInput.value.trim()) {
    ta.value = ta.value.replace('[YOUR NAME & CONNECTION TO HD]', nameInput.value.trim());
  }
  ta.select();
  ta.setSelectionRange(0, 99999);
  try {
    navigator.clipboard.writeText(ta.value).catch(function() {
      document.execCommand('copy');
    });
  } catch(e) {
    document.execCommand('copy');
  }
  var confirm = document.getElementById(confirmId);
  if (confirm) {
    confirm.style.display = 'inline';
    setTimeout(function() { confirm.style.display = 'none'; }, 3000);
  }
}

function openEmailAction(textareaId, nameInputId, to, subject) {
  var ta = document.getElementById(textareaId);
  var nameInput = document.getElementById(nameInputId);
  var body = ta.value;
  if (nameInput && nameInput.value.trim()) {
    body = body.replace('[YOUR NAME & CONNECTION TO HD]', nameInput.value.trim());
  }
  var mailto = 'mailto:' + encodeURIComponent(to) +
    '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body);
  window.open(mailto, '_blank');
}

// ── HASH ROUTING ─────────────────────────────────────────────────────────
var HASH_TO_TAB = {
  '#resources':'resources', '#veterans':'veterans', '#ssdi':'ssdi',
  '#medicare':'medicare', '#trials':'trials', '#news':'news',
  '#youth':'youth', '#facesofhd':'faces', '#faces':'faces', '#advocacy':'advocacy', '#events':'events', '#clinics':'clinics',
  '#home':'home', '#photos':'photos', '#albums':'photos', '#search':'search', '#start':'start', '#starthere':'start', '#planning':'planning', '#legal':'planning',
  '#ltc':'ltc', '#longtermcare':'ltc', '#espanol':'espanol', '#es':'espanol', '#picks':'picks', '#erinspicks':'picks', '#add-erin':'picks', '#watch':'watch', '#guides':'guides', '#plan':'plan', '#my-plan':'plan', '#myplan':'plan', '#caregivers':'caregivers', '#caregiver':'caregivers', '#respite':'caregivers', '#videos':'watch', '#stories':'watch', '#connect':'home', '#help':'help', '#find-help':'help', '#learn':'learn', '#today':'home'
};
var TAB_TO_HASH = {
  'resources':'#resources', 'veterans':'#veterans', 'ssdi':'#ssdi',
  'medicare':'#medicare', 'trials':'#trials', 'news':'#news',
  'youth':'#youth', 'faces':'#facesofhd', 'advocacy':'#advocacy', 'events':'#events', 'clinics':'#clinics',
  'home':'#home', 'photos':'#photos', 'search':'#search', 'start':'#start', 'planning':'#planning', 'ltc':'#ltc', 'espanol':'#espanol', 'picks':'#picks', 'watch':'#watch', 'guides':'#guides', 'plan':'#plan', 'caregivers':'#caregivers', 'help':'#help', 'learn':'#learn'
};

function switchTabByHash(hash) {
  if (hash === '#plan-needs' || hash === '#needs-check') { switchTab('plan', null); plTab('needs'); setTimeout(function() { var n = document.getElementById('pl-p-needs'); if (n) n.scrollIntoView({ block: 'start' }); }, 200); return true; }
  if (hash === '#plan-contacts') { switchTab('plan', null); plTab('contacts'); return true; }
  var gEl = /^#(g|ev)-[a-z-]+$/.test(hash) && document.getElementById(hash.slice(1));
  var gPane = gEl && gEl.closest('.pane'); if (gPane) { if (gEl.tagName === 'DETAILS') gEl.open = true; switchTab(gPane.id.replace('pane-', ''), null); setTimeout(function() { gEl.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); return true; }
  var tabId = HASH_TO_TAB[hash.toLowerCase()];
  if (!tabId || !document.getElementById('pane-' + tabId)) return false;
  switchTab(tabId, null);
  return true;
}

var _origSwitchTab = switchTab;
switchTab = function(id, btn) {
  _origSwitchTab(id, btn);
  if (TAB_TO_HASH[id]) { try { history.replaceState(null, '', TAB_TO_HASH[id]); } catch(e) {} }
  try { if (window.goatcounter && goatcounter.count && window._gcLast !== id) { window._gcLast = id; goatcounter.count({ path: '/' + id, title: document.title }); } } catch (e) {}
};

window.addEventListener('hashchange', function() {
  if (switchTabByHash(window.location.hash)) {
    closeNavMenus(); closeSheet();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});



// ── SEARCH THE WHOLE GUIDE ────────────────────────────────────────────────
var GS_SECTIONS = [
  ['start', 'New to HD? Start Here', 'First steps checklist, emergency card', 'diagnosed new start first steps checklist emergency card begin'],
  ['clinics', 'HD Clinics & Doctors', 'VCU, UVA, Carilion and specialists', 'clinic doctor neurologist vcu uva carilion specialist center appointment'],
  ['resources', 'Resource Directory', 'Every service in one place', 'directory services help near me find local care'],
  ['ssdi', 'SSDI / SSI', 'Disability benefits step by step', 'ssdi ssi disability social security apply denied appeal compassionate allowance money income'],
  ['medicare', 'Medicare & Medicaid', 'Coverage and the 29-month wait', 'medicare medicaid insurance coverage waiver ccc plus health insurance 29 month'],
  ['veterans', 'Veterans', 'VA care, caregiver program, claims', 'veteran va military pcafc caregiver stipend service connection sah grant'],
  ['planning', 'Legal & Financial Planning', 'Directives, power of attorney, ABLE', 'legal will power of attorney advance directive trust able account guardianship lawyer elder law'],
  ['ltc', 'Long-Term Care', 'In-home help to nursing care', 'nursing home assisted living home care hospice long term care facility respite'],
  ['plan', 'My HD Plan', 'Save your projects, check off steps, record calls and get a to-do list', 'my plan dashboard project to do todo task checklist goal record call notes transcribe meeting schedule reminder helper family collaborate track progress'],
  ['caregivers', 'Caregiving & in-home care', 'Help at home, getting paid to care for family, respite and HD caregiver groups', 'in-home home care aide aides personal care home health pace consumer directed employer of record fiscal agent ppl cdcn paid family caregiver spouse paid caregiver caregiver caregiving carer respite break voucher adult day training class paid pay compensation stipend consumer directed spouse family facebook group support burnout'],
  ['guides', 'Guides for the hard parts', 'Gene testing, driving, work, swallowing, crisis plans and more', 'guide testing gene juvenile jhd driving dmv work job fmla ada swallowing choking eating crisis behavior anger guardianship hospice end of life grief'],
  ['trials', 'Clinical Trials', 'Live trials and research near you', 'trial research study amt-130 votoplam gene therapy treatment cure enroll'],
  ['news', 'HD News', 'Research and community news', 'news research latest updates'],
  ['youth', 'HD Youth', 'For kids, teens and young adults', 'kids teens children young adult school parent youth'],
  ['faces', '#FacesofHD', 'Community mural; add your photo', 'faces mural photo community stories'],
  ['watch', 'Video stories', 'Families and experts, in their own words', 'video videos watch stories story youtube talk'],
  ['photos', 'Photo Albums', 'Moments from community events', 'photos album pictures awareness day'],
  ['events', 'Events, talks and research news', 'Plain-language 2026 research news, recorded talks, webinars and events', 'events walk conference calendar awareness day convention webinar talk video recording research news amt-130 votoplam sky-0515 brezosiran pridopidine tominersen fda msh3'],
  ['advocacy', 'Advocacy', 'Write your lawmakers in minutes', 'advocacy lawmaker legislator congress senator delegate letter proclamation parity act'],
  ['mentor', 'Peer mentor pilot', 'Sign up to have a mentor or be one; launching once enough people join', 'mentor peer talk someone been there support buddy'],
  ['picks', 'Picks that help', 'Make and share your own list of what helps', 'products equipment picks list shopping amazon spoon'],
  ['espanol', 'Español', 'Recursos en español', 'spanish espanol español latino']
];
var _gsIdx = null;
function gsIndex() {
  if (_gsIdx) return _gsIdx;
  var items = [];
  GS_SECTIONS.forEach(function(x) { items.push({ k: 'sec', t: x[1], d: x[2], w: x[3], go: x[0] }); });
  document.querySelectorAll('.pane').forEach(function(p) {
    var pid = p.id.replace('pane-', '');
    if (pid === 'home' || pid === 'resources' || pid === 'search') return;
    p.querySelectorAll('.med-card-title, .sec-title, .pane h3, .guide h4, .step-item b, .step-item h4').forEach(function(h) {
      var t = (h.textContent || '').trim().replace(/\s+/g, ' '); if (t.length < 4 || t.length > 120) return;
      var card = h.closest('.med-card, .step-item, article, section, .callout') || h.parentNode;
      var d = (card.textContent || '').replace(/\s+/g, ' ').replace(t, '').trim();
      var sec = GS_SECTIONS.filter(function(x) { return x[0] === pid; })[0];
      items.push({ k: 'guide', t: t, d: (sec ? sec[1] + ': ' : '') + d.slice(0, 110), w: d.slice(0, 600), go: pid, el: h });
    });
  });
  try { dirResources().forEach(function(r) { items.push({ k: 'dir', t: r["Resource"], d: [r._locLabel || r["Location"], r["Category"]].filter(Boolean).join(' · '), w: (r["Description"] || '') + ' ' + (r["Tags"] || '') + ' ' + (r["Category"] || '') + ' ' + (r["Location"] || ''), r: r }); }); } catch (e) {}
  try { TRIAL_RESULTS.forEach(function(x) { items.push({ k: 'trial', t: x.drug, d: 'Clinical trial: ' + x.txt.slice(0, 90) + '…', w: x.txt + ' trial research treatment', go: 'trials' }); }); } catch (e) {}
  try { COE.forEach(function(c) { items.push({ k: 'guide', t: c.name, d: 'HD center: ' + c.where + ' · ' + c.book, w: c.team.map(function(t) { return t.n + ' ' + t.r; }).join(' ') + ' ' + c.offers.join(' ') + ' center of excellence clinic', go: 'clinics', coe: c.id }); c.team.concat(c.services || []).forEach(function(t) { items.push({ k: 'guide', t: t.n, d: t.r.split('.')[0] + ', ' + c.short, w: c.name + ' ' + t.r + ' ' + t.g + (t.g === 'pharm' ? ' pharmacy medication prescription refill' : t.g === 'pall' ? ' palliative hospice comfort' : t.g === 'rehab' ? ' therapy pt ot speech swallow' : t.g === 'gc' ? ' genetic counseling testing' : t.g === 'psych' ? ' psychiatry psychology mental health' : ''), go: 'clinics', coe: c.id }); }); }); } catch (e) {}
  COE.forEach(function(c) { if (c.give && c.id !== 'vcu') items.push({ k: 'sec', t: 'Give to the ' + c.short + ' HD fund', d: c.give.label, w: 'donate donation give giving fund money support research ' + c.short.toLowerCase(), url: c.give.url }); });
  items.push({ k: 'sec', t: 'Give to VCU\'s HD fund', d: 'Huntington\'s Disease Current Fund, MCV Foundation', w: 'donate donation give giving fund money support vcu mcv foundation research', url: VCU_HD_FUND });
  items.forEach(function(it) { it._t = it.t.toLowerCase(); it._w = (it.w || '').toLowerCase() + ' ' + (it.d || '').toLowerCase(); });
  _gsIdx = items; return items;
}
var GS_SYN = { ssdi: 'disability', ssi: 'disability', ramp: 'home accessibility|wheelchair', wheelchair: 'mobility', lawyer: 'legal|attorney', money: 'financial', respite: 'caregiver|adult day', nursing: 'long-term care|nursing home', doctor: 'clinic|neurolog', therapist: 'therapy', pt: 'physical therapy', ot: 'occupational therapy', speech: 'speech-language|swallow', swallow: 'swallow', va: 'veteran', military: 'veteran', test: 'genetic testing', testing: 'genetic', counselor: 'counseling|mental health', depression: 'mental health|counseling' };
function gsSearch(q) {
  q = String(q || '').toLowerCase().trim(); if (q.length < 2) return [];
  var words = q.split(/[^a-z0-9ñáéíóú-]+/).filter(function(w) { return w.length > 1 && !/^(the|and|for|how|do|i|a|to|of|in|my|is|can|what|with|get|apply)$/.test(w); });
  if (!words.length) words = [q];
  var exp = words.map(function(w) { return [w].concat((GS_SYN[w] || '').split('|').filter(Boolean)); });
  return gsIndex().map(function(it) {
    var sc = 0, all = true;
    exp.forEach(function(alts) {
      var hit = 0;
      alts.forEach(function(w, ai) { var m = ai ? 0.6 : 1; if (it._t.indexOf(w) >= 0) hit = Math.max(hit, (it._t.indexOf(w) === 0 ? 6 : 4) * m); else if (it._w.indexOf(w) >= 0) hit = Math.max(hit, 1.2 * m); });
      if (!hit) all = false; sc += hit;
    });
    if (!all) sc *= 0.35;
    if (it.k === 'sec') sc *= 1.5;
    return { it: it, sc: sc };
  }).filter(function(x) { return x.sc >= 1.2; }).sort(function(a, b) { return b.sc - a.sc; }).map(function(x) { return x.it; });
}
var _gsLast = [];
function gsRender(q, boxId) {
  var box = document.getElementById(boxId); if (!box) return;
  q = String(q || '').trim();
  if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
  var res = gsSearch(q), groups = { sec: [], guide: [], trial: [], dir: [] };
  res.forEach(function(it) { if (groups[it.k].length < (it.k === 'dir' ? 5 : it.k === 'guide' ? 5 : 3)) groups[it.k].push(it); });
  _gsLast = [];
  var ico = { sec: '&#9654;', guide: '&#9776;', trial: '&#9879;', dir: '&#9733;' };
  var label = { sec: 'Sections', guide: 'In the guide', trial: 'Research', dir: 'Services' };
  var html = '';
  var order = []; res.forEach(function(it) { if (order.indexOf(it.k) < 0) order.push(it.k); });
  if (order.indexOf('sec') > 0) { order.splice(order.indexOf('sec'), 1); order.unshift('sec'); }
  order.forEach(function(k) {
    if (!groups[k].length) return;
    html += '<div class="gs-group">' + label[k] + '</div>';
    groups[k].forEach(function(it) { var n = _gsLast.push(it) - 1; html += '<button type="button" class="gs-item" role="option" onclick="gsGo(' + n + ')"><span class="gs-ico" aria-hidden="true">' + ico[k] + '</span><span><b>' + escHtml(it.t) + '</b><span>' + escHtml(it.d || '') + '</span></span></button>'; });
  });
  html += '<button type="button" class="gs-item gs-ask" onclick="gsAsk(' + escHtml(JSON.stringify(q)).replace(/'/g, '&#39;') + ')"><span class="gs-ico" aria-hidden="true">?</span><span><b>Ask our assistant</b><span>&ldquo;' + escHtml(q) + '&rdquo;</span></span></button>';
  box.innerHTML = html; box.hidden = false;
}
var _gsT = null;
function gsLive(q, boxId) { clearTimeout(_gsT); _gsT = setTimeout(function() { gsRender(q, boxId); }, 120); }
function gsGo(n) {
  var it = _gsLast[n]; if (!it) return;
  ['home-results', 'gs-modal-results', 'fh-results'].forEach(function(id) { var b = document.getElementById(id); if (b) b.hidden = true; });
  var hq = document.getElementById('home-q'); if (hq) hq.value = '';
  if (it.k === 'dir') { var i = shownResources.push(it.r) - 1; openResource(i); return; }
  if (it.url) { window.open(it.url, '_blank', 'noopener'); return; }
  if (it.go === 'mentor') { openMentor('find'); return; }
  if (it.coe) { try { closeReader(); } catch (e) {} switchTab('clinics', null); coeRender(it.coe); setTimeout(function() { document.getElementById('coe-tabs').scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80); return; }
  try { closeReader(); } catch (e) {}
  switchTab(it.go, null);
  setTimeout(function() {
    var el = it.el;
    if (el) {
      var sec = el.closest('.ssdi-section, .med-section, .vet-nav-section');
      if (sec && getComputedStyle(sec).display === 'none') {
        var id = sec.id, fn = id.indexOf('ssdi-section-') === 0 ? 'showSSDISection' : id.indexOf('med-section-') === 0 ? 'showMedSection' : 'showVetSection';
        var key = id.replace(/^(ssdi-section-|med-section-|vet-section-)/, '');
        var pill = document.querySelector('[onclick*="' + fn + "('" + key + "'" + '"]');
        try { window[fn](key, pill); } catch (e) {}
      }
      var card = el.closest('.med-card, .step-item, section') || el;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' }); card.classList.remove('gs-hit'); void card.offsetWidth; card.classList.add('gs-hit');
    } else window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 80);
}
function gsAsk(q) {
  try { closeReader(); } catch (e) {}
  location.hash = '#search';
  setTimeout(function() { var inp = document.getElementById('ai-input'); if (inp) { inp.value = q; try { sendMessage(); } catch (err) {} } }, 80);
}
function openSearch() {
  openReader('Search', '#5B2D8E', '<h2 id="rd-title" style="margin-bottom:12px">Search the guide</h2><form class="gs-box" role="search" onsubmit="event.preventDefault();var f=document.querySelector(\'#gs-modal-results .gs-item\');if(f)f.click()"><input id="gs-q" type="search" placeholder="Try SSDI, ramp, respite, Roanoke" autocomplete="off" oninput="gsLive(this.value,\'gs-modal-results\')" aria-controls="gs-modal-results"></form><div class="gs-results" id="gs-modal-results" hidden></div><p class="gs-hint">Searches every page, guide and service on this site.</p>');
  setTimeout(function() { var i = document.getElementById('gs-q'); if (i) i.focus(); }, 60);
}
document.addEventListener('click', function(e) { var b = document.getElementById('home-results'); if (b && !b.hidden && !e.target.closest('#home-results, .hero-search')) b.hidden = true; });

// ── KEEP PEOPLE ON THE SITE: preview outside links here first ───────────
var LP_META = 'hdva_meta_v1';
function lpSkip(a, e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return true;
  var h = a.getAttribute('href') || '';
  if (!/^https?:\/\//i.test(h)) return true;
  try { if (new URL(h).host.replace(/^www\./, '') === location.host.replace(/^www\./, '')) return true; } catch (x) { return true; }
  if (a.hasAttribute('download') || a.closest('#reader, .fh-cta, .ev-add, .sf-tools, .es-full, .rt, .pk-item, .su-form, [data-direct], .nav-menu, .sheet, .bottom-bar, .lightbox, #faces-form')) return true;
  if (/translate\.goog|calendar\.google|docs\.google\.com\/forms|facebook\.com\/groups\/1277295854467760/i.test(h)) return true;
  return false;
}
function lpContext(a) {
  var card = a.closest('.med-card, .step-item, .callout, .fh-card, .ev-item, section, .pane') || a.parentNode;
  var head = card.querySelector('.med-card-title, h3, h2');
  var block = a.closest('p, li, .lg-box, td, .callout') || card;
  var text = (block.innerText || block.textContent || '').replace(/\s+/g, ' ').trim();
  if (text.length > 360) { var at = text.indexOf((a.innerText || a.textContent || '').trim()); var st = Math.max(0, at - 180); text = (st ? '…' : '') + text.slice(st, st + 340).trim() + '…'; }
  return { title: head && !head.contains(a) ? head.textContent.replace(/\s+/g, ' ').trim().slice(0, 90) : '', text: text };
}
function erDirMatch(u) {
  var k = erNorm(u), found = null;
  try { dirResources().some(function(r) { if (r["Link to Resource"] && erNorm(r["Link to Resource"]) === k) { found = r; return true; } }); } catch (e) {}
  return found;
}
function lpOpen(url, label, ctx) {
  var d = null; try { d = erDirMatch(url); } catch (e) {}
  if (d) { var i = shownResources.push(d) - 1; openResource(i); return; }
  var host = pkHost(url), meta = (erLS(LP_META) || {})[erNorm(url)] || null;
  var key = erNorm(url);
  var ri = (typeof RES_IMG !== 'undefined' && (RES_IMG[url] || RES_IMG[url.replace(/\/$/, '')] || RES_IMG[url + '/'])) || '';
  var draw = function(m) {
    var img = (m && m.i) || String(ri || '').replace(/^i:/, ''), logo = !(m && m.i) && /^i:/.test(String(ri || ''));
    var title = (m && m.t) || (label && label.length > 3 && !/^(here|link|click|more|visit|website|→)$/i.test(label) ? label : host);
    return (img && /^https:/.test(img) ? '<div class="lp-hero' + (logo ? ' logo' : '') + '" style="background-image:url(&quot;' + escHtml(img) + '&quot;)"></div>' : '') +
      (title !== host ? '<p class="lp-host"><img alt="" src="https://www.google.com/s2/favicons?sz=64&domain=' + encodeURIComponent(host) + '" onerror="this.remove()">' + escHtml(host) + '</p>' : '') +
      '<h2 id="rd-title">' + escHtml(title) + '</h2>' +
      (m && m.d ? '<p class="lp-desc">' + escHtml(m.d) + '</p>' : (m ? '' : '<p class="lp-wait" id="lp-wait">Getting a preview…</p>')) +
      (ctx && ctx.text ? '<div class="lp-ctx"><b>' + (ctx.title ? 'From our guide: ' + escHtml(ctx.title) : 'From our guide') + '</b>' + escHtml(ctx.text) + '</div>' : '') +
      '<div class="rd-cta"><a class="btn-plum" href="' + escHtml(url) + '" target="_blank" rel="noopener">Open ' + escHtml(host) + ' &#8599;</a><button type="button" class="btn-line" onclick="lpSave(' + escHtml(JSON.stringify([url, title])).replace(/'/g, '&#39;') + ')">&#9825; Save to my list</button></div>' +
      '<p class="rd-credit">This opens a site HDVA does not run. Details there can change, so call ahead.</p>';
  };
  openReader('Before you go', '#5B2D8E', '<div id="lp-body">' + draw(meta) + '</div>');
  if (meta || typeof PROXY_BASE === 'undefined') return;
  var ctl = new AbortController(); setTimeout(function() { ctl.abort(); }, 8000);
  fetch(PROXY_BASE + '/api/rss?url=' + encodeURIComponent(url), { signal: ctl.signal }).then(function(r) { return r.ok ? r.text() : ''; }).then(function(h) {
    var pick = function(re) { var m = h.match(re); return m ? m[1].replace(/&amp;/g, '&').replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&#8217;/g, '’').trim() : ''; };
    var og = function(p) { return pick(new RegExp('<meta[^>]+(?:property|name)=["\']' + p + '["\'][^>]+content=["\']([^"\']+)', 'i')) || pick(new RegExp('<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\']' + p + '["\']', 'i')); };
    var t = og('og:title') || pick(/<title[^>]*>([^<]+)/i), dsc = og('og:description') || og('description'), im = og('og:image');
    if (/not found|404|forbidden|access denied|captcha|just a moment/i.test(t)) { t = ''; dsc = ''; }
    var m = { t: t.slice(0, 100), d: dsc.slice(0, 300), i: /^https:\/\//.test(im) ? im : '' };
    var all = erLS(LP_META) || {}; all[key] = m; erLS(LP_META, all);
    var body = document.getElementById('lp-body'); if (body && !document.getElementById('reader').hidden) body.innerHTML = draw(m);
  }).catch(function() { var w = document.getElementById('lp-wait'); if (w) w.remove(); });
}
function lpSave(arr) {
  var m = pkLoad(); if (!m.i.some(function(x) { return x.u === arr[0]; })) { m.i.push({ n: String(arr[1]).slice(0, 80), u: pkSafeUrl(arr[0]), k: 'help', w: '' }); pkStore(); updateCart(); }
  var b = event && event.target; if (b) { b.textContent = 'Saved to My list'; sparkle(b); }
}
document.addEventListener('click', function(e) {
  var a = e.target.closest && e.target.closest('a[href]'); if (!a || lpSkip(a, e)) return;
  e.preventDefault();
  lpOpen(a.href, (a.textContent || '').replace(/[→↗›»]/g, '').trim(), lpContext(a));
}, false);


// ── THE SHORT VERSION + COLLAPSIBLE GUIDE CARDS ───────────────────────────
var SHORT = {
  ssdi: { k: 'SSDI and SSI', h: 'The short version', p: 'Seven steps. Check them off as you go; this device remembers.', steps: [
    ['Apply as soon as HD makes work hard. Online at <b>ssa.gov</b>, by phone at <b>1-800-772-1213</b>, or at a Social Security office.', 'How to Apply'],
    ['At the very start, ask for a <b>Compassionate Allowance</b>. HD is on the list (code DI 23022.923). Put it in the Remarks section.', 'Compassionate Allowance'],
    ['Use the <b>earliest onset date</b> your records support: when HD first affected your work, not your diagnosis date. It sets back pay and the Medicare clock.', 'Onset Date'],
    ['Gather a <b>neurologist letter</b>, 15 years of work history, medical records and a medication list.', 'Complete Document Checklist'],
    ['If income and savings are low, apply for <b>SSI</b> at the same time.', 'SSDI vs SSI'],
    ['Plan for the <b>29-month wait</b> for Medicare: Medicaid, a Marketplace plan, COBRA or a spouse\'s plan.', 'Medicaid Bridge'],
    ['Get <b>free expert help</b> from Ask Allison, HDSA\'s disability attorney. If denied, appeal within 60 days.', 'Ask Allison']
  ] },
  medicare: { k: 'Medicare and Medicaid', h: 'The short version', p: 'Five steps to get covered and stay covered.', steps: [
    ['SSDI approval starts the <b>Medicare clock</b>: coverage begins 29 months after your disability onset date.', 'How HD Patients Qualify'],
    ['While you wait, check <b>Virginia Medicaid (Cardinal Care)</b> at commonhelp.virginia.gov. Many HD families qualify.', 'Cardinal Care'],
    ['As care needs grow, ask about the <b>CCC Plus waiver</b> for help at home instead of a nursing home.', 'CCC Plus'],
    ['If you have both Medicare and Medicaid, look at a <b>Dual Special Needs Plan (D-SNP)</b>.', 'Dual Special Needs'],
    ['Get <b>free, unbiased counseling</b> from Virginia\'s VICAP program at 1-800-552-3402.', 'Free Help in Virginia']
  ] },
  veterans: { k: 'Veterans with HD', h: 'The short version', p: 'Seven steps, in order. Check them off as you go.', steps: [
    ['<b>Enroll in VA health care</b>, even if you have other insurance.', 'Step 1'],
    ['<b>Meet your VA social worker</b> and primary care team. Keep notes of every conversation.', 'Step 2'],
    ['Ask for <b>HD-specific neurological care</b>, such as the Richmond VA PADRECC.', 'Step 3'],
    ['<b>File for a VA disability rating now.</b> Do not wait for symptoms to get worse.', 'Step 4'],
    ['As HD progresses, <b>appeal for 100% Permanent and Total</b>.', 'Step 5'],
    ['<b>Apply for SSDI too.</b> VA and Social Security benefits can be paid together.', 'Step 6'],
    ['Turn on <b>home and caregiver programs</b>, including the caregiver stipend (PCAFC).', 'Step 7']
  ] }
};
function svKey(pid) { return 'hdva_sv_' + pid; }
function svRender(pid) {
  var cfg = SHORT[pid], pane = document.getElementById('pane-' + pid); if (!cfg || !pane) return;
  var done = {}; try { done = JSON.parse(localStorage.getItem(svKey(pid)) || '{}') || {}; } catch (e) {}
  var box = document.getElementById('sv-' + pid);
  if (!box) { box = document.createElement('section'); box.className = 'sv'; box.id = 'sv-' + pid; box.setAttribute('aria-label', 'The short version'); var hd = pane.querySelector('.dir-header'); (hd ? hd.parentNode.insertBefore(box, hd.nextSibling) : pane.insertBefore(box, pane.firstChild)); }
  var n = cfg.steps.filter(function(x, i) { return done[i]; }).length;
  box.innerHTML = '<p class="sv-k">' + cfg.k + '</p><h3>' + cfg.h + '</h3><p>' + cfg.p + '</p>' +
    '<div class="sv-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + cfg.steps.length + '" aria-valuenow="' + n + '" aria-label="Steps done"><i style="width:' + Math.round(100 * n / cfg.steps.length) + '%"></i></div><ol>' +
    cfg.steps.map(function(st, i) { return '<li class="' + (done[i] ? 'done' : '') + '"><input type="checkbox" id="sv-' + pid + '-' + i + '" ' + (done[i] ? 'checked' : '') + ' onchange="svToggle(\'' + pid + '\',' + i + ',this)" aria-label="Done: step ' + (i + 1) + '"><div><label class="sv-t" for="sv-' + pid + '-' + i + '">' + st[0] + '</label><br><button type="button" class="sv-more" onclick="svJump(\'' + pid + '\',' + i + ')">Read more</button></div></li>'; }).join('') +
    '</ol><div class="sv-foot"><span>' + n + ' of ' + cfg.steps.length + ' done</span>' + (n ? '<button type="button" onclick="svReset(\'' + pid + '\')">Start over</button>' : '') + '</div>';
}
function svToggle(pid, i, cb) { var d = {}; try { d = JSON.parse(localStorage.getItem(svKey(pid)) || '{}') || {}; } catch (e) {} d[i] = cb.checked; try { localStorage.setItem(svKey(pid), JSON.stringify(d)); } catch (e) {} svRender(pid); if (cb.checked) { var li = document.querySelectorAll('#sv-' + pid + ' li')[i]; if (li) sparkle(li); } var nb = document.getElementById('sv-' + pid + '-' + i); if (nb) nb.focus(); }
function svReset(pid) { try { localStorage.removeItem(svKey(pid)); } catch (e) {} svRender(pid); }
function svJump(pid, i) {
  var want = SHORT[pid].steps[i][1].toLowerCase(), pane = document.getElementById('pane-' + pid), hit = null;
  pane.querySelectorAll('.med-card-title').forEach(function(t) { if (!hit && t.textContent.toLowerCase().indexOf(want) >= 0) hit = t; });
  if (!hit) return;
  var sec = hit.closest('.ssdi-section, .med-section, .vet-nav-section');
  if (sec && getComputedStyle(sec).display === 'none') {
    var id = sec.id, fn = id.indexOf('ssdi-section-') === 0 ? 'showSSDISection' : id.indexOf('med-section-') === 0 ? 'showMedSection' : 'showVetSection';
    var key = id.replace(/^(ssdi-section-|med-section-|vet-section-)/, '');
    try { window[fn](key, document.querySelector('[onclick*="' + fn + "('" + key + "'" + '"]')); } catch (e) {}
  }
  var card = hit.closest('.med-card'); if (card) mcOpen(card, true);
  (card || hit).scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (card) { card.classList.remove('gs-hit'); void card.offsetWidth; card.classList.add('gs-hit'); }
}
function mcOpen(card, on) { card.classList.toggle('open', on); var t = card.querySelector('.mc-t'); if (t) t.setAttribute('aria-expanded', String(on)); }
function mcSetup(pid) {
  var pane = document.getElementById('pane-' + pid); if (!pane) return;
  pane.querySelectorAll('.med-card').forEach(function(card, idx) {
    if (card.classList.contains('mc')) return;
    var t = card.querySelector(':scope > .med-card-title'); if (!t) return;
    var body = document.createElement('div'); body.className = 'mc-body'; body.id = 'mcb-' + pid + '-' + idx;
    var kids = []; for (var c = t.nextSibling; c; c = c.nextSibling) kids.push(c);
    kids.forEach(function(k) { body.appendChild(k); });
    var peekText = (body.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 180);
    var peek = document.createElement('p'); peek.className = 'mc-peek'; peek.textContent = peekText;
    card.appendChild(peek); card.appendChild(body); card.classList.add('mc');
    t.classList.add('mc-t'); t.setAttribute('role', 'button'); t.setAttribute('tabindex', '0'); t.setAttribute('aria-expanded', 'false'); t.setAttribute('aria-controls', body.id);
    var tog = function() { mcOpen(card, !card.classList.contains('open')); };
    t.addEventListener('click', tog); t.addEventListener('keydown', function(e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
    peek.addEventListener('click', tog);
  });
  pane.querySelectorAll('.ssdi-section, .med-section, .vet-nav-section').forEach(function(sec) {
    if (!sec.querySelector('.med-card.mc') || sec.querySelector('.mc-all')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'mc-all'; b.textContent = 'Open all';
    b.onclick = function() { var cards = sec.querySelectorAll('.med-card.mc'), anyClosed = [].some.call(cards, function(c) { return !c.classList.contains('open'); }); cards.forEach(function(c) { mcOpen(c, anyClosed); }); b.textContent = anyClosed ? 'Close all' : 'Open all'; };
    sec.insertBefore(b, sec.firstChild);
  });
}
['ssdi', 'medicare', 'veterans'].forEach(function(pid) { svRender(pid); mcSetup(pid); });
window.addEventListener('beforeprint', function() { document.querySelectorAll('.med-card.mc').forEach(function(c) { c.classList.add('open'); }); });


// ── WHAT BRINGS YOU HERE: a personal starting path ───────────────────────
var YOU = {
  diagnosed: ['&#127793;', 'Just diagnosed', 'You do not have to do it all at once. Start with these four.', [
    ['#start', 'Start Here checklist', 'A calm, step-by-step plan for the first weeks'], ['#clinics', 'Find an HD clinic', 'VCU, UVA and Carilion specialty centers'],
    ['card', 'Make an emergency card', 'So ER staff know about HD'], ['#ssdi', 'Disability benefits', 'The short version of SSDI and SSI']]],
  living: ['&#128156;', 'Living with HD', 'Care, research and everyday tools that make life easier.', [
    ['#clinics', 'Your HD care team', 'Specialty clinics and supporting providers'], ['#trials', 'Clinical trials', 'What is open, where, and results so far'],
    ['#picks', 'Picks that help', 'Make and share a list of products that help day to day'], ['easy', 'Bigger text and Listen', 'Make this site easier to use']]],
  caring: ['&#129309;', 'Caring for someone', 'Help for the person you love, and for you.', [
    ['#caregivers', 'Care at home', 'Help at home, and getting paid to care for family'], ['#ssdi', 'Benefits that pay', 'SSDI, SSI and the 29-month Medicare wait'],
    ['#ltc', 'Long-term care', 'In-home help to nursing care'], ['#planning', 'Legal and money planning', 'Power of attorney, directives, ABLE']]],
  atrisk: ['&#129516;', 'At risk or curious', 'Take your time. Information first, decisions later.', [
    ['dir:Genetic Counseling & Family Planning', 'Thinking about testing', 'Genetic counselors and what to expect'], ['#planning', 'Insurance before testing', 'Protect life and long-term care coverage first'],
    ['#trials', 'Research you can join', 'Some studies welcome people at risk'], ['#faces', 'You are not alone', 'Meet Virginia\'s HD community']]],
  veteran: ['&#127482;&#127480;', 'A veteran', 'VA benefits for HD are real but take persistence. Here is the order.', [
    ['#veterans', 'The veterans roadmap', 'Seven steps, from enrollment to caregiver stipend'], ['#ssdi', 'Apply for SSDI too', 'VA and Social Security can pay together'],
    ['#planning', 'Legal planning', 'Directives and power of attorney'], ['dir:__vet', 'Veteran resources', 'Every veteran service in the directory']]],
  teen: ['&#11088;', 'A kid, teen or young adult', 'Real talk, real people your age, and help when you need it.', [
    ['#youth', 'HD Youth Zone', 'Games, myths and facts, and support'], ['#faces', '#FacesofHD', 'People like you, in Virginia'],
    ['#events', 'Events', 'Youth programs and community days'], ['tel:988', 'Hard day? Call or text 988', 'Free, any time, day or night']]],
  pro: ['&#129658;', 'A professional', 'Referral-ready resources for your patients and clients.', [
    ['#clinics', 'HD specialty centers', 'Referrals and contacts'], ['#resources', 'Resource directory', '330+ Virginia services, searchable'],
    ['#trials', 'Clinical trials', 'Recruiting studies and sites'], ['card', 'Emergency card', 'Print one for patients']]]
};
var YOU_KEY = 'hdva_you_v1';
function youRender() {
  var chips = document.getElementById('you-chips'), box = document.getElementById('you-path'); if (!chips) return;
  var cur = ''; try { cur = localStorage.getItem(YOU_KEY) || ''; } catch (e) {}
  chips.innerHTML = Object.keys(YOU).map(function(k) { return '<button type="button" aria-pressed="' + (cur === k) + '" onclick="youPick(\'' + k + '\')"><span class="em" aria-hidden="true">' + YOU[k][0] + '</span>' + YOU[k][1] + '</button>'; }).join('');
  if (!cur || !YOU[cur]) { box.innerHTML = ''; return; }
  var y = YOU[cur];
  box.innerHTML = '<div class="you-card"><h3>Your path: ' + y[1].toLowerCase().replace(/^a /, '') + '</h3><p>' + y[2] + '</p><ol class="you-steps">' +
    y[3].map(function(st) {
      var go = st[0], inner = '<b>' + st[1] + '</b><span>' + st[2] + '</span>';
      if (go.indexOf('#') === 0) return '<li><a href="' + go + '">' + inner + '</a></li>';
      if (go.indexOf('tel:') === 0) return '<li><a href="' + go + '">' + inner + '</a></li>';
      if (go === 'card') return '<li><a href="#start" onclick="goCard(event)">' + inner + '</a></li>';
      if (go === 'easy') return '<li><button type="button" onclick="toggleEasy(true);youEasyMsg(this)">' + inner + '</button></li>';
      var cat = go.slice(4).replace(/'/g, "\\'");
      return '<li><a href="#resources" onclick="homeFilter(event,\'\',\'' + cat + '\')">' + inner + '</a></li>';
    }).join('') + '</ol><p class="you-foot">Saved on this device. <button type="button" onclick="youPick(\'\')">Clear my choice</button></p></div>';
}
function youEasyMsg(b) { var sp = b.querySelector('span'); if (sp) sp.textContent = 'Turned on. Tap Listen at the top to hear any page.'; }
function youPick(k) {
  try { if (k) localStorage.setItem(YOU_KEY, k); else localStorage.removeItem(YOU_KEY); } catch (e) {}
  youRender();
  if (k) { var c = document.querySelector('#you-path .you-card'); if (c) { c.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); sparkle(c); } try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path: '/you/' + k, title: 'Chose: ' + k, event: true }); } catch (e) {} }
}
youRender();



// ── INSTALLABLE APP + OFFLINE ─────────────────────────────────────────────
var _installEvt = null;
window.addEventListener('beforeinstallprompt', function(e) { e.preventDefault(); _installEvt = e; });
function isStandalone() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
function installApp() {
  if (isStandalone()) { alertLite('You are already using the app.'); return; }
  if (_installEvt) { _installEvt.prompt(); _installEvt.userChoice.then(function() { _installEvt = null; }); return; }
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  openReader('Get the app', '#5B2D8E', '<h2 id="rd-title">Put the HD Guide on your phone</h2><div class="rd-body">' +
    '<p>It works like an app: its own icon, full screen, and the pages you have opened still work without a signal, like in a hospital or waiting room.</p>' +
    (ios ? '<ol><li>In <b>Safari</b>, tap the <b>Share</b> button (the square with an arrow).</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol>'
         : '<ol><li>Open your browser menu (the three dots).</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Tap <b>Install</b>.</li></ol>') +
    '<p>It is free and needs no account.</p></div>');
}
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', function() { navigator.serviceWorker.register('sw.js').catch(function() {}); });
}
if (isStandalone()) { var ib = document.getElementById('install-btn'); if (ib) ib.hidden = true; }


// ── EXPERT REVIEW BADGES ──────────────────────────────────────────────────
// When an expert reviews a page, add them here, for example:
// ssdi: { by: 'Jane Smith, Esq.', role: 'disability attorney', date: 'January 2027' }
var REVIEWS = { ssdi: null, medicare: null, veterans: null, planning: null, ltc: null, start: null, guides: null, caregivers: null, clinics: null, trials: null };
var REVIEW_UPDATED = 'December 2026';
var REVIEW_NEED = { ssdi: 'disability attorney or benefits expert', medicare: 'Medicare or Medicaid counselor', veterans: 'VA-accredited representative', planning: 'elder law attorney', ltc: 'HD social worker', start: 'HD clinician', guides: 'HD clinician or social worker', caregivers: 'HD social worker', clinics: 'HD clinician', trials: 'HD researcher' };
Object.keys(REVIEWS).forEach(function(pid) {
  var pane = document.getElementById('pane-' + pid); if (!pane || pane.querySelector('.rv')) return;
  var r = REVIEWS[pid], ck = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';
  var d = document.createElement('div'); d.className = 'rv';
  d.innerHTML = r ? '<span class="rv-b">' + ck + 'Reviewed by ' + escHtml(r.by) + ', ' + escHtml(r.role) + '</span><span>' + escHtml(r.date) + '</span>'
    : '<span class="rv-b pending">Updated ' + REVIEW_UPDATED + '</span><span>Expert review in progress. Are you a ' + REVIEW_NEED[pid] + '? <a href="mailto:huntingtonsdiseaseva@gmail.com?subject=' + encodeURIComponent('I can review the ' + pid + ' page on hdvaguide.org') + '">Help review this page</a></span>';
  var hd = pane.querySelector('.dir-header, .pk-hero');
  if (hd) hd.parentNode.insertBefore(d, hd.nextSibling); else pane.insertBefore(d, pane.firstChild);
});


// ── PEER MENTORS + TEXT REMINDERS (HDVA Google Forms) ────────────────────
var MENTOR_FORM = { url: 'https://docs.google.com/forms/d/e/1FAIpQLScdjf9lkRSC63UzLOcYieYA4eT7KusHZufK73sH0u5gnGsUvA/formResponse',
  req: 'entry.664803832', name: 'entry.671710832', email: 'entry.1217165212', phone: 'entry.256595087', role: 'entry.1189786823', region: 'entry.1975417092', about: 'entry.1937973203' };
var TEXT_FORM = { url: 'https://docs.google.com/forms/d/e/1FAIpQLSeRYWrAl636fiDXdI6M2Q2xfQjAyIHdBMIanGPRfEZPgfH1CQ/formResponse',
  name: 'entry.188951721', phone: 'entry.409377381', zip: 'entry.1848063730', topics: 'entry.129920087', consent: 'entry.89735594' };
var FX_REGIONS = ['Central Virginia', 'Northern Virginia', 'Hampton Roads', 'Southwest Virginia', 'Shenandoah Valley', 'Charlottesville area', 'Southside', 'Outside Virginia'];
function fxPost(url, fields) { var b = new URLSearchParams(); Object.keys(fields).forEach(function(k) { b.append(k, fields[k] || ''); }); return fetch(url, { method: 'POST', mode: 'no-cors', body: b }); }
function fxPhone(v) { var d = String(v || '').replace(/\D/g, ''); if (d.length === 11 && d[0] === '1') d = d.slice(1); return d.length === 10 ? '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6) : ''; }
function openMentor(mode) {
  var ck = function(name, val, on) { return '<label><input type="checkbox" name="' + name + '" value="' + val + '"' + (on ? ' checked' : '') + '>' + val + '</label>'; };
  var roles = ['Living with HD', 'A caregiver or spouse', 'At risk', 'A parent of a child with HD', 'A young adult in an HD family', 'A veteran or military family', 'Grieving a loved one with HD', 'A professional who works with HD families'];
  openReader('Peer mentor pilot', '#5B2D8E', '<h2 id="rd-title">Join the peer mentor pilot</h2><div class="rd-body">' +
    '<p><b>This is a pilot.</b> HDVA is gathering people who would like a mentor and people who would like to be one. Once enough people sign up, we will launch and reach out to make matches. Mentors are HD family members who listen and share what they have learned, by phone, text or coffee. They are volunteers, not doctors or lawyers.</p>' +
    '<form class="fx" id="mx" onsubmit="mentorSubmit(event)">' +
    '<fieldset class="fx-set"><legend>I am interested in (check all that apply)</legend><div class="seg">' + ck('mx-req', 'Having a mentor', mode !== 'be') + ck('mx-req', 'Being a mentor', mode === 'be') + '</div></fieldset>' +
    '<label>First name<input id="mx-name" autocomplete="given-name" required></label>' +
    '<label>Email<input id="mx-email" type="email" autocomplete="email"></label>' +
    '<label>Phone (optional)<input id="mx-phone" type="tel" autocomplete="tel" inputmode="tel"></label>' +
    '<fieldset class="fx-set"><legend>I am (check all that apply)</legend><div class="seg">' + roles.map(function(r) { return ck('mx-role', r, false); }).join('') + '</div></fieldset>' +
    '<fieldset class="fx-set"><legend>Where in Virginia (check all that apply)</legend><div class="seg">' + FX_REGIONS.map(function(r) { return ck('mx-region', r, false); }).join('') + '</div></fieldset>' +
    '<label>Anything that would help us match you (optional)<textarea id="mx-about" rows="3" maxlength="600" placeholder="For example: newly diagnosed spouse, two teens at home"></textarea></label>' +
    '<button class="btn-plum" type="submit">Add me to the pilot list</button><p class="fx-msg" id="mx-msg" role="status"></p>' +
    '<p class="su-privacy">Only HDVA sees this. We use it only for the mentor program. <a href="#" onclick="openPrivacy();return false">Privacy</a></p></form></div>');
}
function mentorSubmit(e) {
  e.preventDefault();
  var g = function(id) { return (document.getElementById(id).value || '').trim(); }, msg = document.getElementById('mx-msg');
  var all = function(name) { return [].map.call(document.querySelectorAll('#mx input[name="' + name + '"]:checked'), function(x) { return x.value; }); };
  var email = g('mx-email'), phone = fxPhone(g('mx-phone')), req = all('mx-req');
  msg.style.color = '#B91C1C';
  if (!req.length) { msg.textContent = 'Please check whether you would like a mentor, to be a mentor, or both.'; return; }
  if (!email && !phone) { msg.textContent = 'Please add an email or a phone number so we can reach you.'; return; }
  var f = {}; f[MENTOR_FORM.req] = req.join(', '); f[MENTOR_FORM.name] = g('mx-name'); f[MENTOR_FORM.email] = email; f[MENTOR_FORM.phone] = phone || g('mx-phone');
  f[MENTOR_FORM.role] = all('mx-role').join(', '); f[MENTOR_FORM.region] = all('mx-region').join(', '); f[MENTOR_FORM.about] = g('mx-about');
  fxPost(MENTOR_FORM.url, f).then(function() {
    document.getElementById('mx').outerHTML = '<div class="fx-done"><b>Thank you, ' + escHtml(g('mx-name') || 'friend') + '. You are on the list.</b><br>We will reach out when the peer mentor pilot launches. If you need to talk to someone today, call or text 988, any time, or call the HDSA Helpline at 1-800-345-4372.</div>';
    try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path: '/mentor/' + req.map(function(r) { return r === 'Being a mentor' ? 'be' : 'find'; }).join('-'), event: true }); } catch (x) {}
  }).catch(function() { msg.textContent = 'Could not send. Check your connection and try again.'; });
}
function openTexts() {
  openReader('Text reminders', '#5B2D8E', '<h2 id="rd-title">Get text reminders</h2><div class="rd-body"><p>A few texts a month at most, from HDVA. Reply STOP any time to stop.</p>' +
    '<form class="fx" id="tx" onsubmit="textSubmit(event)">' +
    '<label>First name<input id="tx-name" autocomplete="given-name" required></label>' +
    '<label>Mobile phone<input id="tx-phone" type="tel" autocomplete="tel" inputmode="tel" required placeholder="(804) 555-0123"></label>' +
    '<label>ZIP code<input id="tx-zip" inputmode="numeric" autocomplete="postal-code" maxlength="10"></label>' +
    '<div class="seg" role="group" aria-label="Text me about"><label><input type="checkbox" value="Events" checked>Events near me</label><label><input type="checkbox" value="Advocacy" checked>Advocacy days</label><label><input type="checkbox" value="Research">Research news</label></div>' +
    '<label class="chk"><input type="checkbox" id="tx-ok" required><span>Yes, HDVA may text me at this number. Message and data rates may apply. Reply STOP to stop.</span></label>' +
    '<button class="btn-plum" type="submit">Sign me up</button><p class="fx-msg" id="tx-msg" role="status"></p></form></div>');
}
function textSubmit(e) {
  e.preventDefault();
  var msg = document.getElementById('tx-msg'), ph = fxPhone(document.getElementById('tx-phone').value);
  if (!ph) { msg.style.color = '#B91C1C'; msg.textContent = 'Please enter a 10-digit mobile number.'; return; }
  var topics = [].map.call(document.querySelectorAll('#tx .seg input:checked'), function(x) { return x.value; }).join(', ');
  var f = {}; f[TEXT_FORM.name] = document.getElementById('tx-name').value.trim(); f[TEXT_FORM.phone] = ph; f[TEXT_FORM.zip] = document.getElementById('tx-zip').value.trim();
  f[TEXT_FORM.topics] = topics; f[TEXT_FORM.consent] = 'Agreed ' + new Date().toISOString().slice(0, 10);
  fxPost(TEXT_FORM.url, f).then(function() {
    document.getElementById('tx').outerHTML = '<div class="fx-done"><b>You are signed up.</b><br>HDVA will text ' + escHtml(ph) + ' about ' + escHtml(topics || 'events') + '. Reply STOP any time.</div>';
  }).catch(function() { msg.style.color = '#B91C1C'; msg.textContent = 'Could not send. Check your connection and try again.'; });
}


// ── HD CENTERS OF EXCELLENCE: profiles with the care team ────────────────
// Verified against each center's HDSA Center of Excellence page and the center's own site, December 2026.
var VCU_HD_FUND = 'https://give.vcu.edu/campaigns/61954/donations/new?designation_id=23fdc5e5-aca2-4d61-907c-f53fc368bac0';
var COE = [
  { id: 'vcu', short: 'VCU', where: 'Richmond area', name: 'VCU Health Huntington Disease Program', hdsa: true, give: { url: VCU_HD_FUND, label: 'Huntington\'s Disease Current Fund (MCV Foundation)' },
    address: '11958 W. Broad St., Henrico, VA 23233', place: 'Parkinson\'s and Movement Disorders Center, Short Pump Pavilion', book: '(804) 627-1398', web: 'https://www.vcuhealth.org/services/parkinsons-and-movement-disorders-center/conditions-we-treat/huntington\'s-disease/',
    team: [
      { g: 'lead', n: 'Stephanie Bissonnette, DO, MPH', r: 'Program co-director, movement disorders neurologist', via: 'New patients: call Ginger or Cassandra' },
      { g: 'gc', n: 'Ginger Norris, MGC, CGC', r: 'Program co-director and genetic counselor. First call for new patients; testing and pre-symptomatic counseling', ph: '(804) 627-1398' },
      { g: 'lead', n: 'Mairead Busic, NP', r: 'Nurse practitioner, movement disorders', via: 'New patients: call Ginger or Cassandra' },
      { g: 'psych', n: 'Robert B. Parkinson, PhD, LCP', r: 'Neuropsychologist', via: 'New patients: call Ginger or Cassandra' },
      { g: 'psych', n: 'Sarah K. Lageman, PhD, ABPP-CN', r: 'Neuropsychologist', via: 'New patients: call Ginger or Cassandra' },
      { g: 'psych', n: 'James "Trey" Bateman, MD, MPH', r: 'Behavioral neurologist', via: 'New patients: call Ginger or Cassandra' },
      { g: 'psych', n: 'Lauren Mahoney, MD', r: 'Psychiatrist', via: 'New patients: call Ginger or Cassandra' },
      { g: 'sw', n: 'Cassandra Hammond', r: 'Nurse navigator. Best first contact for new patients and for referrals, including rehabilitation (PM&R)', ph: '(804) 229-2669' },
      { g: 'research', n: 'Ginger Norris, MGC, CGC', r: 'Research coordinator. Contact for Enroll-HD and FALCON-HD', ph: '(804) 627-1398' }],
    services: [
      { g: 'rehab', n: 'VCU Physical Medicine and Rehabilitation (PM&R)', r: 'Physical, occupational and speech therapy. Ask Cassandra Hammond, the nurse navigator, for the referrals you need.', ph: '(804) 229-2669' },
      { g: 'nutr', n: 'HD clinic dietitian', r: 'Part of the HD clinic team. Ask Ginger or Cassandra to set up a visit.' },
      { g: 'pharm', n: 'VCU Health Specialty Pharmacy', r: '1030 Wilmer Ave., Suite 300, Richmond. Weekdays 8 to 4:30; after hours press 1 for the on-call pharmacist.', ph: '1-877-814-3475' },
      { g: 'pall', n: 'VCU Health Palliative Care', r: 'Comfort and symptom care at any stage. Ask the HD team for a referral.', ph: '(804) 828-4624' }],
    offers: ['Care for adult and juvenile onset HD', 'Genetic counseling and testing, including pre-symptomatic', 'Neurology, neuropsychology and psychiatry assessments', 'Psychological therapy', 'Dietitian', 'Physical, occupational and speech therapy through referral', 'Clinical research and trials'],
    good: ['VCU now has a dedicated Huntington\'s Disease Current Fund through the MCV Foundation. <a href="' + VCU_HD_FUND + '" target="_blank" rel="noopener" data-direct>Give to it here</a>; the fund is already selected for you.', 'No doctor\'s referral is needed. You can call and book for yourself or a family member.', 'New patients: call Ginger Norris at (804) 627-1398 or Cassandra Hammond, nurse navigator, at (804) 229-2669.', 'HD clinic meets the first and third Wednesday of each month. The whole team is there on the first Wednesday. Dr. Bissonnette and genetic counseling are there on the third.', 'Ask about financial assistance through Virginia Coordinated Care: (804) 628-0600.', 'Nurse questions: call Cassandra Hammond, nurse navigator, at (804) 229-2669.', 'The team also sees patients at 1001 E. Leigh St., Richmond. General email: <a href="mailto:pdcenter@vcuhealth.org">pdcenter@vcuhealth.org</a>.'] },
  { id: 'uva', short: 'UVA', where: 'Charlottesville', name: 'UVA Health HD Program, Parkinson\'s and Movement Disorders', hdsa: true,
    address: '1221 Lee St., Adult Neurology Clinic, 4th Floor, Charlottesville, VA 22903', place: 'UVA Primary Care Center building', book: '(434) 297-5711', web: 'https://www.uvahealth.com/conditions/parkinsons-movement-disorders',
    team: [
      { g: 'lead', n: 'W. Alex Dalrymple, MD', r: 'Director, neurologist' },
      { g: 'lead', n: 'M. Agustina Rossetti, PhD', r: 'Co-director' },
      { g: 'sw', n: 'Dana Morrissey, MSW, MPH', r: 'Clinic coordinator', ph: '(434) 297-5711', em: 'DLM3W@uvahealth.org' },
      { g: 'sw', n: 'Laura Zbehlik, MSW', r: 'Social worker', ph: '(434) 924-2706', em: 'UNM4BZ@uvahealth.org' },
      { g: 'gc', n: 'Chelsea Chambers, GC', r: 'Neurogenetics genetic counselor (UVA Neurogenetics, HD testing and counseling)', ph: '(434) 443-4511' }],
    services: [
      { g: 'pharm', n: 'UVA Health Specialty Pharmacy', r: '1725 Discovery Dr., Suite 200, Charlottesville. Mails medicines to your home; no walk-ins.', ph: '(434) 443-2814' },
      { g: 'rehab', n: 'UVA Physical Medicine and Rehabilitation', r: 'Physical, occupational and speech therapy. Ask the HD team for a referral.', ph: '(434) 234-5600' }],
    offers: ['HD specialty neurology and team care', 'Genetic counseling and testing', 'Enroll-HD research site, including caregiver studies', 'Access to UVA Health specialists'],
    good: ['Start by calling the clinic coordinator. She can explain referrals and insurance.', 'Alternate clinic line: (434) 999-8303.', 'For genetic counseling, psychiatry, nutrition or palliative care, ask the coordinator for a referral within UVA Health.', 'UVA does not have an online HD giving fund. To support UVA\'s HD research (the Pelican Fund), contact Kelly Reinhardt, Director of Development for Neurosciences: <a href="mailto:ksr2h@uvahealth.org">ksr2h@uvahealth.org</a>, (434) 962-6671.'] },
  { id: 'carilion', short: 'Carilion', where: 'Roanoke', name: 'Carilion Clinic Huntington\'s Disease Program', hdsa: false,
    address: '3 Riverside Circle, Roanoke, VA 24016', place: 'Neurology Department', book: '(540) 521-8306', web: 'https://www.carilionclinic.org/huntingtons-disease',
    team: [
      { g: 'lead', n: 'Bonnie Hennig-Trestman, LCSW, DSW', r: 'Program director; HD family, youth and testing support', ph: '(540) 521-8306' },
      { g: 'psych', n: 'Robert Trestman, PhD, MD', r: 'Chair, Psychiatry and Behavioral Medicine' }],
    services: [
      { g: 'pharm', n: 'Carilion Clinic Specialty Pharmacy', r: '4336 Electric Rd., Roanoke. A pharmacist is on call 24/7 at this number.', ph: '(540) 772-8700' },
      { g: 'pall', n: 'Carilion Clinic Palliative Medicine', r: '4434 Electric Rd., Roanoke. Weekdays 8 to 5.', ph: '(540) 527-4800' }],
    offers: ['Help deciding about testing, and HD gene testing', 'Neurology and psychiatry working together', 'Family support, including for children and teens', 'Help with Social Security disability', 'Referrals to therapy and other specialists', 'Visits in person or by video through MyChart'],
    good: ['Anyone touched by HD can call: at risk, tested, symptomatic, or family.', 'Doctors can refer through Epic.', 'Carilion offers speech and swallowing therapy in Roanoke, Salem, Christiansburg and nearby; ask the HD program for a referral.'] },
  { id: 'georgetown', short: 'Georgetown', where: 'Washington, DC', name: 'MedStar Georgetown HD Care, Education and Research Center (HD-CERC)', hdsa: true, give: { url: 'https://neurology.georgetown.edu/?p=2821', label: 'Gifts to the HD-CERC (Georgetown University)' },
    address: '3800 Reservoir Road NW, 7 PHC, Washington, DC 20007', place: 'MedStar Georgetown University Hospital', book: '(202) 687-1366', web: 'https://neurology.georgetown.edu/hdcerc/',
    team: [
      { g: 'psych', n: 'Karen E. Anderson, MD', r: 'Director; professor of psychiatry and neurology' },
      { g: 'lead', n: 'Fahd Amjad, MD, MS', r: 'Co-clinical director, neurologist' },
      { g: 'lead', n: 'Steven E. Lo, MD', r: 'Neurologist, movement disorders' },
      { g: 'lead', n: 'Fernando Pagan, MD', r: 'Co-director, Movement Disorders Program' },
      { g: 'gc', n: 'Jan Blancato, PhD', r: 'Genetic counselor' },
      { g: 'rehab', n: 'Lisa Ebb, PT, MS, NCS', r: 'Physical therapist' },
      { g: 'sw', n: 'Emily Weaver, DSW, LICSW', r: 'Social worker', ph: '(202) 687-1366', em: 'ew785@georgetown.edu' },
      { g: 'sw', n: 'Mara McCartin', r: 'Clinic coordinator', ph: '(202) 687-2451', em: 'mcm380@georgetown.edu' },
      { g: 'research', n: 'Robin Kuprewicz, MA', r: 'Clinical trials director', em: 'rk1028@georgetown.edu' },
      { g: 'research', n: 'Keeley Messick, BA', r: 'Outreach director', em: 'km2109@georgetown.edu' }],
    services: [],
    offers: ['HD neurology and psychiatry', 'Genetic counseling', 'Physical therapy', 'Social work and care planning', 'Annual HD Education Day for families', 'Clinical trials'],
    good: ['About 2 hours from Richmond and close to Northern Virginia.', 'Watch their Education Day talks in our <a href="#watch">Video stories</a>.'] },
  { id: 'hopkins', short: 'Johns Hopkins', where: 'Baltimore, MD', name: 'Johns Hopkins HD Center', hdsa: true, give: { url: 'https://secure.jhu.edu/form/Huntingtonsdisease', label: 'Huntington\'s Disease Clinical and Research Fund (Johns Hopkins)' },
    address: '600 N. Wolfe St., Meyer Building, Suite 2-181, Baltimore, MD 21287', place: 'Johns Hopkins Hospital', book: '(410) 955-2398', web: 'https://www.hopkinsmedicine.org/psychiatry/specialty-areas/huntingtons-disease',
    team: [
      { g: 'lead', n: 'Jee Bang, MD, MPH', r: 'Clinical director, neurologist' },
      { g: 'psych', n: 'Christopher A. Ross, MD, PhD', r: 'Co-director, psychiatrist' },
      { g: 'psych', n: 'Russell L. Margolis, MD', r: 'Psychiatrist' },
      { g: 'gc', n: 'Weiyi Mu', r: 'Certified genetic counselor, neurogenetics' },
      { g: 'sw', n: 'Arletta Dailey', r: 'Clinic coordinator', em: 'adailey4@jhmi.edu' },
      { g: 'sw', n: 'Anjana Chacko, LCSW-C', r: 'Social worker', ph: '(410) 955-2497', em: 'achacko1@jhmi.edu' },
      { g: 'research', n: 'Susan Robinson, MS', r: 'Clinical research manager', em: 'hdresearch@jhmi.edu' }],
    services: [],
    offers: ['HD neurology and psychiatry', 'Genetic counseling and pre-symptomatic testing', 'Clinical trials and research', 'Social work and long-term care planning', 'Telehealth for follow-up visits'],
    good: ['The first HDSA Center of Excellence in the country.', 'About an hour from Northern Virginia.', 'Accepts Medicare and Medicaid; a sliding scale is available.', 'New patient evaluation clinic is on Tuesday afternoons.'] },
  { id: 'duke', short: 'Duke', where: 'Durham, NC', name: 'Duke Health HD Center', hdsa: true,
    address: '932 Morreene Road, Durham, NC 27705', place: 'Duke Neurology', book: '(919) 681-0707', web: 'https://neurology.duke.edu/',
    team: [
      { g: 'lead', n: 'Burton Scott, PhD, MD', r: 'Director, neurologist' },
      { g: 'lead', n: 'Kathryn Moore, MD', r: 'Neurologist, movement disorders specialist' },
      { g: 'sw', n: 'Anne Kosem, MSW, LCSW', r: 'Center coordinator and social worker', ph: '(919) 681-2656', em: 'anne.kosem@duke.edu' },
      { g: 'sw', n: 'Aaron Foster-Coakley, MSW, LCSWA', r: 'Social worker', ph: '(919) 684-8173', em: 'aaron.foster@duke.edu' },
      { g: 'sw', n: 'Maddie Baker, MSW, LCSWA', r: 'Social worker', ph: '(919) 668-0118', em: 'meb87@duke.edu' }],
    services: [
      { g: 'rehab', n: 'Duke HD clinic therapists', r: 'Physical, occupational and speech therapists who see HD patients in clinic' },
      { g: 'pharm', n: 'Duke HD clinic pharmacist', r: 'A clinical pharmacist who helps patients get the medicines they need' }],
    offers: ['Full HD team, including physical, occupational and speech therapists', 'A clinical pharmacist to help you get the medicines you need', 'Genetic counseling and testing', 'Clinical trials', 'Large social work team'],
    good: ['A close option for Southside Virginia and Hampton Roads families.'] },
  { id: 'vanderbilt', short: 'Vanderbilt', where: 'Nashville, TN', name: 'Vanderbilt Huntington\'s Disease Program', hdsa: true,
    address: '2220 Pierce Ave., Suite B1053, Nashville, TN 37232', place: 'Neurology Clinic, Preston Research Building', book: '(615) 936-6302', web: 'https://www.vanderbilthealth.com/program/huntingtons-disease',
    team: [
      { g: 'lead', n: 'Daniel O. Claassen, MD', r: 'Neurologist, movement disorders' },
      { g: 'lead', n: 'Amy E. Brown, MS, MD', r: 'Neurologist, movement disorders' },
      { g: 'lead', n: 'James E. Eaton III, MD', r: 'Neurologist' },
      { g: 'lead', n: 'Katherine E. McDonell, MD', r: 'Neurologist' },
      { g: 'lead', n: 'Katharine N. Sourbeer, MD', r: 'Neurologist' },
      { g: 'lead', n: 'Cherry Yu, MD', r: 'Neurologist' },
      { g: 'lead', n: 'Amy E. Cooper, AGACNP-BC, FNP', r: 'Nurse practitioner' },
      { g: 'psych', n: 'Jeffrey G. Stovall, MD', r: 'Psychiatrist' },
      { g: 'psych', n: 'Ciaran M. Considine, PhD', r: 'Neuropsychologist' },
      { g: 'sw', n: 'Spencer Diehl', r: 'Social worker', ph: '(615) 936-1924', em: 'spencer.diehl@vumc.org' },
      { g: 'sw', n: 'Elisa (Ely) Cancino', r: 'Social worker', ph: '(615) 936-6302', em: 'elisa.cancino@vumc.org' }],
    services: [],
    offers: ['HD specialty neurology', 'Psychiatry and neuropsychology', 'Genetic counseling and testing', 'Clinical trials', 'Telehealth'],
    good: ['Free valet parking at the Vanderbilt-Ingram Cancer Center entrance; take the Preston Research Building elevators to floor B.', 'An option for far Southwest Virginia.', 'Partners with Erlanger Health System in Chattanooga for regional access.'] }
];
var COE_CG = {"vcu": ["If you need caregiver support, call Cassandra Hammond, nurse navigator, at (804) 229-2669 for a referral."], "uva": ["Caregivers can join UVA caregiver research studies through Enroll-HD. Ask the coordinator, Dana Morrissey.", "Social worker Laura Zbehlik: (434) 924-2706."], "carilion": ["Family support is built in: Dr. Hennig-Trestman teaches family-based ways to manage HD symptoms and helps families cope, including kids and teens.", "Call (540) 521-8306, in person or by video."], "georgetown": ["The HD-CERC hosts family events and a yearly Education Day for caregivers.", "Social worker Emily Weaver: (202) 687-1366."], "hopkins": ["Social worker Anjana Chacko helps with care planning and long-term care: (410) 955-2497."], "duke": ["Three social workers support families; start with coordinator Anne Kosem: (919) 681-2656."], "vanderbilt": ["Social workers Spencer Diehl and Ely Cancino support families: (615) 936-1924."]};
var COE_LOC = {"vcu": "Richmond", "uva": "Charlottesville", "carilion": "Roanoke", "georgetown": "Northern Virginia", "hopkins": "Northern Virginia", "duke": "Hampton Roads", "vanderbilt": ""};
var COE_GROUPS = [['lead', 'Doctors and nurse practitioners'], ['gc', 'Genetic counseling'], ['psych', 'Psychiatry and psychology'], ['rehab', 'Physical, occupational and speech therapy'], ['nutr', 'Nutrition'], ['sw', 'Social work and care coordination'], ['research', 'Research team and trial contacts']];
var COE_ASK = { gc: 'genetic counseling', psych: 'psychiatry or neuropsychology', rehab: 'physical, occupational or speech therapy', nutr: 'a dietitian (people with HD often need extra calories)', pall: 'palliative care', pharm: 'which specialty pharmacy to use' };
function coeInit(k) { return k.replace(/^(Dr\.?\s+)/, '').split(/\s+/).filter(function(w) { return /^[A-Z]/.test(w) && !/^(MD|DO|PhD|MSW|MPH|MSN|CRRN|LCSW|LICSW|LCSWA|FAAN|MS|DSW|LCSW-C)[,]?$/.test(w); }).slice(0, 2).map(function(w) { return w[0]; }).join(''); }

function coePerson(t, c, tel) {
  return '<div class="coe-person"><div class="coe-ava" aria-hidden="true">' + escHtml(coeInit(t.n)) + '</div><div><b>' + escHtml(t.n) + '</b><span class="r">' + escHtml(t.r) + '</span><div class="c">' +
    (t.ph ? '<a href="' + tel(t.ph) + '">Call ' + escHtml(t.ph) + '</a>' : '') + (t.em ? '<a href="mailto:' + escHtml(t.em) + '">Email</a>' : '') + (!t.ph && !t.em ? '<span class="via">' + escHtml(t.via || 'Book through the clinic line') + '</span>' : '') + '</div></div></div>';
}
function coeTeamHtml(c) {
  var tel = function(p) { return 'tel:' + String(p).replace(/\D/g, ''); }, html = '', missing = [];
  COE_GROUPS.forEach(function(g) {
    var ppl = c.team.filter(function(t) { return t.g === g[0]; }).concat((c.services || []).filter(function(t) { return t.g === g[0]; }));
    if (!ppl.length) { if (COE_ASK[g[0]]) missing.push(COE_ASK[g[0]]); return; }
    html += '<h4>' + g[1] + '</h4><div class="coe-team">' + ppl.map(function(t) { return coePerson(t, c, tel); }).join('') + '</div>';
  });
  var sv = (c.services || []).filter(function(t) { return t.g === 'pharm' || t.g === 'pall'; });
  ['pharm', 'pall'].forEach(function(k) { if (!sv.some(function(t) { return t.g === k; })) missing.push(COE_ASK[k]); });
  if (sv.length) html += '<h4>Pharmacy and palliative care</h4><div class="coe-team">' + sv.map(function(t) { return coePerson(t, c, tel); }).join('') + '</div>';
  if (missing.length) html += '<p class="coe-ask"><b>Not listed here?</b> Ask the clinic coordinator at <a href="' + tel(c.book) + '">' + escHtml(c.book) + '</a> about ' + missing.join('; ') + '.</p>';
  return html;
}
// ── CLINICAL TRIALS AT EACH CENTER (live from ClinicalTrials.gov) ─────────
var COE_TRIALS = [], coeTrialsState = 'idle';
var COE_MATCH = {
  vcu: { city: /Richmond|Henrico|Glen Allen/i, state: /Virginia/i, fac: /Virginia Commonwealth|VCU/i },
  uva: { city: /Charlottesville/i, state: /Virginia/i, fac: /Virginia|UVA/i },
  carilion: { city: /Roanoke/i, state: /Virginia/i, fac: /Carilion/i },
  georgetown: { city: /Washington/i, state: /District of Columbia|DC/i, fac: /Georgetown|MedStar/i },
  hopkins: { city: /Baltimore/i, state: /Maryland/i, fac: /Johns Hopkins/i },
  duke: { city: /Durham/i, state: /North Carolina/i, fac: /Duke/i },
  vanderbilt: { city: /Nashville/i, state: /Tennessee/i, fac: /Vanderbilt/i }
};
var CT_STATUS = { RECRUITING: 'Recruiting', NOT_YET_RECRUITING: 'Opening soon', ENROLLING_BY_INVITATION: 'By invitation', ACTIVE_NOT_RECRUITING: 'Active, not enrolling', COMPLETED: 'Completed' };
function coeTrialsFor(id) {
  var m = COE_MATCH[id]; if (!m) return [];
  var out = [], seen = {};
  COE_TRIALS.forEach(function(st) {
    var ps = st.protocolSection || {}, nct = (ps.identificationModule || {}).nctId;
    var locs = (ps.contactsLocationsModule || {}).locations || [];
    var hit = locs.filter(function(l) { return m.city.test(l.city || '') && m.state.test(l.state || '') && m.fac.test(l.facility || ''); })[0];
    if (hit && nct && !seen[nct]) { seen[nct] = 1; out.push({ s: st, loc: hit }); }
  });
  var rank = { RECRUITING: 0, NOT_YET_RECRUITING: 1, ENROLLING_BY_INVITATION: 2, ACTIVE_NOT_RECRUITING: 3 };
  var stOf = function(o) { return o.loc.status || ((o.s.protocolSection || {}).statusModule || {}).overallStatus; };
  return out.sort(function(a, b) { return (rank[stOf(a)] === undefined ? 9 : rank[stOf(a)]) - (rank[stOf(b)] === undefined ? 9 : rank[stOf(b)]); });
}
function coeCurrent() { try { return localStorage.getItem('hdva_coe') || 'vcu'; } catch (e) { return 'vcu'; } }
function loadCenterTrials() {
  if (coeTrialsState !== 'idle') return; coeTrialsState = 'loading';
  var KEY = 'hdva_coe_trials_v1', cache = null;
  try { cache = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  var done = function(list) { COE_TRIALS = list || []; coeTrialsState = 'ready'; coeTrialsRender(coeCurrent()); try { homeCenters(); } catch (e) {} };
  if (cache && cache.studies && Date.now() - cache.saved < 6 * 3600 * 1000) { done(cache.studies); return; }
  var url = 'https://clinicaltrials.gov/api/v2/studies?query.cond=Huntington+Disease&filter.overallStatus=RECRUITING,NOT_YET_RECRUITING,ENROLLING_BY_INVITATION,ACTIVE_NOT_RECRUITING&pageSize=200';
  fetch(url, { headers: { Accept: 'application/json' } }).then(function(r) { return r.ok ? r.json() : Promise.reject(); }).then(function(d) {
    var slim = (d.studies || []).map(function(x) { return { protocolSection: x.protocolSection }; });
    try { localStorage.setItem(KEY, JSON.stringify({ saved: Date.now(), studies: slim })); } catch (e) {}
    done(slim);
  }).catch(function() {
    var fallback = (cache && cache.studies) || (typeof allLiveTrials !== 'undefined' ? allLiveTrials : []);
    if (fallback && fallback.length) done(fallback);
    else { coeTrialsState = 'error'; var c = document.getElementById('coe-trials'); if (c) c.innerHTML = '<p class="coe-tr-empty">Live trial data could not load right now. <a href="#trials">See all HD trials</a>.</p>'; }
  });
}
function coeTrialsRender(id) {
  var box = document.getElementById('coe-trials'); if (!box) return;
  if (coeTrialsState === 'error') return;
  if (coeTrialsState !== 'ready') { box.innerHTML = '<p class="coe-tr-empty">Checking ClinicalTrials.gov for studies at this center…</p>'; loadCenterTrials(); return; }
  var c = COE.filter(function(x) { return x.id === id; })[0] || COE[0], list = coeTrialsFor(c.id);
  var tel = function(p) { return 'tel:' + String(p).replace(/[^\d+]/g, ''); };
  if (!list.length) { box.innerHTML = '<p class="coe-tr-empty">No open HD studies list this center on ClinicalTrials.gov right now. Ask the research team about upcoming studies, or <a href="#trials">see trials at other sites</a>.</p>'; return; }
  box.innerHTML = '<p class="coe-tr-lead">' + list.length + ' HD ' + (list.length === 1 ? 'study lists' : 'studies list') + ' this center as a site. Updated live from ClinicalTrials.gov.</p><div class="coe-trials">' + list.map(function(o) {
    var ps = o.s.protocolSection || {}, idm = ps.identificationModule || {}, stm = ps.statusModule || {}, sp = ((ps.sponsorCollaboratorsModule || {}).leadSponsor || {}).name || '';
    var status = o.loc.status || stm.overallStatus || '';
    var ph = ((ps.designModule || {}).phases || []).filter(function(x) { return x !== 'NA'; }).map(function(x) { return x.replace('EARLY_PHASE', 'Early phase ').replace('PHASE', 'Phase '); }).join(' / ') || (((ps.designModule || {}).studyType || '') === 'OBSERVATIONAL' ? 'Observational' : 'Study');
    var cs = (o.loc.contacts || []).filter(function(x) { return x.phone || x.email; }), central = false;
    if (!cs.length) { cs = ((ps.contactsLocationsModule || {}).centralContacts || []).filter(function(x) { return x.phone || x.email; }); central = true; }
    return '<article class="coe-tr"><div class="coe-tr-top"><span class="st ' + (status === 'RECRUITING' ? 'rec' : status === 'NOT_YET_RECRUITING' ? 'soon' : '') + '">' + escHtml(CT_STATUS[status] || status.replace(/_/g, ' ').toLowerCase()) + '</span><span class="ph">' + escHtml(ph) + '</span></div>' +
      '<b>' + escHtml(idm.acronym ? idm.acronym + ': ' : '') + escHtml(idm.briefTitle || '') + '</b><span class="sp">' + escHtml(sp) + ' &middot; ' + escHtml(idm.nctId || '') + '</span>' +
      (cs.length ? '<div class="coe-tr-c"><span class="lbl">' + (central ? 'Study contact' : 'Contact at this site') + '</span>' + cs.slice(0, 2).map(function(x) { return '<span class="who">' + escHtml(x.name || 'Study team') + '</span>' + (x.phone ? '<a href="' + tel(x.phone) + '">Call ' + escHtml(x.phone) + '</a>' : '') + (x.email ? '<a href="mailto:' + escHtml(x.email) + '">Email</a>' : ''); }).join('') + '</div>' : '') +
      '<button type="button" class="btn-line" onclick="openTrial(\'' + escHtml(idm.nctId || '') + '\')">Study details</button></article>';
  }).join('') + '</div>';
}
function coeCaregiverHtml(c) {
  var items = (COE_CG[c.id] || []).map(function(x) { return '<li>' + escHtml(x) + '</li>'; });
  var loc = COE_LOC[c.id] || '';
  items.push('<li><a href="#resources" onclick="homeFilter(event,\'' + loc + '\',\'Caregiver Support\')">Caregiver support and respite' + (loc ? ' near ' + escHtml(loc) : ' in Virginia') + '</a> in our directory</li>');
  items.push('<li><button type="button" class="lnk" onclick="openMentor(\'find\')">Join the peer mentor pilot</button>: we are gathering HD caregivers who want to talk or to mentor</li>');
  items.push('<li>HDSA has free social workers and caregiver support groups, in person and online: 1-800-345-4372.</li>');
  items.push('<li>Veterans\' family caregivers may qualify for a VA caregiver stipend. See <a href="#veterans">Veterans</a>.</li>');
  return '<h4>Caregiver support</h4><div class="coe-cg"><ul>' + items.join('') + '</ul></div>';
}
function coeRender(id) {
  var tabs = document.getElementById('coe-tabs'), box = document.getElementById('coe-profile'); if (!tabs) return;
  var c = COE.filter(function(x) { return x.id === id; })[0] || COE[0];
  tabs.innerHTML = COE.map(function(x) { return '<button type="button" role="tab" aria-selected="' + (x.id === c.id) + '" aria-controls="coe-profile" onclick="coeRender(\'' + x.id + '\')"><b>' + escHtml(x.short) + '</b><span>' + escHtml(x.where) + '</span></button>'; }).join('');
  var tel = function(p) { return 'tel:' + String(p).replace(/\D/g, ''); };
  var maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.name + ', ' + c.address);
  box.innerHTML = '<div class="coe-head"><div class="coe-badges">' + (c.hdsa ? '<span class="gold">HDSA Center of Excellence</span>' : '<span class="gold">Dedicated HD program</span>') + '<span>' + escHtml(c.where) + '</span></div>' +
    '<h3 id="coe-' + c.id + '">' + escHtml(c.name) + '</h3><p>' + escHtml(c.place) + ' &middot; ' + escHtml(c.address) + '</p>' +
    '<div class="coe-acts"><a class="p" href="' + tel(c.book) + '">Call to book: ' + escHtml(c.book) + '</a><a href="' + maps + '" target="_blank" rel="noopener" data-direct>Directions</a><a href="' + escHtml(c.web) + '" target="_blank" rel="noopener">Website</a>' + (c.give ? '<a href="' + escHtml(c.give.url) + '" target="_blank" rel="noopener" data-direct title="' + escHtml(c.give.label) + '">&#9825; Give to the ' + escHtml(c.short) + ' HD fund</a>' : '') + '</div></div>' +
    '<div class="coe-body">' + coeTeamHtml(c) + '<h4>Clinical trials at this center</h4><div id="coe-trials"></div>' + coeCaregiverHtml(c) +
    '<div class="coe-grid"><div><h4>What they offer</h4><ul>' + c.offers.map(function(o) { return '<li>' + escHtml(o) + '</li>'; }).join('') + '</ul></div>' +
    '<div><h4>Good to know</h4><ul>' + c.good.map(function(g) { return '<li>' + g + '</li>'; }).join('') + '</ul></div></div>' +
    '<div class="coe-grid" style="margin-top:18px"><div><h4>Before your first visit</h4><ul><li>Ask your doctor to send a referral and recent records.</li><li>Bring a list of medicines, symptoms you have noticed, and questions.</li><li>Bring a family member; HD visits go better with two sets of ears.</li><li>Bring your <a href="#start" onclick="goCard(event)">HD emergency card</a>.</li></ul></div>' +
    '<div><h4>Help paying, and HD medicines</h4><ul><li>HD chorea medicines (tetrabenazine, deutetrabenazine and valbenazine) usually come from a specialty pharmacy and need insurance approval first. The clinic and pharmacy handle that paperwork.</li><li>Drug makers run patient support programs that can lower costs; ask the pharmacy to enroll you.</li><li>Ask the clinic about financial assistance, and see <a href="#medicare">Medicare and Medicaid</a>.</li></ul></div></div>' +
    '<p class="coe-src">From the center\'s HDSA Center of Excellence page and its own website, checked December 2026. Staff change; please call to confirm. Something out of date? <a href="#" onclick="reportProblem(' + escHtml(JSON.stringify(c.name)).replace(/'/g, '&#39;') + ');return false">Tell us</a>.</p></div>';
  try { localStorage.setItem('hdva_coe', c.id); } catch (e) {}
  coeTrialsRender(c.id);
}
(function() { var last = 'vcu'; try { last = localStorage.getItem('hdva_coe') || 'vcu'; } catch (e) {} coeRender(last); })();
function homeCenters() {
  var g = document.getElementById('home-centers'); if (!g) return;
  g.innerHTML = COE.map(function(c) {
    var va = /Richmond|Charlottesville|Roanoke/.test(c.where);
    var n = c.team.length + (c.services || []).length;
    return '<button type="button" class="hc-card' + (va ? ' va' : '') + '" onclick="goCenter(\'' + c.id + '\')"><span class="bdg' + (c.hdsa ? '' : ' d') + '">' + (c.hdsa ? 'HDSA Center of Excellence' : 'Dedicated HD program') + '</span><b>' + escHtml(c.short) + '</b><span class="w">' + escHtml(c.where) + (va ? ', Virginia' : '') + '</span><span class="t">' + n + ' team members and services listed<br><span style="white-space:nowrap">' + escHtml(c.book) + '</span></span>' + (coeTrialsState === 'ready' && coeTrialsFor(c.id).length ? '<span class="tr">' + coeTrialsFor(c.id).length + ' HD ' + (coeTrialsFor(c.id).length === 1 ? 'study' : 'studies') + ' listed here</span>' : '') + '<span class="go">Meet the team &rarr;</span></button>';
  }).join('');
}
function goCenter(id) { switchTab('clinics', null); coeRender(id); setTimeout(function() { var t = document.getElementById('coe-tabs'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); }
homeCenters();


// ── VIDEO STORIES (play in place, privacy-enhanced) ──────────────────────
var VIDEOS = {
  stories: [['Kr6F4pTyfcU', 'Carol and Richard: A Love Story', 'HDSA Films'], ['zXfDJ2aW4hw', "Her Mother's Daughter", 'HDSA Films'], ['-rcEi3JYdxQ', 'The Hodgsons', 'HDSA Films'],
    ['_1dDOLtREIw', 'The Osborns', 'HDSA Films'], ['aKSZ5tYtFO4', 'The Vaughns', 'HDSA Films'], ['ZQwODuvAQZ0', 'The Story of E.J. and Katy', 'HDSA Films'],
    ['3ChplL2fB3A', 'The Dohertys: Finding the Funny', 'HDSA Films'], ['PRj3e8a3GXY', 'Allie and Joe', 'HDSA Films'], ['fFSVb3Calyg', 'My Father, My Hero', 'HDSA Films'],
    ['3q0DcTAElqk', 'Will Forte and his brother-in-law Doug get honest about HD', 'Teva (HonestlyHD)']],
  learn: [['wB_NqcOKQpU', "Huntington's Disease Research Update", 'MedStar Georgetown HD-CERC'], ['3vQ0JZXR-ck', '', 'MedStar Georgetown HD-CERC'], ['grZpb6Letsk', '', 'MedStar Georgetown HD-CERC'],
    ['9R0LsNgpLDc', '', 'MedStar Georgetown HD-CERC'], ['l9yeeNQjjis', '', 'MedStar Georgetown HD-CERC'], ['_5964VFlgVk', '', 'MedStar Georgetown HD-CERC']]
};
var V_META = 'hdva_vtitles_v1';
function vCard(v) {
  var t = v[1] || ((erLS(V_META) || {})[v[0]] || 'Education Day talk');
  return '<div class="v-card" id="v-' + v[0] + '"><button type="button" class="v-play" style="background-image:url(&quot;https://i.ytimg.com/vi/' + v[0] + '/hqdefault.jpg&quot;)" onclick="vPlay(\'' + v[0] + '\')" aria-label="Play video: ' + escHtml(t) + '"></button><div class="v-body"><b>' + escHtml(t) + '</b><span>' + escHtml(v[2]) + '</span></div></div>';
}
function vPlay(id) {
  var c = document.getElementById('v-' + id); if (!c) return;
  var btn = c.querySelector('.v-play'), t = c.querySelector('b').textContent;
  var f = document.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1'; f.title = t;
  f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'; f.allowFullscreen = true;
  btn.replaceWith(f);
  try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path: '/video/' + id, title: t, event: true }); } catch (e) {}
}
var EV_VIDEOS = {
  'ev-v-new': [['XdQRyorPkXU', 'New to HD', 'HDSA Convention 2026'], ['OXsLDsk-Bb8', 'The ABCs of CAGs: understanding your gene test', 'HDSA Convention 2026'], ['m5fpCZEflbo', 'Roadmap for HD care', 'HDSA Convention 2026']],
  'ev-v-care': [['XW-K4fqUPGs', 'Caring for the caregiver', 'HDSA Convention 2026'], ['auDMpe-FGJk', 'Crisis preparation', 'HDSA Convention 2026'], ['mkL_XrYAPdY', 'Estate planning and special needs trusts', 'HDSA Convention 2026'],
    ['0mfwG-Vc12A', 'End-of-life planning conversations', 'HDSA Convention 2026'], ['2rVeWdLWn6w', 'Brain health and cognitive wellness', 'HDSA Convention 2026']],
  'ev-v-res': [['OmvcoQ6pOvk', 'HD2026 research symposium recap, with HDBuzz', 'Hereditary Disease Foundation'], ['StXXf0oWkVw', 'Clinical trials showcase, part 1', 'HDSA Convention 2026'], ['6WuuOHgK1JA', 'Clinical trials showcase, part 2', 'HDSA Convention 2026'],
    ['YtEf1azSRIE', 'The science of lowering the HD protein (Jeff Carroll)', 'Hereditary Disease Foundation'], ['llimSe4ebo4', 'What your blood tells us: HD biomarkers', 'Hereditary Disease Foundation'], ['5nt83ir-aBw', 'The role of brain donation in HD research', 'Hereditary Disease Foundation']]
};
var evVDone = false;
function renderEvVideos() {
  if (evVDone) return; evVDone = true;
  Object.keys(EV_VIDEOS).forEach(function(k) { var el = document.getElementById(k); if (el) el.innerHTML = EV_VIDEOS[k].map(vCard).join(''); });
}
var vDone = false;
function renderVideos() {
  if (vDone) return; vDone = true;
  document.getElementById('v-stories').innerHTML = VIDEOS.stories.map(vCard).join('');
  document.getElementById('v-learn').innerHTML = VIDEOS.learn.map(vCard).join('');
  var known = erLS(V_META) || {}, need = VIDEOS.learn.filter(function(v) { return !v[1] && !known[v[0]]; });
  if (!need.length || typeof PROXY_BASE === 'undefined') return;
  Promise.all(need.map(function(v) {
    return fetch(PROXY_BASE + '/api/rss?url=' + encodeURIComponent('https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=' + v[0])).then(function(r) { return r.ok ? r.json() : null; }).then(function(j) {
      if (j && j.title) { known[v[0]] = String(j.title).replace(/^HD-CERC (Back to the Basics )?Education Day \d{4}:\s*/i, '').slice(0, 90); var c = document.getElementById('v-' + v[0]); if (c) { c.querySelector('b').textContent = known[v[0]]; c.querySelector('.v-play').setAttribute('aria-label', 'Play video: ' + known[v[0]]); } }
    }).catch(function() {});
  })).then(function() { erLS(V_META, known); });
}

// ── MY HD PLAN: projects, steps, calls and notes, helpers (saved on this device) ──
var PL_KEY = 'hdva_plan_v1', PL_ROLE = 'hdva_plan_role_v1';
var PL_ROLES = [['living', 'Living with HD'], ['caregiver', 'Caregiver or spouse'], ['family', 'Family member or at risk'], ['clinician', 'Clinician or professional'], ['friend', 'Friend or helper']];
var PL_TPL = [
  { id: 'big-hd-team', big: 1, icon: '&#129658;', t: 'Get care from an HD specialty team', why: 'A team that knows HD makes every other step easier.', for: 'living caregiver family', s: [['Find a Virginia HD clinic (VCU, UVA or Carilion)', '#clinics'], ['Ask your doctor for a referral if the clinic needs one', ''], ['Book a first visit', ''], ['Write down your questions and bring them', ''], ['Bring your care partner to the visit', '']] },
  { id: 'big-social-worker', big: 2, icon: '&#129309;', t: 'Meet your HD social worker', why: 'They know the Virginia programs, forms and shortcuts.', for: 'living caregiver family', s: [['Ask your HD clinic to connect you with the social worker', '#clinics'], ['Make a list of worries: money, work, home, driving', ''], ['Ask which Virginia programs fit you', ''], ['Save their number in Care contacts', '#plan-contacts']] },
  { id: 'big-insurance', big: 3, icon: '&#128737;', t: 'Keep your health insurance', why: 'Losing coverage is the costliest mistake to avoid.', for: 'living caregiver family', s: [['Do not quit a job or drop coverage before talking with the social worker', ''], ['If a job ends, compare COBRA with Virginia’s Insurance Marketplace (888-687-1501)', 'https://www.marketplace.virginia.gov/'], ['Check Medicaid on CommonHelp', 'https://commonhelp.virginia.gov/'], ['Ask Allison about gaps before Medicare starts', 'https://calendly.com/aebartlett/disability-phone-consultation']] },
  { id: 'big-policies', big: 4, icon: '&#128195;', t: 'Review the insurance you already have', why: 'Life, disability and long-term care policies are hard to get later.', for: 'living caregiver family', s: [['Find every policy: work and private', ''], ['Do not cancel any policy before getting advice', ''], ['Ask HR if work policies can be kept if you leave', ''], ['Read why gene-privacy law does not cover these policies', '#g-testing']] },
  { id: 'big-care-partner', big: 5, icon: '&#128155;', t: 'Choose a care partner', why: 'One trusted person who helps you keep track.', for: 'living caregiver family', s: [['Pick one person to help with appointments and paperwork', ''], ['Sign the clinic’s release form so they can talk with your doctors', ''], ['Add them to Care contacts', '#plan-contacts'], ['Share your plan with them (Helpers tab)', '']] },
  { id: 'big-contacts', big: 6, icon: '&#128222;', t: 'Make an emergency card and contact sheet', why: 'Helps ER staff, police and new doctors understand HD fast.', for: 'living caregiver family', s: [['Print an HD emergency wallet card', '#start'], ['Open Care contacts and add the HD clinic team', '#plan-contacts'], ['Add other doctors, pharmacy and insurance', '#plan-contacts'], ['Share the sheet with family and helpers', '#plan-contacts'], ['Keep copies in the car and hospital bag', '#plan-contacts']] },
  { id: 'big-poa', big: 7, icon: '&#9998;', t: 'Sign a durable power of attorney', why: 'Lets someone you trust handle money if you cannot.', for: 'living caregiver family', s: [['Read Legal and Financial Planning', '#planning'], ['Choose who you trust with money matters', ''], ['Meet with a Virginia elder law attorney', '#planning'], ['Sign it and give copies to your bank', '']] },
  { id: 'big-directive', big: 8, icon: '&#128221;', t: 'Make a Virginia advance directive', why: 'Your health care wishes, in writing, with an agent to speak for you.', for: 'living caregiver family', s: [['Get the Virginia advance directive form', 'https://www.vsb.org/common/Uploaded%20files/docs/form-hl-nhdd-4.pdf'], ['Choose your health care agent and talk about your wishes', ''], ['Sign it with two adult witnesses', ''], ['Give copies to your HD clinic and your agent', ''], ['File it with the Virginia Advance Health Care Directive Registry', 'https://www.vdh.virginia.gov/commissioner/administration/advance-health-care-directive-registry/']] },
  { id: 'big-will', big: 9, icon: '&#128220;', t: 'Write a will and plan for the future', why: 'Protects your family and benefits like Medicaid.', for: 'living caregiver family', s: [['Meet with an elder law attorney', '#planning'], ['Ask about a special needs trust and Medicaid planning', '#planning'], ['Look at an ABLEnow account (Virginia’s ABLE program)', 'https://www.ablenow.com/'], ['Update beneficiaries on accounts and policies', '']] },
  { id: 'big-work', big: 10, icon: '&#128188;', t: 'Make a plan for work', why: 'Know your options before any big change at work.', for: 'living caregiver family', s: [['Read Work and HD', '#g-work'], ['Ask about job accommodations under the ADA', '#g-work'], ['Check FMLA leave and short-term disability before your last day', ''], ['If you want to keep working, refer yourself to DARS job services', 'https://dars.virginia.gov/employment-services/for-individuals/get-started/']] },
  { id: 'big-ssdi', big: 11, icon: '&#128176;', t: 'Apply for Social Security disability', why: 'Monthly income, and Medicare after 2 years on SSDI.', for: 'living caregiver family', s: [['Read the short version of SSDI and SSI', '#ssdi'], ['Book a free call with Ask Allison before you file', 'https://calendly.com/aebartlett/disability-phone-consultation'], ['Ask the HD doctor for a letter about how HD affects work', ''], ['Apply online at ssa.gov or call 1-800-772-1213', '#ssdi'], ['Write down your claim number', '']] },
  { id: 'big-organize', big: 12, icon: '&#128450;', t: 'Get your records organized', why: 'Less searching, less stress, faster forms.', for: 'living caregiver family', s: [['Sign up for each patient portal', ''], ['Make a list of medicines and doses', ''], ['Keep insurance cards and policies in one folder', ''], ['Keep passwords in a password manager, never on paper', ''], ['Fill in Care contacts', '#plan-contacts']] },
  { id: 'big-driving', big: 13, icon: '&#128663;', t: 'Get a driving safety check', why: 'A choice now is easier than a crisis later.', for: 'living caregiver family', s: [['Read Driving and HD', '#g-driving'], ['Book a driving evaluation', '#g-driving'], ['Ask about a disabled parking placard (DMV form MED 10)', 'https://www.dmv.virginia.gov/licenses-ids/disability/apply-assist'], ['Plan other rides: Medicaid rides, paratransit, family', '#resources']] },
  { id: 'big-home-safety', big: 14, icon: '&#127968;', t: 'Make home safer', why: 'Fewer falls and more independence at home.', for: 'living caregiver family', s: [['Ask the HD team for an occupational therapy home check', '#clinics'], ['Add grab bars, rails and a shower chair', '#resources'], ['Borrow equipment to try from the Virginia Assistive Technology System', 'https://dars.virginia.gov/assistive-technology/'], ['Look at the Virginia Livable Home Tax Credit for bigger changes', 'https://dhcd.virginia.gov/LHTC']] },
  { id: 'big-mental-health', big: 15, icon: '&#127793;', t: 'Get mental health support', why: 'Mood changes, irritability and repeated worries are common in HD and treatable.', for: 'living caregiver family', s: [['Tell the HD team about mood, worry or sleep changes', '#clinics'], ['Find a counselor for you and one for the caregiver', ''], ['Save 988 (call or text) and your local CSB', 'https://988va.org/'], ['Read the crisis guide so you are ready', '#g-crisis']] },
  { id: 'big-swallow', big: 16, icon: '&#129379;', t: 'Protect eating and swallowing', why: 'Early speech and nutrition help keeps meals safe and enjoyable.', for: 'living caregiver family', s: [['Ask the HD team for a speech therapy referral', '#clinics'], ['Ask about a swallow study if there is coughing at meals', '#g-swallow'], ['See a dietitian about calories and easier foods', ''], ['Try a recipe for your texture level', '#g-food'], ['Try adaptive cups and utensils', '#resources']] },
  { id: 'big-community', big: 17, icon: '&#129730;', t: 'Find your people', why: 'Nobody should do HD alone.', for: 'living caregiver family', s: [['Find a support group', '#g-groups'], ['Join the HDVA Facebook group', 'https://www.facebook.com/groups/1277295854467760/'], ['Sign up for the peer mentor list', '#stay-connected'], ['Add your photo to the #FacesofHD mural', '#faces']] },
  { id: 'big-home', big: 18, icon: '&#127970;', t: 'Plan help at home (Medicaid CCC Plus waiver)', why: 'Personal care hours, respite, equipment and pay for family caregivers.', for: 'living caregiver family', s: [['Read Care at home: every option', '#g-inhome'], ['Apply for Medicaid on CommonHelp if not covered', 'https://commonhelp.virginia.gov/'], ['Ask local Social Services for a long-term care screening', ''], ['Meet your Medicaid care coordinator', ''], ['Ask about paid family caregiving', '#g-paid']] },
  { id: 'big-trial', big: 19, icon: '&#128300;', t: 'Explore research and clinical trials', why: 'Research is moving fast, and families can help shape it.', for: 'living caregiver family', s: [['Read 2026 research in plain words', '#ev-research'], ['Check which trials might fit you', '#trials'], ['Ask the HD neurologist which trials fit', '#clinics'], ['Join Enroll-HD', 'https://www.enroll-hd.org/']] },
  { id: 'big-family', big: 20, icon: '&#128106;', t: 'Talk with family about genetic risk', why: 'At your own pace, with expert help.', for: 'living caregiver family', s: [['Talk with the genetic counselor at your HD clinic', '#clinics'], ['Read Deciding about gene testing', '#g-testing'], ['Decide who needs to know and when', ''], ['Share HD Youth with young people in the family', '#youth']] },
  { id: 'contacts', icon: '&#128222;', t: 'Build a medical contact sheet to share', for: 'living caregiver family clinician friend', s: [
    ['Open Care contacts and add the HD clinic team', '#plan-contacts'], ['Add primary care, other doctors and the dentist', '#plan-contacts'], ['Add therapists, home care, pharmacy and equipment', '#plan-contacts'], ['Add insurance, VA and benefits contacts', '#plan-contacts'], ['Add patient portal web addresses (never passwords; use a password manager)', '#plan-contacts'], ['Share the sheet with family and helpers', '#plan-contacts'], ['Print copies for the fridge, the car and the hospital bag', '#plan-contacts']] },
  { id: 'start', icon: '&#127793;', t: 'First weeks after a diagnosis', for: 'living caregiver family', s: [
    ['Find an HD specialty clinic and book a first visit', '#clinics'], ['Make an emergency card that says you have HD', '#start'], ['Start a medical contact sheet you can share', '#plan-contacts'], ['Write down questions for the first visit', ''], ['Tell one trusted person what is going on', ''], ['Learn the basics: read Start Here', '#start']] },
  { id: 'ssdi', icon: '&#128176;', t: 'Apply for Social Security disability (SSDI or SSI)', for: 'living caregiver', s: [
    ['Read the short version of SSDI and SSI', '#ssdi'], ['Ask the HD doctor for a letter about how HD affects work', ''], ['Gather work history and medical records', ''], ['Apply online at ssa.gov or call 1-800-772-1213', '#ssdi'], ['Book a free call with Ask Allison (HDSA benefits expert)', 'https://calendly.com/aebartlett/disability-phone-consultation'], ['Write down your claim number and follow-up dates', '']] },
  { id: 'home', icon: '&#127968;', t: 'Get help at home (Medicaid CCC Plus waiver)', for: 'caregiver living family', s: [
    ['Read Care at home: every option', '#g-inhome'], ['Apply for Medicaid on CommonHelp if not covered', 'https://commonhelp.virginia.gov/'], ['Call local Social Services and ask for a long-term care screening', ''], ['Pick a Medicaid health plan and meet the care coordinator', ''], ['Ask for personal care hours, respite, equipment and home changes', '#g-inhome']] },
  { id: 'paid', icon: '&#129309;', t: 'Become a paid family caregiver', for: 'caregiver family', s: [
    ['Read Get paid to care for family', '#g-paid'], ['Get the person on the CCC Plus waiver', '#g-inhome'], ['Choose consumer-directed care with the services facilitator', ''], ['Enroll with the payroll company (PPL, CDCN or Aces$)', '#g-paid'], ['Finish hiring paperwork and background check', ''], ['Set up the time-tracking (EVV) app', '']] },
  { id: 'respite', icon: '&#9749;', t: 'Plan a break for the caregiver (respite)', for: 'caregiver', s: [
    ['Read Respite: get a break', '#g-respite'], ['Apply for the Virginia respite voucher', 'https://www.vda.virginia.gov/vlrv.htm'], ['Find an adult day program nearby', '#g-respite'], ['Ask two people who could cover a few hours', '']] },
  { id: 'trial', icon: '&#128300;', t: 'Look into a clinical trial', for: 'living family clinician', s: [
    ['Read 2026 research in plain words', '#ev-research'], ['See trials recruiting near Virginia', '#trials'], ['Ask the HD neurologist which trials fit', '#clinics'], ['Contact the trial site coordinator', '#clinics'], ['Plan travel and who will come along', ''], ['Join Enroll-HD to be contacted about studies', 'https://www.enroll-hd.org/']] },
  { id: 'va', icon: '&#127482;&#127480;', t: 'VA benefits for a veteran with HD', for: 'living caregiver', s: [
    ['Read the veterans roadmap', '#veterans'], ['Find a VA-accredited representative (VSO)', '#veterans'], ['File or update the disability claim', '#veterans'], ['Ask about the caregiver program (PCAFC) and Aid and Attendance', '#g-paid'], ['Ask for Home Based Primary Care', '#g-inhome']] },
  { id: 'legal', icon: '&#128221;', t: 'Legal and money planning', for: 'living caregiver family', s: [
    ['Read Legal and Financial Planning', '#planning'], ['Make a power of attorney and health care directive', '#planning'], ['Look at an ABLE account', '#planning'], ['Meet with an elder law attorney', '#planning']] },
  { id: 'testing', icon: '&#129516;', t: 'Thinking about gene testing', for: 'family', s: [
    ['Read Deciding about gene testing', '#g-testing'], ['Look at life, disability and long-term care insurance first', '#g-testing'], ['Book a genetic counselor', '#clinics'], ['Choose a support person for results day', '']] },
  { id: 'driving', icon: '&#128663;', t: 'Driving safety check', for: 'living caregiver', s: [
    ['Read Driving and HD', '#g-driving'], ['Book a driving evaluation', '#g-driving'], ['Plan other ways to get around', '#resources']] },
  { id: 'care-team', icon: '&#129658;', t: 'Support a patient with HD (for clinicians)', for: 'clinician', s: [
    ['Share the emergency card and this site with the family', '#start'], ['Refer to an HD Center of Excellence', '#clinics'], ['Connect the family with a social worker and caregiver help', '#caregivers'], ['Share trial options', '#trials']] },
  { id: 'helper', icon: '&#128155;', t: 'Help a friend or family member with HD', for: 'friend family', s: [
    ['Ask what would help most this month', ''], ['Offer one regular task (rides, meals or a weekly visit)', ''], ['Learn the basics of HD', '#start'], ['Give the caregiver a few hours off', '#g-respite']] }
];
function plId() { return Math.random().toString(36).slice(2, 9); }
function plLoad() { var d; try { d = JSON.parse(localStorage.getItem(PL_KEY) || 'null'); } catch (e) {} if (!d || !Array.isArray(d.p)) d = { p: [], m: [] }; if (!Array.isArray(d.m)) d.m = []; return d; }
function plSave(d) { try { localStorage.setItem(PL_KEY, JSON.stringify(d)); } catch (e) {} plCloudQueue(); }
// ── SAVED FOR LATER: trials, articles and research notes saved to My Plan (resources use the shared "My list") ──
var SV_KINDS = [['recipe', 'Recipes'], ['trial', 'Clinical trials'], ['article', 'News articles'], ['research', 'Research notes'], ['guide', 'Guides']];
function svKey(t, u) { var x = String(u || t || ''); var h = 0; for (var i = 0; i < x.length; i++) h = (h * 31 + x.charCodeAt(i)) | 0; return 'v' + (h >>> 0).toString(36); }
function svHas(t, u) { var d = plLoad(), k = svKey(t, u); return (d.sv || []).some(function(x) { return x.id === k; }); }
function svBtn(kind, t, u, note, cls) {
  var on = svHas(t, u);
  return '<button type="button" class="sv-btn' + (cls ? ' ' + cls : '') + '" aria-pressed="' + on + '" data-k="' + escHtml(kind) + '" data-t="' + escHtml(t) + '" data-u="' + escHtml(u || '') + '" data-n="' + escHtml(note || '') + '" onclick="svToggle(this)">' + (on ? '&#10003; Saved to My Plan' : '&#9825; Save to My Plan') + '</button>';
}
function svToggle(b) {
  var t = b.getAttribute('data-t'), u = b.getAttribute('data-u'), k = svKey(t, u), d = plLoad(); d.sv = d.sv || [];
  var at = d.sv.map(function(x) { return x.id; }).indexOf(k), on = at < 0;
  if (on) d.sv.unshift({ id: k, k: b.getAttribute('data-k'), t: String(t).slice(0, 200), u: String(u || '').slice(0, 500), n: String(b.getAttribute('data-n') || '').slice(0, 200), at: Date.now() });
  else d.sv.splice(at, 1);
  plSave(d);
  document.querySelectorAll('.sv-btn').forEach(function(x) { if (svKey(x.getAttribute('data-t'), x.getAttribute('data-u')) === k) { x.setAttribute('aria-pressed', String(on)); x.innerHTML = on ? '&#10003; Saved to My Plan' : '&#9825; Save to My Plan'; } });
  if (on && typeof sparkle === 'function') try { sparkle(b); } catch (e) {}
  svToast(on);
}
function svToast(on) {
  var t = document.getElementById('sv-toast');
  if (!t) { t = document.createElement('div'); t.id = 'sv-toast'; t.className = 'sv-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.innerHTML = on ? '&#10003; Saved to My Plan <a href="#plan" onclick="try{localStorage.setItem(\'hdva_plan_stage\',\'col\')}catch(e){};setTimeout(function(){plStageSet(\'col\')},120)">See it</a>' : 'Removed from My Plan';
  t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(function() { t.classList.remove('on'); }, 4500);
}
function svRemove(id) { var d = plLoad(); d.sv = (d.sv || []).filter(function(x) { return x.id !== id; }); plSave(d); plRender(); }
function svResRemove(n) { var m = pkLoad(); m.i = m.i.filter(function(x) { return x.n !== n; }); pkStore(); try { updateCart(); } catch (e) {} plRender(); }
function svResGoal(n, st) {
  var r = (pkLoad().i || []).filter(function(x) { return x.n === n; })[0]; if (!r) return;
  var d = plLoad();
  d.p.unshift({ id: plId(), st: st, icon: '&#129309;', t: String(r.n).slice(0, 90), c: Date.now(), s: [['Look at ' + r.n, r.u || ''], ['Call or apply', ''], ['Write down what they said and what is next', '']].map(function(x) { return { id: plId(), t: x[0].slice(0, 200), h: x[1], done: false, due: '', who: '' }; }) });
  plSave(d); try { localStorage.setItem('hdva_plan_stage', st); } catch (e) {} plTab('projects'); plRender();
}
function svToProject(id, st) {
  st = st || 'now';
  var d = plLoad(), it = (d.sv || []).filter(function(x) { return x.id === id; })[0]; if (!it) return;
  if (it.k === 'trial') { tfToPlan(it.t); var d2 = plLoad(); if (d2.p[0]) { d2.p[0].st = st; plSave(d2); } try { localStorage.setItem('hdva_plan_stage', st); } catch (e) {} plRender(); return; }
  var steps = it.k === 'recipe' ? [['Shop for: ' + it.t, it.u], ['Make it: ' + it.t, it.u], ['Note how it went and any texture changes', '']] : it.k === 'article' ? [['Read: ' + it.t, it.u], ['Write down questions for the HD clinic', ''], ['Talk it over with family or the care team', '']] : [['Read: ' + it.t, it.u], ['Decide on a next step', '']];
  try { localStorage.setItem('hdva_plan_stage', st); } catch (e) {}
  d.p.unshift({ id: plId(), st: st, icon: '&#128278;', t: it.t.slice(0, 90), c: Date.now(), s: steps.map(function(x) { return { id: plId(), t: x[0].slice(0, 200), h: x[1], done: false, due: '', who: '' }; }) });
  plSave(d); plTab('projects'); plRender();
}
function plSvRender() { var el = document.getElementById('pl-saved'); if (el) el.innerHTML = ''; }
function plSvHtml() {
  var el = { querySelector: function() { return null; } };
  var d = plLoad(), sv = d.sv || [], res = []; try { res = pkLoad().i || []; } catch (e) {}
  var n = sv.length + res.length, wasOpen = el.querySelector('details') && el.querySelector('details').open;
  if (!n) return '<p class="pl-stage-empty">Nothing saved yet. Tap <b>&#9825; Save to My Plan</b> on any resource, guide, trial, news story or research note and it will show up here. <a href="#resources">Browse resources</a></p>';
  var link = function(t, u) { var ext = /^https?:/.test(u || ''); return u ? '<a class="sv-t" href="' + escHtml(u) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + escHtml(t) + '</a>' : '<span class="sv-t">' + escHtml(t) + '</span>'; };
  var groups = SV_KINDS.map(function(K) {
    var rows = sv.filter(function(x) { return x.k === K[0]; }); if (!rows.length) return '';
    return '<div class="sv-g"><h4>' + K[1] + '</h4><ul>' + rows.map(function(x) { return '<li>' + link(x.t, x.u) + (x.n ? '<small>' + escHtml(x.n) + '</small>' : '') + '<div class="sv-acts"><button type="button" class="lnk" onclick="svToProject(\'' + x.id + '\',\'now\')">Start this goal</button><button type="button" class="lnk" onclick="svToProject(\'' + x.id + '\',\'later\')">Save as up next</button><button type="button" class="lnk" onclick="svRemove(\'' + x.id + '\')" aria-label="Remove ' + escHtml(x.t) + '">Remove</button></div></li>'; }).join('') + '</ul></div>';
  }).join('') + (res.length ? '<div class="sv-g"><h4>Resources</h4><ul>' + res.slice().reverse().map(function(x) { return '<li>' + link(x.n, x.u) + (x.w ? '<small>' + escHtml(x.w) + '</small>' : '') + '<div class="sv-acts"><button type="button" class="lnk" onclick="svResGoal(\'' + escHtml(x.n).replace(/'/g, '&#39;') + '\',\'now\')">Start this goal</button><button type="button" class="lnk" onclick="svResGoal(\'' + escHtml(x.n).replace(/'/g, '&#39;') + '\',\'later\')">Save as up next</button><button type="button" class="lnk" onclick="svResRemove(\'' + escHtml(x.n).replace(/'/g, '&#39;') + '\')" aria-label="Remove ' + escHtml(x.n) + '">Remove</button></div></li>'; }).join('') + '</ul><p class="pl-muted" style="margin:6px 0 0"><a href="#picks">Share your resource list</a></p></div>' : '');
  return '<div class="sv-box sv-open"><p class="pl-muted" style="margin:0 0 10px">Everything you saved from around the guide, newest first. Turn any of them into a goal when you are ready.</p><div class="sv-body">' + groups + '</div></div>';
}
// ── ACCOUNT SYNC: optional sign-in (Google or email link) keeps the plan in Firebase so it follows the person ──
var PL_FB = { apiKey: 'AIzaSyDarxhc4XQcFOJfWbOaercFZ1rKkO9YeMI', authDomain: 'hdva-guide.firebaseapp.com', projectId: 'hdva-guide', storageBucket: 'hdva-guide.firebasestorage.app', messagingSenderId: '503510751137', appId: '1:503510751137:web:1579bb0ae4ab2b25ce9de0' };
var PL_FB_V = '10.14.1', PL_ACCT = 'hdva_plan_acct', PL_EMAIL = 'hdva_plan_email';
var plFb = { ready: null, user: null, unsub: null, t: null, last: '' };
function plLS(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
function plLoadScript(src) { return new Promise(function(ok, no) { var x = document.createElement('script'); x.src = src; x.onload = ok; x.onerror = no; document.head.appendChild(x); }); }
function plFbLoad() {
  if (plFb.ready) return plFb.ready;
  var b = 'https://www.gstatic.com/firebasejs/' + PL_FB_V + '/firebase-';
  plFb.ready = plLoadScript(b + 'app-compat.js').then(function() { return Promise.all([plLoadScript(b + 'auth-compat.js'), plLoadScript(b + 'firestore-compat.js')]); }).then(function() {
    if (!firebase.apps.length) firebase.initializeApp(PL_FB);
    firebase.auth().onAuthStateChanged(plAcctChanged);
    return firebase;
  });
  plFb.ready.catch(function() { plFb.ready = null; plAcctMsg('Could not reach the sign-in service. Check your internet and try again.'); });
  return plFb.ready;
}
function plAcctMsg(t) { var m = document.getElementById('pl-acct-msg'); if (m) m.textContent = t; }
function plAcctToggle(open) {
  var b = document.getElementById('pl-acct-box'), o = document.getElementById('pl-acct-open'); if (!b) return;
  b.hidden = open === undefined ? !b.hidden : !open; if (o) o.setAttribute('aria-expanded', String(!b.hidden));
  if (!b.hidden) { plFbLoad(); var e = document.getElementById('pl-acct-email'); var saved = plLS(PL_EMAIL); if (e && saved && !e.value) e.value = saved; }
}
function plAcctGoogle() {
  plAcctMsg('Opening Google...');
  plFbLoad().then(function(fb) {
    var pv = new fb.auth.GoogleAuthProvider(); pv.setCustomParameters({ prompt: 'select_account' });
    return fb.auth().signInWithPopup(pv).catch(function(e) {
      if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) return fb.auth().signInWithRedirect(pv);
      throw e;
    });
  }).catch(function(e) { plAcctMsg(e && e.code === 'auth/popup-closed-by-user' ? 'Sign-in was closed. Try again when you are ready.' : 'Sign-in did not work. Try again, or use the email link.'); });
}
function plAcctEmail() {
  var e = (document.getElementById('pl-acct-email').value || '').trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) { plAcctMsg('Please type your email address.'); return; }
  plAcctMsg('Sending...');
  plFbLoad().then(function(fb) {
    return fb.auth().sendSignInLinkToEmail(e, { url: location.origin + '/my-plan', handleCodeInApp: true });
  }).then(function() { plLS(PL_EMAIL, e); plAcctMsg('Check your email for a sign-in link from HDVA Guide and tap it on this device. It may take a minute; check spam too.'); })
    .catch(function() { plAcctMsg('We could not send the link. Check the address and try again.'); });
}
function plAcctFinishLink() {
  plFbLoad().then(function(fb) {
    var a = fb.auth(); if (!a.isSignInWithEmailLink(location.href)) return;
    var e = plLS(PL_EMAIL);
    if (!e) e = window.prompt('To finish signing in, type the email address you used:') || '';
    if (!e) return;
    return a.signInWithEmailLink(e.trim(), location.href).then(function() { try { history.replaceState(null, '', location.pathname + (location.hash || '')); } catch (x) {} });
  }).catch(function() { plAcctToggle(true); plAcctMsg('That sign-in link expired or was already used. Send a new one.'); });
}
function plAcctRender() {
  var st = document.getElementById('pl-acct-status'), o = document.getElementById('pl-acct-open'), box = document.getElementById('pl-acct-box'); if (!st) return;
  var u = plFb.user;
  if (u) {
    st.innerHTML = '<span class="pl-acct-in"><span>&#10003; Saved to your account (' + escHtml(u.email || u.displayName || 'signed in') + '). Open it on any device.</span><button type="button" class="lnk" onclick="plAcctSignOut()">Sign out</button></span>';
    if (o) o.hidden = true; if (box) box.hidden = true;
  } else {
    st.textContent = 'Saved only on this device.'; if (o) { o.hidden = false; o.setAttribute('aria-expanded', 'false'); }
  }
}
function plAcctPayload(d) {
  d = d || plLoad();
  var pk = null; try { pk = pkLoad(); } catch (e) {}
  return JSON.stringify({ p: d.p, m: d.m, ct: d.ct || null, na: d.na || null, sv: d.sv || [], td: d.td || null, prof: d.prof || null, pk: pk, cal: plLS('hdva_plan_cal_v1') || '', role: plLS(PL_ROLE) || '', who: plLS('hdva_plan_for') || '' });
}
function plMergePlans(a, b) {
  // a = cloud, b = this device. Keep every project and step from both; a step done on either side stays done.
  var out = { p: (a.p || []).map(function(p) { return JSON.parse(JSON.stringify(p)); }), m: (a.m || []).slice(), ct: a.ct || b.ct || null, na: (a.na && b.na ? ((a.na.u || 0) >= (b.na.u || 0) ? a.na : b.na) : (a.na || b.na || null)), sv: (a.sv || []).slice() };
  (b.sv || []).forEach(function(x) { if (!out.sv.some(function(y) { return y.id === x.id; })) out.sv.push(x); });
  out.prof = (a.prof && b.prof) ? ((b.prof.at || 0) > (a.prof.at || 0) ? b.prof : a.prof) : (a.prof || b.prof || null);
  if (a.td || b.td) { var A = a.td || {}, B = b.td || {}; out.td = { seeds: Math.max(A.seeds || 0, B.seeds || 0), act: Object.assign({}, B.act || {}, A.act || {}), read: Object.assign({}, B.read || {}, A.read || {}), mood: Object.assign({}, B.mood || {}, A.mood || {}) }; }
  if (a.pk || b.pk) { out.pk = JSON.parse(JSON.stringify(a.pk || b.pk)); if (a.pk && b.pk) (b.pk.i || []).forEach(function(x) { if (!out.pk.i.some(function(y) { return y.n === x.n; })) out.pk.i.push(x); }); }
  (b.p || []).forEach(function(lp) {
    var cp = out.p.filter(function(x) { return x.id === lp.id; })[0];
    if (!cp) { out.p.push(lp); return; }
    (lp.s || []).forEach(function(ls) {
      var cs = (cp.s || []).filter(function(x) { return x.id === ls.id; })[0];
      if (!cs) cp.s.push(ls); else if (ls.done && !cs.done) cs.done = true;
    });
    if (lp.pn && lp.pn !== cp.pn && (cp.pn || '').indexOf(lp.pn) < 0) cp.pn = (cp.pn ? cp.pn + '\n\n' : '') + lp.pn;
    if (Array.isArray(lp.log)) { cp.log = cp.log || []; lp.log.forEach(function(l) { if (!cp.log.some(function(x) { return JSON.stringify(x) === JSON.stringify(l); })) cp.log.push(l); }); }
  });
  (b.m || []).forEach(function(lm) { if (!out.m.some(function(x) { return x.id === lm.id; })) out.m.push(lm); });
  return out;
}
function plApplyRemote(o) {
  try { localStorage.setItem(PL_KEY, JSON.stringify({ p: o.p || [], m: o.m || [], ct: o.ct || null, na: o.na || null, sv: o.sv || [], td: o.td || null, prof: o.prof || null })); } catch (e) {}
  if (o.pk && Array.isArray(o.pk.i)) { try { pkMine = o.pk; localStorage.setItem(PK_KEY, JSON.stringify(o.pk)); updateCart(); } catch (e) {} }
  if (o.cal) plLS('hdva_plan_cal_v1', o.cal); if (o.role) plLS(PL_ROLE, o.role);
  if (typeof plRender === 'function' && document.getElementById('pl-projects')) { plRender(); try { plCtRender(); } catch (e) {} try { plRenderMeetings(); } catch (e) {} try { plCalRender(); } catch (e) {} }
}
function plAcctChanged(u) {
  plFb.user = u || null;
  try { renderHomeNext(); } catch (e) {}
  if (plFb.unsub) { plFb.unsub(); plFb.unsub = null; }
  plAcctRender();
  if (!u) return;
  plLS(PL_ACCT, '1'); plLS(PL_EMAIL, null);
  var ref = firebase.firestore().collection('users').doc(u.uid), first = true;
  plFb.unsub = ref.onSnapshot(function(snap) {
    var data = snap.exists ? snap.data() : null, remote = null;
    try { remote = data && data.plan ? JSON.parse(data.plan) : null; } catch (e) {}
    if (first) {
      first = false;
      var local = plLoad(); try { local.pk = JSON.parse(JSON.stringify(pkLoad())); } catch (e) {}
      if (!remote) { plCloudPush(true); return; }
      var merged = local.p.length || local.m.length || (local.sv || []).length || (local.pk && local.pk.i.length) ? plMergePlans(remote, local) : remote;
      plApplyRemote(Object.assign({}, remote, merged));
      if (JSON.stringify(merged.p) !== JSON.stringify(remote.p) || JSON.stringify(merged.m) !== JSON.stringify(remote.m) || JSON.stringify(merged.ct || null) !== JSON.stringify(remote.ct || null) || JSON.stringify(merged.sv) !== JSON.stringify(remote.sv || []) || JSON.stringify(merged.pk || null) !== JSON.stringify(remote.pk || null)) plCloudPush(true);
      else plFb.last = data.plan;
      return;
    }
    if (snap.metadata.hasPendingWrites || !data || data.plan === plFb.last) return;
    plFb.last = data.plan; if (remote) plApplyRemote(remote);
  }, function() { plAcctMsg('Could not reach your saved plan. Your changes are still saved on this device.'); });
}
function plCloudQueue() {
  if (!plFb.user) return;
  clearTimeout(plFb.t); plFb.t = setTimeout(function() { plCloudPush(); }, 1200);
}
function plCloudPush() {
  if (!plFb.user || typeof firebase === 'undefined') return;
  var body = plAcctPayload(); if (body === plFb.last) return;
  if (body.length > 880000) { plAcctMsg('Your plan is too large to save to your account. Remove some old call notes.'); return; }
  plFb.last = body;
  return firebase.firestore().collection('users').doc(plFb.user.uid).set({ plan: body, updated: firebase.firestore.FieldValue.serverTimestamp(), v: 1 }).catch(function() {});
}
function plAcctSignOut(step) {
  var st = document.getElementById('pl-acct-status');
  if (!step) {
    st.innerHTML = '<span class="pl-acct-in"><span>Sign out. Your plan stays safe in your account.</span><button type="button" class="pl-acct-btn" onclick="plAcctSignOut(\'keep\')">Sign out, keep it on this device</button><button type="button" class="pl-acct-btn" onclick="plAcctSignOut(\'wipe\')">Sign out and remove it from this device</button><button type="button" class="lnk" onclick="plAcctRender()">Cancel</button></span>';
    return;
  }
  clearTimeout(plFb.t);
  Promise.resolve(plCloudPush()).catch(function() {}).then(function() { plLS(PL_ACCT, null); return firebase.auth().signOut(); }).then(function() {
    if (step === 'wipe') { plLS(PL_KEY, null); plLS('hdva_plan_cal_v1', null); plLS('hdva_plan_for', null); plRender(); try { plRenderMeetings(); } catch (e) {} try { plCalRender(); } catch (e) {} }
  });
}
(function plAcctBoot() {
  var link = /[?&]oobCode=/.test(location.search) && /[?&]mode=signIn/.test(location.search);
  if (link) { plAcctFinishLink(); return; }
  if (plLS(PL_ACCT) === '1') plFbLoad();
})();
function plLink(href, text) {
  if (!href) return escHtml(text);
  var ext = /^https?:/.test(href);
  return '<a href="' + escHtml(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + escHtml(text) + '</a>';
}
function plTab(k) {
  if (k === 'today') { switchTab('home', null); return; }
  var TAB = { projects: 'projects', add: 'projects', needs: 'projects', contacts: 'contacts', meetings: 'contacts', profile: 'profile', team: 'profile' };
  var SHOW = { projects: ['projects'], add: ['add'], needs: ['needs'], contacts: ['contacts', 'meetings'], meetings: ['contacts', 'meetings'], profile: ['profile', 'team'], team: ['profile', 'team'] };
  var t = TAB[k] || 'projects', sh = SHOW[k] || ['projects'];
  ['projects', 'contacts', 'profile'].forEach(function(x) { var b = document.getElementById('pl-t-' + x); if (b) b.setAttribute('aria-selected', String(x === t)); });
  ['profile', 'projects', 'meetings', 'contacts', 'needs', 'add', 'team'].forEach(function(x) { var p = document.getElementById('pl-p-' + x); if (p) p.hidden = sh.indexOf(x) < 0; });
  if (k === 'add') plRenderAdd();
  if (t === 'profile') meRenderAll();
  if (t === 'contacts') { plCtRender(); try { plRenderMeetings(); plCalRender(); } catch (e) {} }
  if (k === 'needs') naRender();
  if (k === 'meetings' || k === 'team') { var e = document.getElementById('pl-p-' + k); if (e) setTimeout(function() { e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); }
}
function plAskShow(btn) { var a = document.getElementById('pl-ask'); if (!a) return; a.hidden = btn ? !a.hidden : false; if (btn) btn.setAttribute('aria-expanded', String(!a.hidden)); if (!a.hidden) { var i = document.getElementById('pl-ask-in'); if (i) setTimeout(function() { i.focus(); }, 50); } }
var PL_KIT = [['Your care team', ['big-hd-team','big-social-worker','big-care-partner','big-contacts','big-swallow'], '#F4E6D6'], ['Money, insurance and legal plans', ['big-insurance','big-policies','big-ssdi','big-work','big-poa','big-directive','big-will','big-organize'], '#DCEAF7'], ['Safety and home', ['big-driving','big-home-safety','big-home'], '#E3F1E6'], ['Feeling supported', ['big-mental-health','big-community'], '#F5E1EC'], ['Looking ahead', ['big-trial','big-family'], '#EDE4F7']];
function plKitHtml() {
  var d = plLoad(), have = {}; d.p.forEach(function(p) { if (p.src) have[p.src] = p.st || 'now'; });
  var by = {}; PL_TPL.forEach(function(t) { by[t.id] = t; });
  var card = function(id, bg) {
    var t = by[id]; if (!t) return ''; var h = have[id];
    return '<article class="gk-card"><div class="gk-art" style="background:' + bg + '"><span class="gk-ic" aria-hidden="true">' + t.icon + '</span><span class="gk-n">' + (t.big <= 3 ? 'Start here' : 'Goal ' + t.big) + '</span></div><div class="gk-tx"><h4>' + escHtml(t.t) + '</h4><p>' + escHtml(t.why) + '</p><small>' + t.s.length + ' small steps</small>' +
      (h ? '<span class="gk-in">&#10003; In your plan' + (h === 'done' ? ' (accomplished)' : h === 'later' ? ' (up next)' : '') + '</span>' : '<div class="gk-acts"><button type="button" class="btn-plum" onclick="plAddTemplate(\'' + id + '\',\'now\')">Start this goal</button><button type="button" class="lnk" onclick="plAddTemplate(\'' + id + '\',\'later\')">Save for later</button><button type="button" class="lnk" onclick="meDone(\'' + id + '\');plRenderAdd()">&#10003; Already done</button></div>') + '</div></article>';
  };
  var top = PL_TPL.filter(function(t) { return t.big && t.big <= 3; }).map(function(t) { return t.id; });
  var done = PL_TPL.filter(function(t) { return t.big && have[t.id] === 'done'; }).length, added = PL_TPL.filter(function(t) { return t.big && have[t.id]; }).length;
  return '<div class="gk"><div class="gk-head"><h3>The 20 big goals after an HD diagnosis</h3><p>Made for Virginia families. Start with the first three, then pick what matters to you. There is no deadline and no wrong order.</p>' + (added ? '<p class="gk-prog"><b>' + added + ' of 20</b> in your plan &middot; <b>' + done + '</b> accomplished</p>' : '') + '</div>' +
    '<section class="gk-sec"><h4 class="gk-sec-h">Start here</h4><div class="gk-row">' + top.map(function(id) { return card(id, '#FFF1C7'); }).join('') + '</div></section>' +
    PL_KIT.map(function(k) { return '<section class="gk-sec"><h4 class="gk-sec-h">' + k[0] + '</h4><div class="gk-row">' + k[1].filter(function(id) { return top.indexOf(id) < 0; }).map(function(id) { return card(id, k[2]); }).join('') + '</div></section>'; }).join('') + '</div>';
}
function plAddTemplate(id, st) {
  var tp = PL_TPL.filter(function(x) { return x.id === id; })[0]; if (!tp) return;
  var d = plLoad();
  if (d.p.some(function(p) { return p.src === id; })) { plTab('projects'); plRender(); return; }
  var cf = ''; try { cf = localStorage.getItem('hdva_plan_for') || ''; } catch (e) {}
  d.p.unshift({ id: plId(), src: id, st: st || 'now', f: cf, icon: tp.icon, t: tp.t, c: Date.now(), s: tp.s.map(function(s) { return { id: plId(), t: s[0], h: s[1], done: false, due: '', who: '' }; }) });
  plSave(d); try { localStorage.setItem('hdva_plan_stage', st || 'now'); } catch (e) {} plOpenId = ''; plTab('projects'); plRender(); try { svToast2(st === 'later' ? 'Saved to Up next. It will be there when you are ready.' : 'Added to Working on now. One small step at a time.'); } catch (e) {}
  var f = document.querySelector('#pl-projects .pl-proj'); if (f) sparkle(f);
}
function plNewProject() {
  var i = document.getElementById('pl-new-title'), t = i.value.trim(); if (!t) { i.focus(); return; }
  var d = plLoad(); d.p.unshift({ id: plId(), icon: '&#11088;', t: t.slice(0, 90), c: Date.now(), s: [] }); plSave(d); i.value = ''; plTab('projects'); plRender();
}
function plFind(d, pid) { return d.p.filter(function(p) { return p.id === pid; })[0]; }
var PL_CHEERS = ['Nice work.', 'One step closer.', 'That counts. Well done.', 'You did that.', 'Small steps add up.', 'Good job taking care of this.', 'Checked off. Take a breath.'];
function svToast2(msg) { try { svToast(true); var t = document.getElementById('sv-toast'); if (t) t.innerHTML = escHtml(msg); } catch (e) {} }
function plToggle(pid, sid) { var d = plLoad(), p = plFind(d, pid); if (!p) return; var now = false; p.s.forEach(function(s) { if (s.id === sid) { s.done = !s.done; now = s.done; s.doneAt = s.done ? Date.now() : 0; } }); plSave(d); plRender();
  if (now) { plSeed(1); var left = p.s.filter(function(s) { return !s.done; }).length; svToast2(left ? PL_CHEERS[Math.floor(Math.random() * PL_CHEERS.length)] + ' ' + left + ' step' + (left > 1 ? 's' : '') + ' left on this goal.' : 'Every step is done! You can mark this goal accomplished.'); } }
function plEdit(pid, sid, field, v) { var d = plLoad(), p = plFind(d, pid); if (!p) return; p.s.forEach(function(s) { if (s.id === sid) s[field] = String(v).slice(0, 120); }); plSave(d); plRenderToday(); }
function plAddStep(pid) {
  var i = document.getElementById('pl-add-' + pid), t = i.value.trim(); if (!t) { i.focus(); return; }
  var d = plLoad(), p = plFind(d, pid); p.s.push({ id: plId(), t: t.slice(0, 140), h: '', done: false, due: '', who: '' }); plSave(d); plRender();
  var n = document.getElementById('pl-add-' + pid); if (n) n.focus();
}
function plDelStep(pid, sid) { var d = plLoad(), p = plFind(d, pid); p.s = p.s.filter(function(s) { return s.id !== sid; }); plSave(d); plRender(); }
function plDelProject(pid) { var d = plLoad(), p = plFind(d, pid); if (!p || !window.confirm('Remove "' + p.t + '" from your plan?')) return; d.p = d.p.filter(function(x) { return x.id !== pid; }); plSave(d); plRender(); }
function plProgress(p) { var n = p.s.length, k = p.s.filter(function(s) { return s.done; }).length; return [k, n, n ? Math.round(k * 100 / n) : 0]; }
function plNextSteps(d) {
  var today = new Date().toISOString().slice(0, 10), all = [];
  d.p.forEach(function(p, pi) { if ((p.st || 'now') !== 'now') return; var first = true; p.s.forEach(function(x, si) { if (x.done) return; var r = x.due ? (x.due < today ? 0 : 1) : (first ? 2 : 3); first = false; all.push({ p: p, s: x, r: r, k: x.due || '', pi: pi, si: si }); }); });
  all.sort(function(a, b) { return a.r - b.r || (a.k < b.k ? -1 : a.k > b.k ? 1 : 0) || a.si - b.si || a.pi - b.pi; });
  return all;
}
function naDashLine(d) {
  var na = d.na && Array.isArray(d.na.hist) ? d.na : null, last = na && na.hist[0];
  return '<p class="pl-dash-na">&#129658; <b>Daily needs check:</b> ' + (last ? 'last saved ' + escHtml(new Date(last.at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })) + '. ' : 'symptoms, daily activities and ICD-10 codes in one summary. ') + '<button type="button" class="lnk" onclick="plTab(\'needs\');document.getElementById(\'pl-p-needs\').scrollIntoView({behavior:\'smooth\'})">' + (last ? 'Update it' : 'Take the check') + '</button></p>';
}
function plRenderToday() {
  var d0 = plLoad(), el = document.getElementById('pl-today'); if (!el) return;
  var tiles = '';
  var d = { p: d0.p.filter(function(p) { return (p.st || 'now') === 'now'; }), m: d0.m };
  if (!d.p.length) { el.innerHTML = tiles; return; }
  var today = new Date().toISOString().slice(0, 10), wk = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
  var tot = 0, dn = 0, late = 0, soon = 0;
  d.p.forEach(function(p) { p.s.forEach(function(x) { tot++; if (x.done) dn++; else if (x.due) { if (x.due < today) late++; else if (x.due <= wk) soon++; } }); });
  var pc = tot ? Math.round(dn * 100 / tot) : 0, next = plNextSteps(d).slice(0, 3);
  var up = d.m.filter(function(m) { return m.when && m.when.slice(0, 10) >= today; }).sort(function(a, b) { return a.when < b.when ? -1 : 1; })[0];
  var pills = 
    (up ? '<li>Coming up: ' + escHtml(up.t) + ', ' + escHtml(new Date(up.when).toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })) + '</li>' : '');
  el.innerHTML = '<div class="pl-dash"><div class="pl-dash-top"><div class="pl-ring" style="--p:' + pc + '" role="img" aria-label="' + pc + ' percent done"><span><b>' + pc + '%</b><small>done</small></span></div>' +
    '<div class="pl-dash-txt"><h3>' + (pc === 100 ? 'Everything is checked off' : pc >= 50 ? 'More than halfway there' : dn ? 'You are making progress' : 'Your plan is ready') + '</h3><p>' + dn + ' of ' + tot + ' steps done' + (d.p.length > 1 ? ' across ' + d.p.length + ' checklists' : '') + '</p>' + (pills ? '<ul class="pl-pills">' + pills + '</ul>' : '') + '</div></div>' +
    (next.length ? '<h4 class="pl-dash-h">Do next</h4><ul class="pl-next">' + next.map(function(n) {
      var late = n.s.due && n.s.due < today;
      return '<li><button type="button" class="pl-chk" aria-label="Mark done: ' + escHtml(n.s.t) + '" onclick="plToggle(\'' + n.p.id + '\',\'' + n.s.id + '\')"></button><span>' + plLink(n.s.h, n.s.t) + '<small>' + n.p.icon + ' ' + escHtml(n.p.t) + (n.s.due && !late ? ' &middot; <em>for ' + escHtml(plNice(n.s.due)) + '</em>' : '') + (n.s.who ? ' &middot; ' + escHtml(n.s.who) : '') + '</small></span></li>';
    }).join('') + '</ul>' : '<p class="pl-dash-done">Nice work. Tell me above if something new comes up.</p>') + naDashLine(d0) + '</div>' + tiles;
}
function plFut(d) { return !!d && d >= new Date().toISOString().slice(0, 10); }
function plNice(d) { try { return new Date(d + 'T12:00').toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }); } catch (e) { return d; } }
function plMon(d) { var x = new Date(d + 'T12:00'); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
function plWeek(d) {
  if (!d) return 'No date yet';
  var m = plMon(d), now = plMon(new Date().toISOString().slice(0, 10)), diff = Math.round((m - now) / 604800000);
  if (diff < 0) return 'This week';
  if (diff === 0) return 'This week';
  if (diff === 1) return 'Next week';
  return 'Week of ' + m.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
}
function plWeekSort(k) { if (k === 'This week') return -1; if (k === 'Next week') return 0; if (k === 'No date yet') return 1e13; if (k === 'Done') return 2e13; var m = k.match(/^Week of (.*)$/); return m ? new Date(m[1]).getTime() : 1e12; }
var plOpenId = '', plAll = {}, plGoalOpen = {}, plCardPos = {};

// ── TODAY: a short daily plan, a new thing to learn, a gentle check-in, and a garden that only grows ──
var TD_BOOST = [
  ['On giving yourself grace', 'A slow day is still a day you showed up. Rest is part of the plan.'],
  ['Asking for help is a skill', 'Naming one small thing someone could do for you makes it easier for them to say yes.'],
  ['Caregivers need breaks too', 'Even an hour off counts. Respite is care for the whole family.'],
  ['One call is enough for today', 'Big goals are made of small steps. Pick the easiest one.'],
  ['More than one feeling is normal', 'Hope, worry, love and tiredness can all live in the same day.'],
  ['Small wins add up', 'Every checked box is progress, even the tiny ones.'],
  ['You do not have to figure it all out', 'Your HD team and social worker are there to help carry the load.'],
  ['Write it down, then let it go', 'Putting a worry on your list frees up space in your head.'],
  ['Laughter is allowed', 'Joy and HD can share the same room. Make space for both.'],
  ['Your story matters', 'Sharing your experience can light the way for another Virginia family.']
];
function plTdLearn() {
  var L = [];
  document.querySelectorAll('details.rs').forEach(function(r) { var b = r.querySelector('summary b'); if (b) L.push({ k: 'Research in plain words', t: b.textContent.trim(), h: '#ev-research', c: '#DDF0EA' }); });
  document.querySelectorAll('article.guide[id^="g-"], details.guide[id^="g-"]').forEach(function(g) { var h = g.querySelector('h3'); if (h) L.push({ k: 'Guide', t: (h.firstChild && h.firstChild.textContent || h.textContent).trim(), h: '#' + g.id, c: '#F4E6D6' }); });
  try { (VIDEOS.stories || []).forEach(function(v) { L.push({ k: 'Family story', t: v[1], h: '#watch', c: '#F5E1EC' }); }); } catch (e) {}
  document.querySelectorAll('#rc-list .rc').forEach(function(r) { var b = r.querySelector('summary b'); if (b) L.push({ k: 'Recipe to try', t: b.textContent.trim(), h: '#' + r.id, c: '#E3F1E6' }); });
  return L;
}
function plDay(off) { var d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function plTdGet(d) { var t = d.td || {}; t.seeds = t.seeds || 0; t.act = t.act || {}; t.read = t.read || {}; t.mood = t.mood || {}; return t; }
function plTdMark(d) { var t = plTdGet(d), k = plDay(); t.act[k] = (t.act[k] || 0) + 1; d.td = t; }
function plSeed(n) { var d = plLoad(); d.td = plTdGet(d); d.td.seeds += n; plTdMark(d); plSave(d); try { plTdRender(); } catch (e) {} }
function plTdPick() {
  var k = plDay(), h = 0; for (var i = 0; i < k.length; i++) h = (h * 33 + k.charCodeAt(i)) >>> 0;
  var L = plTdLearn(), out = [], b = TD_BOOST[h % TD_BOOST.length];
  out.push({ id: 'boost-' + (h % TD_BOOST.length), k: 'Daily boost', t: b[0], p: b[1], h: '', c: '#FFF1C7' });
  if (L.length) { var a = L[h % L.length], c = L[(h * 7 + 3) % L.length]; out.push(Object.assign({ id: 'l-' + a.t }, a)); if (c !== a) out.push(Object.assign({ id: 'l-' + c.t }, c)); }
  return out;
}
function plTdRead(id, href) {
  var d = plLoad(); d.td = plTdGet(d); var k = plDay(); d.td.read[k] = d.td.read[k] || [];
  if (d.td.read[k].indexOf(id) < 0) { d.td.read[k].push(id); d.td.seeds += 1; plTdMark(d); plSave(d); svToast2('+1 seed for learning something new.'); }
  if (href) { if (/^https?:/.test(href)) window.open(href, '_blank', 'noopener'); else location.hash = href; } else plTdRender();
}
var TD_MOODS = [['good', '&#128522;', 'Good'], ['okay', '&#128528;', 'Okay'], ['tired', '&#128564;', 'Tired'], ['hard', '&#128532;', 'Hard day'], ['skip', '&#128566;', 'Rather not say']];
function plTdMood(m) {
  var d = plLoad(); d.td = plTdGet(d); var k = plDay(), first = !d.td.mood[k]; d.td.mood[k] = m; if (first) { d.td.seeds += 1; plTdMark(d); } plSave(d); plTdRender();
  svToast2(m === 'hard' ? 'Thank you for telling us. Be gentle with yourself today.' : m === 'tired' ? 'Noted. Rest counts too.' : 'Thanks for checking in.');
}
function plGardenSvg(n) {
  var slots = 12, beds = Math.floor(n / (slots * 3)), r = n - beds * slots * 3, cols = ['#E85D75', '#F2A541', '#7A5AC8', '#3FA7D6', '#F07FA9', '#F6C945'], g = '';
  for (var i = 0; i < slots; i++) {
    var lv = Math.max(0, Math.min(3, r - i * 3)), x = 20 + i * 40, c = cols[i % cols.length];
    g += '<g transform="translate(' + x + ',0)">';
    if (lv === 0) g += '<circle cx="0" cy="78" r="3" fill="#B59B7A"/>';
    if (lv >= 1) g += '<path d="M0 80 V' + (lv === 1 ? 66 : lv === 2 ? 54 : 46) + '" stroke="#4E9F5B" stroke-width="3" stroke-linecap="round"/><path d="M0 ' + (lv === 1 ? 70 : 62) + ' q-9 -3 -11 -11 q9 1 11 9" fill="#6FBF73"/>';
    if (lv >= 2) g += '<path d="M0 60 q9 -4 12 -12 q-10 1 -12 10" fill="#6FBF73"/>';
    if (lv >= 3) g += '<g transform="translate(0,40)"><circle r="6" cx="0" cy="-8" fill="' + c + '"/><circle r="6" cx="7" cy="0" fill="' + c + '"/><circle r="6" cx="0" cy="8" fill="' + c + '"/><circle r="6" cx="-7" cy="0" fill="' + c + '"/><circle r="4.5" fill="#FFE08A"/></g>';
    g += '</g>';
  }
  return { svg: '<svg viewBox="0 0 480 90" role="img" aria-label="Your garden: ' + n + ' seeds planted" preserveAspectRatio="xMidYMax meet"><rect x="0" y="80" width="480" height="10" rx="5" fill="#C9A97C"/>' + g + '</svg>', beds: beds };
}
function plTdRender() {
  var el = document.getElementById('pl-td'); if (!el) return;
  var d = plLoad(), t = plTdGet(d), k = plDay();
  // week strip (Mon to Sun), dots only fill, never break
  var now = new Date(), mon = new Date(now); mon.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  var week = '', names = ['M', 'T', 'W', 'T', 'F', 'S', 'S'], shown = 0;
  for (var i = 0; i < 7; i++) { var dd = new Date(mon); dd.setDate(mon.getDate() + i); var key = dd.getFullYear() + '-' + String(dd.getMonth() + 1).padStart(2, '0') + '-' + String(dd.getDate()).padStart(2, '0'); var on = !!t.act[key]; if (on) shown++; week += '<li class="' + (on ? 'on' : '') + (key === k ? ' today' : '') + '"><span aria-hidden="true">' + (on ? '&#10003;' : '') + '</span><small>' + names[i] + '</small></li>'; }
  var gd = plGardenSvg(t.seeds);
  // next step
  var nx = plNextSteps(d)[0];
  var step = nx ? '<div class="td-card"><span class="td-ic" style="background:#2A1747;color:#FFD45C" aria-hidden="true">&#10003;</span><div><b>Your next step</b><p>' + plLink(nx.s.h, nx.s.t) + '</p><small>' + nx.p.icon + ' ' + escHtml(nx.p.t) + '</small></div><button type="button" class="pl-chk" aria-label="Mark done: ' + escHtml(nx.s.t) + '" onclick="plCardTick(\'' + nx.p.id + '\',\'' + nx.s.id + '\',this);setTimeout(plTdRender,500)"></button></div>'
    : (function() { var pr = meGet(), sg = pr ? meSuggest(pr) : null, gid = sg && sg.goals.concat(sg.extra).filter(function(g) { return !sg.done[g]; })[0], t = gid && appTpl(gid);
      return t ? '<div class="td-card"><span class="td-ic" style="background:#FFF1C7" aria-hidden="true">' + t.icon + '</span><div><b>A good place to start: ' + escHtml(t.t) + '</b><p>' + escHtml(t.why || '') + '</p></div><div class="td-two"><button type="button" class="btn-plum" onclick="plAddTemplate(\'' + gid + '\',\'now\');meRenderAll()">Start</button><button type="button" class="lnk" onclick="switchTab(\'plan\',null);plTab(\'add\')">See all goals</button></div></div>'
        : '<div class="td-card"><span class="td-ic" style="background:#FFF1C7" aria-hidden="true">&#127793;</span><div><b>Pick a goal to work on</b><p>Start with one of the 20 big goals after an HD diagnosis.</p></div><button type="button" class="btn-plum" onclick="switchTab(\'plan\',null);plTab(\'add\')">See goals</button></div>'; })();
  var mood = t.mood[k];
  var check = '<div class="td-card td-mood"><span class="td-ic" style="background:#F5E1EC" aria-hidden="true">&#128172;</span><div><b>How are you today?</b><p class="pl-muted" style="margin:0">Private to you. Skip it any time.</p><div class="td-moods" role="group" aria-label="How are you today">' + TD_MOODS.map(function(m) { return '<button type="button" aria-pressed="' + (mood === m[0]) + '" onclick="plTdMood(\'' + m[0] + '\')"><span aria-hidden="true">' + m[1] + '</span>' + m[2] + '</button>'; }).join('') + '</div>' +
    (mood === 'hard' ? '<p class="td-hard">Hard days happen. Would one of these help? <a href="#caregivers">Caregiver support</a> &middot; <a href="#g-groups">Talk with others</a> &middot; In crisis, call or text <a href="tel:988">988</a>.</p>' : '') + '</div></div>';
  var learn = plTdPick(), read = t.read[k] || [];
  var cards = learn.map(function(c) { var r = read.indexOf(c.id) > -1; return '<article class="td-learn"><div class="td-art" style="background:' + c.c + '"><span class="td-aic" aria-hidden="true">' + ({ 'Daily boost': '&#9728;&#65039;', 'Research in plain words': '&#128300;', 'Guide': '&#128216;', 'Family story': '&#127916;', 'Recipe to try': '&#129379;' }[c.k] || '&#10024;') + '</span><span class="td-tag">' + (r ? '&#10003; ' : '') + escHtml(c.k) + '</span></div><div class="td-lt"><h4>' + escHtml(c.t) + '</h4>' + (c.p ? '<p>' + escHtml(c.p) + '</p>' : '') + '<button type="button" class="' + (r ? 'lnk' : 'btn-line') + '" onclick="plTdRead(\'' + escHtml(c.id).replace(/'/g, '') + '\',\'' + (c.h || '') + '\')">' + (c.h ? (r ? 'Open again' : 'Read it') : (r ? 'Got it' : 'Got it, +1 seed')) + '</button></div></article>'; }).join('');
  var nowCount = d.p.filter(function(p) { return (p.st || 'now') === 'now'; }).length, doneCount = d.p.filter(function(p) { return p.st === 'done'; }).length;
  var helpers = '<div class="td-card"><span class="td-ic" style="background:#DCEAF7" aria-hidden="true">&#129309;</span><div><b>Goals are easier with a helper</b><p>Share a goal with a family member or friend so they can help with a step.</p></div><button type="button" class="btn-line" onclick="plTab(\'team\')">Invite a helper</button></div>';
  el.innerHTML = '<div class="td-top"><div class="td-garden"><div class="td-gh"><b>Your garden</b><span><b>' + t.seeds + '</b> seeds planted' + (gd.beds ? ' &middot; ' + gd.beds + ' full garden bed' + (gd.beds > 1 ? 's' : '') : '') + '</span></div>' + gd.svg + '<p class="pl-muted">Every step, check-in and thing you learn plants a seed. Your garden never shrinks.</p></div>' +
    '<div class="td-week"><b>This week</b><ul aria-label="Days you used My HD Plan this week">' + week + '</ul><p class="pl-muted">' + (shown ? 'You showed up ' + shown + ' day' + (shown > 1 ? 's' : '') + ' this week.' : 'Any day you check in, a dot fills in.') + ' Missed days never erase anything.</p></div></div>' +
    '<h3 class="td-h">Today&rsquo;s plan</h3><div class="td-plan">' + step + check + '</div>' +
    '<div class="td-hrow"><h3 class="td-h">New for you today</h3><span class="pl-muted">New cards tomorrow</span></div><div class="td-row">' + cards + '</div>' +
    '<h3 class="td-h">Your progress</h3><div class="td-stats"><button type="button" class="td-stat" onclick="plStageSet(\'now\')"><b>' + nowCount + '</b><span>goals in progress</span></button><button type="button" class="td-stat" onclick="plStageSet(\'done\')"><b>' + doneCount + '</b><span>goals accomplished</span></button><button type="button" class="td-stat" onclick="plTab(\'add\')"><b>' + PL_TPL.filter(function(x) { return x.big && d.p.some(function(p) { return p.src === x.id; }); }).length + ' of 20</b><span>big goals started</span></button></div>' + helpers;
}
// ── GOAL CARDS: one card per goal, check tasks off right on the card, swipe (phone) or use arrows (computer) ──
function plCardsHtml(list, stg) {
  if (!list.length) return '';
  var n = list.length;
  var cards = list.map(function(p, i) {
    var pr = plProgress(p), open = p.s.filter(function(x) { return !x.done; }), dn = p.s.length - open.length;
    var tasks = open.slice(0, 4).map(function(x) { return '<li><button type="button" class="pl-chk" aria-pressed="false" aria-label="Mark done: ' + escHtml(x.t) + '" onclick="plCardTick(\'' + p.id + '\',\'' + x.id + '\',this)"></button><span>' + plLink(x.h, x.t) + (plFut(x.due) ? '<small>For ' + escHtml(plNice(x.due)) + '</small>' : '') + '</span></li>'; }).join('');
    return '<article class="pl-card' + (plOpenId === p.id ? ' sel' : '') + '" data-id="' + p.id + '" aria-roledescription="slide" aria-label="Goal ' + (i + 1) + ' of ' + n + ': ' + escHtml(p.t) + '">' +
      '<header><span class="pl-card-ic" aria-hidden="true">' + p.icon + '</span><div>' + (p.f ? '<span class="pl-for">' + escHtml(p.f) + '</span>' : '') + '<h3>' + escHtml(p.t) + '</h3></div></header>' +
      '<div class="pl-card-prog"><span class="pl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pr[2] + '" aria-label="Progress"><i style="width:' + pr[2] + '%"></i></span><small>' + dn + ' of ' + p.s.length + ' steps done</small></div>' +
      (open.length ? '<ul class="pl-card-tasks">' + tasks + '</ul>' + (open.length > 4 ? '<p class="pl-card-more">' + (open.length - 4) + ' more step' + (open.length - 4 > 1 ? 's' : '') + ' after these</p>' : '')
        : '<div class="pl-card-fin"><b>Every step is done.</b><button type="button" class="btn-plum" onclick="plSetStage(\'' + p.id + '\',\'done\')">Mark accomplished</button></div>') +
      '<footer><button type="button" class="btn-line" onclick="plCardOpen(\'' + p.id + '\')">' + (plOpenId === p.id ? 'Close details' : 'Open goal') + '</button>' + (stg === 'later' ? '<button type="button" class="lnk" onclick="plSetStage(\'' + p.id + '\',\'now\')">Start working on it</button>' : '') + '</footer></article>';
  }).join('');
  var dots = n > 1 ? '<div class="pl-dots" aria-hidden="true">' + list.map(function(p, i) { return '<span' + (i === 0 ? ' class="on"' : '') + '></span>'; }).join('') + '</div>' : '';
  return '<div class="pl-cards-wrap">' + (n > 1 ? '<div class="pl-cards-nav"><span class="pl-cards-pos" aria-live="polite">Goal <b id="pl-cards-i">1</b> of ' + n + '</span><span class="pl-cards-arrows"><button type="button" class="pl-arrow" aria-label="Previous goal" onclick="plCardGo(-1)">&#8249;</button><button type="button" class="pl-arrow" aria-label="Next goal" onclick="plCardGo(1)">&#8250;</button></span></div>' : '') +
    '<div class="pl-cards" id="pl-cards" role="region" aria-roledescription="carousel" aria-label="Your goals" tabindex="0">' + cards + '</div>' + dots + (n > 1 ? '<p class="pl-swipe-hint">Swipe to see your other goals</p>' : '') + '</div>';
}
function plCardsWire(stg) {
  var sc = document.getElementById('pl-cards'); if (!sc) return;
  if (plCardPos[stg]) sc.scrollLeft = plCardPos[stg];
  var upd = function() {
    plCardPos[stg] = sc.scrollLeft;
    var cards = sc.querySelectorAll('.pl-card'), best = 0, bd = 1e9, mid = sc.scrollLeft + 8;
    cards.forEach(function(c, i) { var d = Math.abs(c.offsetLeft - sc.offsetLeft - mid); if (d < bd) { bd = d; best = i; } });
    if (sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 4) best = cards.length - 1;
    var b = document.getElementById('pl-cards-i'); if (b) b.textContent = best + 1;
    document.querySelectorAll('.pl-dots span').forEach(function(s, i) { s.classList.toggle('on', i === best); });
  };
  sc.addEventListener('scroll', function() { clearTimeout(sc._t); sc._t = setTimeout(upd, 60); }, { passive: true });
  sc.addEventListener('keydown', function(e) { if (e.key === 'ArrowRight') { e.preventDefault(); plCardGo(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); plCardGo(-1); } });
  upd();
}
function plCardGo(dir) {
  var sc = document.getElementById('pl-cards'); if (!sc) return; var c = sc.querySelector('.pl-card'); if (!c) return;
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  sc.scrollBy({ left: dir * (c.offsetWidth + 14), behavior: rm ? 'auto' : 'smooth' });
}
function plCardOpen(id) {
  plOpenId = plOpenId === id ? '' : id; plRender();
  if (plOpenId) setTimeout(function() { var d = document.querySelector('#pl-projects .pl-proj[data-id="' + id + '"]'); if (d) d.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
}
function plCardTick(pid, sid, btn) {
  if (btn) { btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true'); try { sparkle(btn); } catch (e) {} }
  setTimeout(function() { plToggle(pid, sid); }, 350);
}
// ── GOAL STAGES: working on now, up next, accomplished (kept forever with their notes) ──
var PL_STAGES = [['col', 'Saved'], ['now', 'Working on now'], ['later', 'Up next'], ['done', 'Accomplished']];
function plStageGet() { try { return localStorage.getItem('hdva_plan_stage') || 'now'; } catch (e) { return 'now'; } }
function plStageSet(st) { try { localStorage.setItem('hdva_plan_stage', st); } catch (e) {} plTab('projects'); plRender(); var el = document.getElementById('pl-stagebar'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
function plColCount(d) { var n = (d.sv || []).length; try { n += (pkLoad().i || []).length; } catch (e) {} return n; }
function plStageCount(d, st) { if (st === 'col') return plColCount(d); return d.p.filter(function(p) { return (p.st || 'now') === st; }).length; }
function plStageTiles(d) {
  var col = 0; try { col = (d.sv || []).length + ((pkLoad().i || []).length); } catch (e) {}
  if (!d.p.length && !col) return '';
  var t = function(n, lbl, on) { return '<button type="button" class="pl-tile" onclick="' + on + '"><b>' + n + '</b><span>' + lbl + '</span></button>'; };
  return '<div class="pl-tiles" role="group" aria-label="My HD Plan at a glance">' + t(plStageCount(d, 'now'), 'working on now', "plStageSet('now')") + t(plStageCount(d, 'later'), 'up next', "plStageSet('later')") + t(plStageCount(d, 'done'), 'accomplished', "plStageSet('done')") + t(col, 'saved', "plOpenCollection()") + '</div>';
}
function plOpenCollection() { plStageSet('col'); }
function plSetStage(pid, st) {
  var d = plLoad(), p = plFind(d, pid); if (!p) return;
  p.st = st; if (st === 'done') { p.doneAt = Date.now(); d.td = plTdGet(d); d.td.seeds += 5; plTdMark(d); } else delete p.doneAt;
  p.log = p.log || []; p.log.unshift({ at: Date.now(), t: st === 'done' ? 'Marked accomplished' : st === 'later' ? 'Moved to up next' : 'Moved to working on now' });
  plSave(d); plOpenId = ''; plRender();
  var m = document.getElementById('pl-stage-msg'); if (m) m.textContent = st === 'done' ? '"' + p.t + '" is in Accomplished. Everything about it is saved there.' : st === 'later' ? '"' + p.t + '" moved to Up next.' : '"' + p.t + '" moved to Working on now.';
}
function plAddStepTo(pid, txt, g) { txt = String(txt || '').trim(); if (!txt) return; var d = plLoad(), p = plFind(d, pid); if (!p) return; p.s.push({ id: plId(), t: txt.slice(0, 200), h: '', g: g || '', done: false, due: '', who: '' }); plGoalOpen[pid + '|' + (g || 'Other steps')] = true; plSave(d); plRender(); }
function plAddGoal(pid) {
  var i = document.getElementById('pl-goal-' + pid), g = i.value.trim(); if (!g) { i.focus(); return; }
  var s = window.prompt('First step for "' + g + '"?', ''); if (!s) return;
  var d = plLoad(), p = plFind(d, pid); if (!p) return;
  p.s.forEach(function(x) { if (!x.g) x.g = 'Other steps'; });
  p.s.push({ id: plId(), t: s.slice(0, 200), h: '', g: g.slice(0, 40), done: false, due: '', who: '' }); p.view = 'goals'; plGoalOpen[pid + '|' + g.slice(0, 40)] = true; plSave(d); plRender();
}
function plAcc(el) { if (el.open) { plOpenId = el.getAttribute('data-id'); document.querySelectorAll('#pl-projects .pl-proj[open]').forEach(function(o) { if (o !== el) o.open = false; }); } else if (plOpenId === el.getAttribute('data-id')) plOpenId = ''; }
function plSetFor(f) { try { localStorage.setItem('hdva_plan_for', f); } catch (e) {} plRender(); }
function plView(pid, v) { var d = plLoad(), p = plFind(d, pid); if (!p) return; p.view = v; plSave(d); plRender(); }
function plProj(pid, f, v) { var d = plLoad(), p = plFind(d, pid); if (!p) return; p[f] = String(v).trim().slice(0, f === 'pn' ? 4000 : 120); plSave(d); plRenderToday(); }
function plRender() {
  try { plTdRender(); } catch (e) {}
  var d = plLoad(), el = document.getElementById('pl-projects'); if (!el) return;
  try { var r = localStorage.getItem(PL_ROLE); var h = document.getElementById('pl-hello');  } catch (e) {}
  plRenderToday(); plSvRender();
  var stg0 = plStageGet();
  if (!d.p.length && !(stg0 === 'col' || plColCount(d))) {
    el.innerHTML = '<div class="pl-empty"><p><b>Start with one thing.</b> See the 20 big goals after an HD diagnosis, made for Virginia families, and pick one.</p><div class="pl-row" style="justify-content:center"><button type="button" class="btn-plum" onclick="plTab(\'add\')">See the 20 big goals</button><button type="button" class="btn-line" onclick="plTab(\'needs\')">Take the daily needs check</button></div></div>';
  } else {
    var people = []; d.p.forEach(function(p) { var f = p.f || 'Me'; if (people.indexOf(f) < 0) people.push(f); });
    var cur = ''; try { cur = localStorage.getItem('hdva_plan_for') || ''; } catch (e) {} if (cur && people.indexOf(cur) < 0) cur = '';
    var chips = people.length > 1 ? '<div class="pl-people" role="group" aria-label="Whose plans to show"><span class="pl-muted">Show:</span>' + [['', 'Everyone']].concat(people.map(function(x) { return [x, x]; })).map(function(c) { var n = c[0] ? d.p.filter(function(p) { return (p.f || 'Me') === c[0]; }).length : d.p.length; return '<button type="button" aria-pressed="' + (cur === c[0]) + '" onclick="plSetFor(\'' + c[0].replace(/'/g, "\\'") + '\')">' + escHtml(c[1]) + ' <small>' + n + '</small></button>'; }).join('') + '</div>' : '';
    var stg = plStageGet(), cnt = {}; PL_STAGES.forEach(function(x) { cnt[x[0]] = plStageCount(d, x[0]); });
    var bar = '<div class="pl-stagebar" id="pl-stagebar" role="group" aria-label="Which goals to show">' + PL_STAGES.map(function(x) { return '<button type="button" aria-pressed="' + (stg === x[0]) + '" onclick="plStageSet(\'' + x[0] + '\')">' + x[1] + ' <small>' + cnt[x[0]] + '</small></button>'; }).join('') + '</div><p class="pl-muted" id="pl-stage-msg" role="status"></p>';
    var list = d.p.filter(function(p) { return (p.st || 'now') === stg && (!cur || (p.f || 'Me') === cur); });
    if (stg === 'done') list.sort(function(a, b) { return (b.doneAt || 0) - (a.doneAt || 0); });
    var emptyMsg = { now: 'Nothing in progress. Pick something from Up next, your collection, or <button type="button" class="lnk" onclick="plTab(\'add\')">a ready-made checklist</button>.', later: 'Nothing waiting. When you save a goal for later, it lands here.', done: 'When you finish a goal, tap <b>Mark accomplished</b>. It moves here with all its steps and notes, so you never lose what you learned.' };
    if (stg === 'col') { el.innerHTML = bar + plSvHtml(true); plRenderMeetings(); return; }
    var tip = stg === 'now' && list.length > 3 ? '<p class="pl-tip">Tip: working on 3 goals or fewer at a time feels easier. You can move some to Up next.</p>' : '';
    var projHtml = function(p) {
      var pr = plProgress(p), view = p.view || (p.s.some(function(s) { return s.g; }) ? 'goals' : 'list');
      var stepHtml = function(s) {
        return '<li class="' + (s.done ? 'done' : '') + '"><button type="button" class="pl-chk' + (s.done ? ' on' : '') + '" aria-pressed="' + s.done + '" aria-label="' + (s.done ? 'Done: ' : 'Mark done: ') + escHtml(s.t) + '" onclick="plToggle(\'' + p.id + '\',\'' + s.id + '\')"></button>' +
          '<div class="pl-st"><span>' + plLink(s.h, s.t) + '</span>' + (s.due || s.who ? '<small class="pl-sm">' + (plFut(s.due) ? 'For ' + escHtml(plNice(s.due)) : '') + (plFut(s.due) && s.who ? ' &middot; ' : '') + (s.who ? escHtml(s.who) : '') + '</small>' : '') +
          '<button type="button" class="pl-more" aria-expanded="false" onclick="var m=this.nextElementSibling;m.hidden=!m.hidden;this.setAttribute(\'aria-expanded\',String(!m.hidden))">' + (s.due || s.who ? 'Change' : 'Add a date or helper') + '</button><div class="pl-meta" hidden><label>Plan for (optional)<input type="date" value="' + escHtml(s.due) + '" onchange="plEdit(\'' + p.id + '\',\'' + s.id + '\',\'due\',this.value);plRender()"></label><label>Who<input value="' + escHtml(s.who) + '" placeholder="Me" onchange="plEdit(\'' + p.id + '\',\'' + s.id + '\',\'who\',this.value);plRender()"></label><button type="button" class="lnk" onclick="plDelStep(\'' + p.id + '\',\'' + s.id + '\')" aria-label="Remove step: ' + escHtml(s.t) + '">Remove</button></div></div></li>';
      };
      var groups = [], idx = {}, keyOf = function(s) {
        if (view === 'person') return s.who || 'Not assigned yet';
        if (view === 'week') return s.done ? 'Done' : plWeek(s.due);
        if (view === 'topic') return s.g || 'Other';
        return '';
      };
      p.s.forEach(function(s) { var k = keyOf(s); if (!(k in idx)) { idx[k] = groups.length; groups.push([k, []]); } groups[idx[k]][1].push(s); });
      if (view === 'week') groups.sort(function(a, b) { return plWeekSort(a[0]) - plWeekSort(b[0]); });
      var open = p.s.filter(function(s) { return !s.done; }), done = p.s.filter(function(s) { return s.done; });
      var all = !!plAll[p.id], body;
      if (view === 'goals') {
        var gl = [], gi = {}; p.s.forEach(function(s) { var k = s.g || 'Other steps'; if (!(k in gi)) { gi[k] = gl.length; gl.push([k, []]); } gl[gi[k]][1].push(s); });
        body = '<div class="pl-goals">' + gl.map(function(g, n) {
          var o = g[1].filter(function(s) { return !s.done; }), dn = g[1].length - o.length, pc = Math.round(dn * 100 / g[1].length), key = p.id + '|' + g[0], ga = !!plAll[key];
          var isOpen = plGoalOpen[key] !== undefined ? plGoalOpen[key] : (o.length > 0 && gl.slice(0, n).every(function(x) { return x[1].every(function(s) { return s.done; }); }));
          return '<details class="pl-goal"' + (isOpen ? ' open' : '') + ' ontoggle="plGoalOpen[\'' + escHtml(key).replace(/'/g, '') + '\']=this.open"><summary><span class="pl-gt"><b>' + escHtml(g[0]) + '</b><small>' + (o.length ? dn + ' of ' + g[1].length + ' done' : 'All done') + '</small></span><span class="pl-gbar" aria-hidden="true"><i style="width:' + pc + '%"></i></span></summary>' +
            (o.length ? '<ul class="pl-steps">' + (ga ? o : o.slice(0, 3)).map(stepHtml).join('') + '</ul>' + (o.length > 3 ? '<button type="button" class="pl-showall" onclick="plAll[\'' + escHtml(key).replace(/'/g, '') + '\']=' + (ga ? 'false' : 'true') + ';plRender()">' + (ga ? 'Show only the next 3' : 'Show all ' + o.length + ' open steps') + '</button>' : '') : '') +
            (dn ? '<details class="pl-done"><summary>' + dn + ' done</summary><ul class="pl-steps">' + g[1].filter(function(s) { return s.done; }).map(stepHtml).join('') + '</ul></details>' : '') +
            '<div class="pl-row pl-gadd"><input aria-label="Add a step to ' + escHtml(g[0]) + '" placeholder="Add a step to this goal" onkeydown="if(event.key===\'Enter\'){event.preventDefault();plAddStepTo(\'' + p.id + '\',this.value,\'' + escHtml(g[0] === 'Other steps' ? '' : g[0]).replace(/'/g, '') + '\')}"></div></details>';
        }).join('') + '</div><div class="pl-row pl-addgoal"><input id="pl-goal-' + p.id + '" aria-label="New goal name" placeholder="Add a new goal, for example: Equipment"><button type="button" class="btn-line" onclick="plAddGoal(\'' + p.id + '\')">Add goal</button></div>';
      } else if (view === 'list') {
        var shown = all ? open : open.slice(0, 3);
        body = open.length ? '<ul class="pl-steps">' + shown.map(stepHtml).join('') + '</ul>' + (open.length > 3 ? '<button type="button" class="pl-showall" onclick="plAll[\'' + p.id + '\']=' + (all ? 'false' : 'true') + ';plRender()">' + (all ? 'Show only the next 3' : 'Show all ' + open.length + ' open steps') + '</button>' : '') : '<p class="pl-alldone">Every step is done.</p>';
      } else {
        body = groups.map(function(g) { var o = g[1].filter(function(s) { return !s.done; }); if (!o.length) return ''; return '<h4 class="pl-gh">' + escHtml(g[0]) + '<small>' + o.length + ' to do</small></h4><ul class="pl-steps">' + o.map(stepHtml).join('') + '</ul>'; }).join('') || '<p class="pl-alldone">Every step is done.</p>';
      }
      if (done.length && view !== 'goals') body += '<details class="pl-done"><summary>' + done.length + ' done</summary><ul class="pl-steps">' + done.map(stepHtml).join('') + '</ul></details>';
      var views = (p.s.some(function(s) { return s.g; }) ? [['goals', 'By goal']] : []).concat([['list', 'Next steps'], ['week', 'By week'], ['person', 'By person']]);
      var nextUp = open[0];
      return '<details class="pl-proj" data-id="' + p.id + '"' + (plOpenId === p.id ? ' open' : '') + ' ontoggle="plAcc(this)"><summary><span class="pl-ico" aria-hidden="true">' + p.icon + '</span><span class="pl-pt">' + (p.f ? '<span class="pl-for">' + escHtml(p.f) + '</span>' : '') + '<b>' + escHtml(p.t) + '</b><span class="pl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pr[2] + '" aria-label="Progress"><i style="width:' + pr[2] + '%"></i></span><small>' + ((p.st || 'now') === 'done' ? '&#10003; Accomplished' + (p.doneAt ? ' ' + escHtml(new Date(p.doneAt).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })) : '') + ' &middot; ' : '') + pr[0] + ' of ' + pr[1] + ' done' + (nextUp && (p.st || 'now') !== 'done' ? ' &middot; Next: ' + escHtml(nextUp.t.length > 60 ? nextUp.t.slice(0, 58) + '...' : nextUp.t) : '') + '</small></span></summary>' +
        (p.chk ? '<p class="pl-chkline"><b>Next check-in:</b> ' + escHtml(p.chk) + '</p>' : '') + body +
        ((p.st || 'now') !== 'done' && p.s.length && !open.length ? '<div class="pl-fin"><b>Every step is done.</b> Mark this goal accomplished? It stays saved with all its notes.<button type="button" class="btn-plum" onclick="plSetStage(\'' + p.id + '\',\'done\')">Mark accomplished</button></div>' : '') +
        '<div class="pl-acts pl-stage-acts">' + ((p.st || 'now') === 'done'
          ? '<button type="button" class="btn-line" onclick="plSetStage(\'' + p.id + '\',\'now\')">Reopen this goal</button>'
          : '<button type="button" class="btn-plum" onclick="plAskAbout(\'' + p.id + '\')">Got news? Tell me</button>' + ((p.st || 'now') === 'later' ? '<button type="button" class="btn-line" onclick="plSetStage(\'' + p.id + '\',\'now\')">Start working on it</button>' : '<button type="button" class="btn-line" onclick="plSetStage(\'' + p.id + '\',\'later\')">Move to up next</button>') + (open.length ? '<button type="button" class="lnk" onclick="plSetStage(\'' + p.id + '\',\'done\')">Mark accomplished</button>' : '')) + '</div>' +
        '<details class="pl-tools"><summary>More options</summary>' +
          '<div class="pl-views" role="group" aria-label="Show steps">' + views.map(function(v) { return '<button type="button" aria-pressed="' + (view === v[0]) + '" onclick="plView(\'' + p.id + '\',\'' + v[0] + '\')">' + v[1] + '</button>'; }).join('') + '</div>' +
          '<div class="pl-row pl-addrow"><input id="pl-add-' + p.id + '" aria-label="Add a step to ' + escHtml(p.t) + '" placeholder="Add a step" onkeydown="if(event.key===\'Enter\'){event.preventDefault();plAddStep(\'' + p.id + '\')}"><button type="button" class="btn-line" onclick="plAddStep(\'' + p.id + '\')">Add</button></div>' +
          '<label>Whose plan is this?<input value="' + escHtml(p.f || '') + '" placeholder="Me" onchange="plProj(\'' + p.id + '\',\'f\',this.value);plRender()"></label><label>Next check-in<input value="' + escHtml(p.chk || '') + '" placeholder="Tuesday, Dec 15 at 1 pm" onchange="plProj(\'' + p.id + '\',\'chk\',this.value);plRender()"></label><label>Private notes (only on this device, never shared)<textarea rows="3" onchange="plProj(\'' + p.id + '\',\'pn\',this.value)">' + escHtml(p.pn || '') + '</textarea></label>' +
          (p.log && p.log.length ? '<details class="pl-log"><summary>Update history (' + p.log.length + ')</summary><ul>' + p.log.slice(0, 10).map(function(l) { return '<li><small>' + escHtml(new Date(l.at).toLocaleDateString([], { month: 'short', day: 'numeric' })) + '</small> ' + escHtml(l.t) + '</li>'; }).join('') + '</ul></details>' : '') +
          '<div class="pl-row"><button type="button" class="btn-line" onclick="plShare(\'' + p.id + '\')">Share with a helper</button><button type="button" class="lnk" onclick="plDelProject(\'' + p.id + '\')">Remove project</button></div>' +
        '</details></details>';
    };
    el.innerHTML = bar + chips + (list.length ? '' : '<p class="pl-stage-empty">' + emptyMsg[stg] + '</p>') + (stg === 'done' ? list.map(projHtml).join('') : tip + plCardsHtml(list, stg) + list.filter(function(p) { return p.id === plOpenId; }).map(projHtml).join(''));
    plCardsWire(stg);
  }
  plRenderMeetings();
}
function plRenderAdd() {
  var role = ''; try { role = localStorage.getItem(PL_ROLE) || ''; } catch (e) {}
  document.getElementById('pl-roles').innerHTML = '<span class="pl-muted">I am:</span>' + PL_ROLES.map(function(r) { return '<button type="button" class="pl-role' + (role === r[0] ? ' on' : '') + '" aria-pressed="' + (role === r[0]) + '" onclick="plSetRole(\'' + r[0] + '\')">' + r[1] + '</button>'; }).join('');
  var d = plLoad(), have = {}; d.p.forEach(function(p) { if (p.src) have[p.src] = 1; });
  var kit = document.getElementById('pl-kit'); if (kit) kit.innerHTML = plKitHtml();
  var list = PL_TPL.filter(function(t) { return !t.big; }).sort(function(a, b) { return (role && b.for.indexOf(role) > -1 ? 1 : 0) - (role && a.for.indexOf(role) > -1 ? 1 : 0); });
  document.getElementById('pl-tpls').innerHTML = list.map(function(tp) {
    var fit = role && tp.for.indexOf(role) > -1;
    return '<button type="button" class="pl-tpl' + (fit ? ' fit' : '') + '" onclick="plAddTemplate(\'' + tp.id + '\')"' + (have[tp.id] ? ' aria-describedby="pl-have"' : '') + '><span aria-hidden="true">' + tp.icon + '</span><b>' + escHtml(tp.t) + '</b><small>' + (have[tp.id] ? 'In your plan' : tp.s.length + ' steps' + (fit ? ' &middot; suggested for you' : '')) + '</small></button>';
  }).join('');
}
function plSetRole(r) { try { localStorage.setItem(PL_ROLE, r); } catch (e) {} plCloudQueue(); plRenderAdd(); }
// ── CARE CONTACTS: a medical contact sheet people can print or share (sections modeled on a real caregiver's sheet) ──
var CT_GROUPS = [
  ['main', 'Emergency and main contacts', 'Who to call first, and who can speak for the person.', ['Emergency contact', 'Main caregiver', 'Health care agent (power of attorney)']],
  ['hd', 'HD clinic team', 'The HD specialty clinic or Center of Excellence team.', ['HD doctor (neurologist)', 'Nurse navigator', 'HD social worker', 'Psychiatrist or psychologist', 'Speech therapist', 'Occupational therapist', 'Genetic counselor', 'Clinic main line']],
  ['doc', 'Primary care and other doctors', '', ['Primary care doctor', 'Neurologist', 'Dentist', 'Eye doctor', 'Other specialist']],
  ['home', 'Therapy and care at home', '', ['Physical therapy', 'Home health agency', 'In-home care aide', 'Adult day program', 'Massage or music therapy']],
  ['rx', 'Pharmacy and equipment', '', ['Pharmacy', 'Specialty pharmacy', 'Medical equipment supplier']],
  ['va', 'VA (for veterans)', 'Skip this if the person is not a veteran.', ['Home Based Primary Care', 'VA social worker', 'Caregiver Support Program', 'Veteran Directed Care', 'Community Care office', 'Patient advocate', 'VA pharmacy', 'Prosthetics']],
  ['ben', 'Benefits, insurance and advocates', 'Plan names and phone numbers. Keep member and Social Security numbers off copies you share.', ['Health insurance', 'Medicaid care coordinator', 'Veterans service officer (VSO)', 'Social Security office', 'Elder law attorney']],
  ['web', 'Patient portals and websites', 'Web addresses only. Never write passwords here; keep them in a password manager.', ['Patient portal', 'Insurance website']],
  ['past', 'Past providers', 'Doctors you used to see. Helpful when records need to be sent.', ['Former doctor', 'Former therapist']]
];
var plCtEdit = null, plCtShared = null;
function plCtGet(d) { d = d || plLoad(); var c = d.ct; if (!c || !Array.isArray(c.c)) c = { who: '', c: [] }; return c; }
function plCtTel(n) { var x = String(n || '').replace(/[^0-9+]/g, ''); return x.length >= 7 ? x : ''; }
var CT_SECRET = /\b(pass ?word|passcode|pw|pin|ssn|social security (number|#)|routing|account (number|#))\s*[:#=]/i;
function plCtLines(r, links) {
  var out = [], ph = function(lbl, v) { if (!v) return; var t = plCtTel(v); out.push('<div class="ct-line">' + lbl + (links && t ? '<a href="tel:' + escHtml(t) + '">' + escHtml(v) + '</a>' : escHtml(v)) + '</div>'); };
  ph('', r.ph); ph('Cell: ', r.cell); if (r.fax) out.push('<div class="ct-line">Fax: ' + escHtml(r.fax) + '</div>');
  if (r.em) out.push('<div class="ct-line">' + (links ? '<a href="mailto:' + escHtml(r.em) + '">' + escHtml(r.em) + '</a>' : escHtml(r.em)) + '</div>');
  if (r.web) { var u = /^https?:/i.test(r.web) ? r.web : 'https://' + r.web; out.push('<div class="ct-line">' + (links ? '<a href="' + escHtml(u) + '" target="_blank" rel="noopener">' + escHtml(r.web) + '</a>' : escHtml(r.web)) + '</div>'); }
  if (r.addr) out.push('<div class="ct-line">' + escHtml(r.addr) + (links ? ' <a href="https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(r.addr) + '" target="_blank" rel="noopener">Directions</a>' : '') + '</div>');
  if (r.note) out.push('<div class="ct-line"><i>' + escHtml(r.note) + '</i></div>');
  return out.join('');
}
function plCtForm(g, r) {
  r = r || {}; var f = function(k, lbl, type, ph) { return '<label>' + lbl + '<input data-k="' + k + '" type="' + (type || 'text') + '" value="' + escHtml(r[k] || '') + '"' + (ph ? ' placeholder="' + ph + '"' : '') + '></label>'; };
  return '<div class="ct-form" data-g="' + g + '" data-id="' + escHtml(r.id || '') + '">' + f('role', 'Role') + f('name', 'Name') +
    '<div class="ct-2">' + f('ph', 'Phone', 'tel', '(804) 555-0100 ext 123') + f('cell', 'Cell', 'tel') + '</div><div class="ct-2">' + f('em', 'Email', 'email') + f('fax', 'Fax', 'tel') + '</div>' +
    f('web', 'Website or portal address', 'url') + f('addr', 'Address') + '<label>Notes<textarea data-k="note" rows="2" placeholder="Best times to call, who to ask for, referral numbers">' + escHtml(r.note || '') + '</textarea></label>' +
    '<p class="ct-warn" hidden></p><div class="pl-row"><button type="button" class="btn-plum" onclick="plCtSave(this)">Save</button><button type="button" class="btn-line" onclick="plCtEdit=null;plCtRender()">Cancel</button>' + (r.id ? '<button type="button" class="lnk" onclick="plCtDel(\'' + r.id + '\')">Remove</button>' : '') + '</div></div>';
}
var CT_KEY = [['main', 'Emergency contact'], ['hd', 'HD doctor (neurologist)'], ['hd', 'Nurse navigator'], ['hd', 'HD social worker'], ['doc', 'Primary care doctor'], ['rx', 'Pharmacy'], ['hd', 'Speech therapist'], ['ben', 'Health insurance']];
function plCtKeyHtml(c) {
  var roles = c.c.map(function(r) { return (r.role || '').toLowerCase(); }), n = 0;
  var chips = CT_KEY.map(function(k) { var on = roles.indexOf(k[1].toLowerCase()) > -1; if (on) n++; return on ? '<span class="ct-key on">&#10003; ' + k[1] + '</span>' : '<button type="button" class="ct-key" onclick="plCtOpen(\'' + k[0] + '\',\'\',\'' + k[1] + '\')">+ ' + k[1] + '</button>'; }).join('');
  var va = COE.filter(function(x) { return x.address; });
  return '<div class="ct-keybox"><div class="ct-kh"><b>Key contacts</b><span>' + n + ' of ' + CT_KEY.length + ' added &middot; each one plants a seed</span></div><span class="pl-bar" aria-hidden="true"><i style="width:' + Math.round(n * 100 / CT_KEY.length) + '%"></i></span><div class="ct-keys">' + chips + '</div>' +
    '<div class="ct-clinic"><label for="ct-coe">Add your HD clinic in one tap</label><div class="pl-row"><select id="ct-coe">' + va.map(function(x) { return '<option value="' + x.id + '">' + escHtml(x.short + ' (' + x.where + ')') + '</option>'; }).join('') + '</select><button type="button" class="btn-line" onclick="plCtAddClinic(document.getElementById(\'ct-coe\').value)">Add clinic and team</button></div></div></div>' +
    (c.c.length > 4 ? '<div class="ct-search"><label for="ct-q" class="sr-only">Search your care team</label><input id="ct-q" type="search" placeholder="Search your care team: name, role or phone" oninput="plCtSearch(this.value)"></div>' : '');
}
function plCtSearch(q) {
  q = q.trim().toLowerCase();
  document.querySelectorAll('#pl-ct .ct-g').forEach(function(g) { var any = false; g.querySelectorAll('.ct-card').forEach(function(cd) { var m = !q || cd.textContent.toLowerCase().indexOf(q) > -1; cd.hidden = !m; if (m) any = true; }); g.hidden = !!q && !any; if (q && any) g.open = true; });
}
function plCtAddClinic(id) {
  var x = COE.filter(function(c) { return c.id === id; })[0]; if (!x) return;
  var d = plLoad(); d.ct = plCtGet(d); var have = d.ct.c.map(function(r) { return (r.name || '').toLowerCase(); }), added = 0;
  var add = function(r) { if (have.indexOf((r.name || '').toLowerCase()) > -1) return; r.id = plId(); d.ct.c.push(r); have.push((r.name || '').toLowerCase()); added++; };
  add({ g: 'hd', role: 'Clinic main line', name: x.name, ph: x.book || '', addr: x.address || '', web: x.web || '', note: x.place || '' });
  var roleOf = function(m) { var r = (m.r || '').toLowerCase(); if (/neurologist/.test(r) && m.g === 'lead') return 'HD doctor (neurologist)'; if (/nurse navigator/.test(r)) return 'Nurse navigator'; if (/social work/.test(r)) return 'HD social worker'; if (/genetic counselor/.test(r)) return 'Genetic counselor'; if (/psychiatrist/.test(r)) return 'Psychiatrist or psychologist'; return (m.r || '').split(/[.,]/)[0].slice(0, 60); };
  (x.team || []).forEach(function(m) { add({ g: 'hd', role: roleOf(m), name: m.n, ph: m.ph || x.book || '', addr: x.address || '', note: m.via || '' }); });
  var grp = { rehab: 'home', pharm: 'rx', pall: 'doc', nutr: 'hd' };
  (x.services || []).forEach(function(m) { add({ g: grp[m.g] || 'doc', role: m.g === 'pharm' ? 'Specialty pharmacy' : m.g === 'nutr' ? 'Dietitian' : m.g === 'pall' ? 'Palliative care' : 'Therapy (PT, OT, speech)', name: m.n, ph: m.ph || '', note: m.r || '' }); });
  if (added) { d.td = plTdGet(d); d.td.seeds += Math.min(added, 5); plTdMark(d); }
  plSave(d); plCtRender(); svToast2(added ? 'Added ' + added + ' contacts from ' + x.short + '. +' + Math.min(added, 5) + ' seeds. Remove any you do not need.' : 'That clinic is already in your care team.');
}
function plCtRender() {
  var el = document.getElementById('pl-ct'); if (!el) return;
  var shared = plCtShared, c = shared || plCtGet(), ro = !!shared, open = plCtEdit ? plCtEdit.g : null;
  var head = ro ? '<div class="ct-banner"><b>Someone shared a medical contact sheet' + (c.who ? ' for ' + escHtml(c.who) : '') + ' with you.</b><div class="ct-acts"><button type="button" class="btn-plum" onclick="plCtKeep()">Keep a copy in my plan</button><button type="button" class="btn-line" onclick="plCtPrint()">Print</button><button type="button" class="lnk" onclick="plCtShared=null;plCtRender()">Close</button></div></div>'
    : '<div class="ct-top"><p class="pl-lead" style="margin:0">One page with every doctor, nurse, therapist and helper. Share it with family, give it to a new doctor, or print it for the fridge and the hospital bag.</p>' +
      plCtKeyHtml(c) +
      '<div class="ct-who"><label for="ct-who" class="pl-muted">This sheet is for</label><input id="ct-who" value="' + escHtml(c.who || '') + '" placeholder="Name of the person with HD" onchange="plCtWho(this.value)"></div>' +
      (c.c.length ? '<div class="ct-acts"><button type="button" class="btn-plum" onclick="plCtShare()">Share</button><button type="button" class="btn-line" onclick="plCtPrint()">Print or save as PDF</button><button type="button" class="btn-line" onclick="plCtCopy()">Copy as text</button></div><p id="ct-msg" class="pl-muted" role="status"></p>' : '') + '</div>';
  el.innerHTML = head + CT_GROUPS.map(function(G) {
    var rows = c.c.filter(function(r) { return r.g === G[0]; });
    if (ro && !rows.length) return '';
    var have = rows.map(function(r) { return (r.role || '').toLowerCase(); });
    var sugg = ro ? '' : G[3].filter(function(x) { return have.indexOf(x.toLowerCase()) < 0; });
    var body = (G[2] && !ro ? '<p class="ct-hint">' + G[2] + '</p>' : '') + rows.map(function(r) {
      if (!ro && plCtEdit && plCtEdit.id === r.id) return plCtForm(G[0], r);
      return '<div class="ct-card">' + (r.role ? '<span class="ct-role">' + escHtml(r.role) + '</span>' : '') + (r.name ? '<b>' + escHtml(r.name) + '</b>' : '') + plCtLines(r, true) + (ro ? '' : '<button type="button" class="lnk ct-ed" onclick="plCtOpen(\'' + G[0] + '\',\'' + r.id + '\')">Edit</button>') + '</div>';
    }).join('') + (ro ? '' : (plCtEdit && plCtEdit.g === G[0] && !plCtEdit.id ? plCtForm(G[0], { role: plCtEdit.role }) :
      '<div class="ct-sugg">' + sugg.map(function(x) { return '<button type="button" onclick="plCtOpen(\'' + G[0] + '\',\'\',\'' + x.replace(/'/g, "\\'") + '\')">+ ' + escHtml(x) + '</button>'; }).join('') + '<button type="button" onclick="plCtOpen(\'' + G[0] + '\',\'\',\'\')">+ Someone else</button></div>'));
    return '<details class="ct-g"' + (open === G[0] || ro ? ' open' : '') + '><summary>' + G[1] + '<small>' + (rows.length ? rows.length + (rows.length === 1 ? ' contact' : ' contacts') : 'Empty') + '</small></summary><div class="ct-body">' + body + '</div></details>';
  }).join('') + (ro ? '' : '<p class="mini-note">Saved with your plan' + (plFb.user ? ' and your account' : ' on this device') + '. Only add what you are comfortable sharing; never passwords, Social Security or bank numbers.</p>');
  var f = el.querySelector('.ct-form input[data-k="' + (plCtEdit && plCtEdit.role ? 'name' : 'role') + '"]'); if (f) f.focus();
}
function plCtOpen(g, id, role) { plCtEdit = { g: g, id: id || '', role: role || '' }; plCtRender(); }
function plCtWho(v) { var d = plLoad(); d.ct = plCtGet(d); d.ct.who = String(v).trim().slice(0, 80); plSave(d); }
function plCtSave(btn) {
  var box = btn.closest('.ct-form'), r = { id: box.getAttribute('data-id') || plId(), g: box.getAttribute('data-g') }, all = '';
  box.querySelectorAll('[data-k]').forEach(function(i) { r[i.getAttribute('data-k')] = i.value.trim().slice(0, i.tagName === 'TEXTAREA' ? 600 : 200); all += ' ' + i.value; });
  var w = box.querySelector('.ct-warn');
  if (CT_SECRET.test(all)) { w.hidden = false; w.textContent = 'This looks like a password or private number. Please leave those out: this sheet is meant to be shared. Keep passwords in a password manager.'; return; }
  if (!r.name && !r.ph && !r.em && !r.web) { w.hidden = false; w.textContent = 'Add at least a name, phone, email or web address.'; return; }
  var d = plLoad(); d.ct = plCtGet(d); var i = d.ct.c.map(function(x) { return x.id; }).indexOf(r.id);
  var isNew = i < 0; if (!isNew) d.ct.c[i] = r; else { d.ct.c.push(r); d.td = plTdGet(d); d.td.seeds += 1; plTdMark(d); }
  plSave(d); plCtEdit = null; plCtRender(); if (isNew) svToast2('+1 seed. Your care team is growing.');
  var g = document.querySelectorAll('.ct-g')[CT_GROUPS.map(function(x) { return x[0]; }).indexOf(r.g)]; if (g) g.open = true;
}
function plCtDel(id) { var d = plLoad(); d.ct = plCtGet(d); d.ct.c = d.ct.c.filter(function(x) { return x.id !== id; }); plSave(d); plCtEdit = null; plCtRender(); }
function plCtText(c) {
  var out = ['Medical contact sheet' + (c.who ? ' for ' + c.who : ''), ''];
  CT_GROUPS.forEach(function(G) { var rows = c.c.filter(function(r) { return r.g === G[0]; }); if (!rows.length) return; out.push(G[1].toUpperCase());
    rows.forEach(function(r) { out.push('- ' + [r.role, r.name].filter(Boolean).join(': ') + [r.ph, r.cell && 'cell ' + r.cell, r.fax && 'fax ' + r.fax, r.em, r.web, r.addr, r.note].filter(Boolean).map(function(x) { return '\n  ' + x; }).join('')); }); out.push(''); });
  out.push('Made with My HD Plan, hdvaguide.org'); return out.join('\n');
}
function plCtMsg(t) { var m = document.getElementById('ct-msg'); if (m) m.textContent = t; }
function plCtCopy() { var t = plCtText(plCtGet()); if (navigator.clipboard) navigator.clipboard.writeText(t).then(function() { plCtMsg('Copied. Paste it into a text, email or note.'); }, function() { prompt('Copy this:', t); }); else prompt('Copy this:', t); }
function plCtShare() {
  var c = plCtGet(), link = location.origin + '/my-plan#contacts=' + plEncode({ who: c.who, c: c.c });
  var text = 'Here is ' + (c.who ? c.who + "'s" : 'our') + ' medical contact sheet: ' + link;
  if (navigator.share) { navigator.share({ title: 'Medical contact sheet', text: text }).catch(function() {}); return; }
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(function() { plCtMsg('Link copied. Paste it into a text or email. Anyone with the link can see the sheet.'); }, function() { prompt('Copy this link:', link); });
  else prompt('Copy this link:', link);
}
function plCtPrint() {
  var c = plCtShared || plCtGet(), w = window.open('', '_blank'); if (!w) { plCtMsg('Allow pop-ups to print, or use Copy as text.'); return; }
  var body = CT_GROUPS.map(function(G) { var rows = c.c.filter(function(r) { return r.g === G[0]; }); if (!rows.length) return '';
    return '<h2>' + G[1] + '</h2><table>' + rows.map(function(r) { return '<tr><td class="r">' + escHtml(r.role || '') + (r.name ? '<br><b>' + escHtml(r.name) + '</b>' : '') + '</td><td>' + plCtLines(r, false) + '</td></tr>'; }).join('') + '</table>'; }).join('');
  w.document.write('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Medical contact sheet' + (c.who ? ' - ' + escHtml(c.who) : '') + '</title><style>body{font:14px/1.45 Georgia,serif;color:#111;max-width:760px;margin:24px auto;padding:0 16px}h1{font-size:24px;margin:0 0 4px}h2{font-size:16px;margin:18px 0 6px;border-bottom:2px solid #5B2D8E;padding-bottom:3px;color:#2A1B3D}table{width:100%;border-collapse:collapse}td{vertical-align:top;padding:6px 8px;border-bottom:1px solid #ddd}td.r{width:38%}p.s{color:#555;margin:0}@media print{body{margin:0}h2{break-after:avoid}tr{break-inside:avoid}}</style></head><body><h1>Medical contact sheet' + (c.who ? ': ' + escHtml(c.who) : '') + '</h1><p class="s">Updated ' + new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) + '. Made with My HD Plan at hdvaguide.org</p>' + body + '<script>setTimeout(function(){print()},300)<\/script></body></html>');
  w.document.close();
}
function plCtKeep() {
  var o = plCtShared; if (!o) return; var d = plLoad(), cur = plCtGet(d);
  if (cur.c.length && !window.confirm('You already have a contact sheet. Add these contacts to it?')) return;
  o.c.forEach(function(r) { if (!cur.c.some(function(x) { return x.id === r.id; })) cur.c.push(r); }); if (!cur.who) cur.who = o.who || '';
  d.ct = cur; plSave(d); plCtShared = null; plCtRender();
}
function plCtOpenShared() {
  if (!/^#contacts=/.test(location.hash)) return;
  var o = plDecode(location.hash.slice(10)); if (!o || !Array.isArray(o.c)) return;
  var keys = ['id', 'g', 'role', 'name', 'ph', 'cell', 'em', 'fax', 'web', 'addr', 'note'], ok = CT_GROUPS.map(function(x) { return x[0]; });
  plCtShared = { who: String(o.who || '').slice(0, 80), c: o.c.slice(0, 200).filter(function(r) { return r && ok.indexOf(r.g) > -1; }).map(function(r) { var x = {}; keys.forEach(function(k) { x[k] = String(r[k] || '').slice(0, 600); }); if (!x.id) x.id = plId(); return x; }) };
  try { history.replaceState(null, '', location.pathname.replace(/[^/]*$/, '') + (location.protocol === 'file:' ? 'my-plan.html' : 'my-plan')); } catch (x) {}
  setTimeout(function() { switchTab('plan', null); plTab('contacts'); }, 250);
}
// Sharing: the link carries a copy of the project. Helpers mark steps and send their link back.
function plEncode(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function plDecode(s) { try { var b = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '='; return JSON.parse(decodeURIComponent(escape(atob(b)))); } catch (e) { return null; } }
function plShare(pid) {
  var p = plFind(plLoad(), pid); if (!p) return;
  var link = location.origin + '/my-plan#share=' + plEncode({ id: p.id, t: p.t, icon: p.icon, f: p.f || '', chk: p.chk || '', s: p.s.map(function(s) { return { id: s.id, t: s.t, h: s.h, g: s.g || '', done: s.done, due: s.due, who: s.who }; }) });
  var text = 'Can you help with "' + p.t + '"? Here are the steps. Mark what you can do: ' + link;
  if (navigator.share) { navigator.share({ title: p.t, text: text }).catch(function() {}); return; }
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(function() { alert('Link copied. Paste it into a text or email to your helper.'); }, function() { prompt('Copy this link:', link); });
  else prompt('Copy this link:', link);
}
function plOpenShared() {
  try {
    var q = /^#share=/.test(location.hash) ? location.hash.slice(7) : new URLSearchParams(location.search).get('plan'); if (!q) return;
    var o = plDecode(q); if (!o || !Array.isArray(o.s)) return;
    try { history.replaceState(null, '', location.pathname.replace(/[^/]*$/, '') + (location.protocol === 'file:' ? 'my-plan.html' : 'my-plan')); } catch (x) {}
    var d = plLoad(), mine = plFind(d, o.id);
    if (mine) {
      if (o.f && !mine.f) mine.f = String(o.f).slice(0, 60); if (o.chk && !mine.chk) mine.chk = String(o.chk).slice(0, 120); o.s.forEach(function(s) { if (s.t && !mine.s.some(function(m) { return m.id === s.id; })) mine.s.push({ id: String(s.id).slice(0, 12), t: String(s.t).slice(0, 200), h: /^(#|https?:)/.test(s.h || '') ? s.h : '', g: String(s.g || '').slice(0, 40), done: !!s.done, due: String(s.due || '').slice(0, 10), who: String(s.who || '').slice(0, 60) }); }); o.s.forEach(function(s) { mine.s.forEach(function(m) { if (m.id === s.id) { if (s.done) m.done = true; if (s.who && !m.who) m.who = String(s.who).slice(0, 60); if (s.due && !m.due) m.due = String(s.due).slice(0, 10); } }); });
      plSave(d); setTimeout(function() { switchTab('plan', null); plRender(); alert('Updates from your helper were added to "' + mine.t + '".'); }, 300);
    } else {
      d.p.unshift({ id: String(o.id).slice(0, 12), shared: true, icon: '&#128155;', t: String(o.t || 'Shared project').slice(0, 90), c: Date.now(), f: String(o.f || '').slice(0, 60), chk: String(o.chk || '').slice(0, 120), s: o.s.slice(0, 60).map(function(s) { return { id: String(s.id).slice(0, 12), t: String(s.t || '').slice(0, 200), h: /^(#|https?:)/.test(s.h || '') ? s.h : '', g: String(s.g || '').slice(0, 40), done: !!s.done, due: String(s.due || '').slice(0, 10), who: String(s.who || '').slice(0, 60) }; }) });
      plSave(d); setTimeout(function() { switchTab('plan', null); plRender(); alert('"' + String(o.t || 'This project').slice(0, 90) + '" was added to your plan. Check off what you do, then tap "Share with a helper" to send your updates.'); }, 300);
    }
  } catch (e) {}
}
// Voice: dictation with the browser's own speech recognition.
var plRecog = null;
function plSpeechOk() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
function plDictate(id, btn) {
  if (!plSpeechOk()) { alert('Talking works in Chrome, Edge and Safari. You can also use the microphone on your phone keyboard.'); document.getElementById(id).focus(); return; }
  if (plRecog) { plRecog.stop(); return; }
  var R = window.SpeechRecognition || window.webkitSpeechRecognition, r = new R(), el = document.getElementById(id), base = el.value ? el.value + ' ' : '';
  r.lang = 'en-US'; r.interimResults = true; r.continuous = false;
  r.onresult = function(e) { var t = ''; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; el.value = base + t; };
  r.onend = function() { plRecog = null; btn.classList.remove('on'); btn.setAttribute('aria-label', 'Talk instead of typing'); };
  plRecog = r; btn.classList.add('on'); btn.setAttribute('aria-label', 'Stop listening'); r.start();
}
var plRec = null, plRecFinal = '';
function plRecToggle() {
  var btn = document.getElementById('pl-rec-btn'), st = document.getElementById('pl-rec-status'), box = document.getElementById('pl-rec-text');
  if (plRec) { plRec.keep = false; plRec.stop(); return; }
  if (!plSpeechOk()) { st.textContent = 'Live transcription works in Chrome, Edge and Safari. You can type or paste notes instead.'; return; }
  var R = window.SpeechRecognition || window.webkitSpeechRecognition, r = new R();
  r.lang = 'en-US'; r.interimResults = true; r.continuous = true; r.keep = true; plRecFinal = box.value ? box.value.trim() + ' ' : '';
  r.onresult = function(e) { var interim = ''; for (var i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) plRecFinal += e.results[i][0].transcript.trim() + ' '; else interim += e.results[i][0].transcript; } box.value = plRecFinal + interim; box.scrollTop = box.scrollHeight; };
  r.onerror = function(e) { if (e.error === 'not-allowed') { st.textContent = 'Please allow the microphone, then try again.'; r.keep = false; } };
  r.onend = function() { if (r.keep) { try { r.start(); return; } catch (x) {} } plRec = null; btn.textContent = 'Start recording'; btn.classList.remove('rec'); st.textContent = box.value.trim() ? 'Stopped. Tap "Turn these notes into a to-do list."' : ''; };
  plRec = r; btn.textContent = 'Stop recording'; btn.classList.add('rec'); st.textContent = 'Listening...'; r.start();
}
function plAI(system, user, maxTok) {
  return fetch(PROXY_BASE + '/api/claude', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: AI_MODEL, max_tokens: maxTok || 900, system: system, messages: [{ role: 'user', content: user }] }) })
    .then(function(r) { return r.json(); }).then(function(j) { if (j.error) throw new Error('ai'); return aiText(j); });
}
function plJSON(txt) { var m = String(txt).match(/\{[\s\S]*\}/); if (!m) return null; try { return JSON.parse(m[0]); } catch (e) { return null; } }
var PL_SYS = 'You help people affected by Huntington\'s disease in Virginia organize their lives. Write at a 6th grade reading level, warm and calm, short sentences, no em dashes. Never give medical or legal advice; suggest asking their HD clinic, social worker or a lawyer. Reply ONLY with JSON: {"reply": "2 to 4 short sentences", "project": "short project name or empty", "steps": ["up to 6 short action steps, each starting with a verb"]}. The website hdvaguide.org has sections you can mention by name: Start Here, HD Clinics, SSDI, Medicare and Medicaid, Veterans, Legal and Financial Planning, Long-Term Care, Caregiving and In-Home Care, Clinical Trials, Guides for the hard parts.';
var plPending = null, plAskImgs = [], plAskPid = '', plProp = null;
var PL_KW = [['ssdi', /disab|ssdi|\bssi\b|social security|can.?t work|stop(ped)? working|income/i], ['home', /home care|at home|aide|waiver|medicaid|ccc|in.home|nursing/i], ['paid', /paid|get pay|pay me|pay (a|the) family/i],
  ['respite', /break|respite|tired|exhaust|burn|rest/i], ['trial', /trial|research|study|stud(y|ies)|amt|votoplam/i], ['va', /veteran|\bva\b|military|army|navy/i], ['legal', /legal|lawyer|attorney|power of|will\b|trust|guardian|money|financ/i],
  ['testing', /gene|genetic|test|at risk/i], ['driving', /driv|car\b|dmv|licen/i], ['start', /diagnos|just found|new to|where do i start|first/i], ['contacts', /contact|doctor list|phone list/i], ['helper', /friend|neighbor|help (my|a) /i]];
function plAskTry() {
  var el = document.getElementById('pl-ask-try'); if (!el) return;
  var ex = plLoad().p.length ? ['I finished the SSDI application', 'The VA appointment is next Tuesday', 'Our new social worker is Maria Lopez, 804-555-0142'] : ['We just got the diagnosis', 'I need help paying for care at home', 'I can no longer work'];
  el.innerHTML = '<span class="pl-muted">Try:</span>' + ex.map(function(x) { return '<button type="button" onclick="var i=document.getElementById(\'pl-ask-in\');i.value=this.textContent;i.focus()">' + escHtml(x) + '</button>'; }).join('');
}
function plAskAbout(pid) {
  var p = plFind(plLoad(), pid); if (!p) return; plAskPid = pid;
  var i = document.getElementById('pl-ask-in'), h = document.getElementById('pl-ask-hint');
  if (h) h.innerHTML = 'Updating <b>' + escHtml(p.t) + '</b>. Tell me what happened, or paste a text, email or screenshot. <button type="button" class="lnk" onclick="plAskPid=\'\';plAskTry();this.parentNode.textContent=\'Tell me in your own words, or add a photo of a letter or business card. I will make a checklist, check off what is done, add dates and save care team contacts for you. Nothing changes until you say yes.\'">Not this one</button>';
  plTab('projects'); plAskShow(); document.getElementById('pl-ask').scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(function() { i.focus(); }, 350);
}
function plAskFiles(files) {
  [].slice.call(files || []).filter(function(f) { return /^image\//.test(f.type); }).slice(0, 4 - plAskImgs.length).forEach(function(f) {
    plImgToB64(f).then(function(b) { if (!b) return; plAskImgs.push(b); plAskThumbs(); });
  });
}
function plAskThumbs() {
  var el = document.getElementById('pl-ask-thumbs'); if (!el) return;
  el.innerHTML = plAskImgs.map(function(b, i) { return '<span><img src="data:image/jpeg;base64,' + b + '" alt="Photo ' + (i + 1) + '"><button type="button" aria-label="Remove photo ' + (i + 1) + '" onclick="plAskImgs.splice(' + i + ',1);plAskThumbs()">&times;</button></span>'; }).join('');
}
function plSysBrain() {
  return 'You are the helper inside My HD Plan, a free checklist for people affected by Huntington\'s disease in Virginia. Today is ' + new Date().toISOString().slice(0, 10) + '. The person tells you what they need or what happened, or pastes a text, email or screenshot. Understand what they really need, then keep their checklist up to date. ' +
    'Write at a 6th grade reading level, warm and calm, short sentences, no em dashes. Never give medical or legal advice; suggest their HD clinic, social worker or a lawyer. If they sound in crisis or unsafe, tell them to call or text 988, or 911 in an emergency. ' +
    'Only mark a step done, or add a date or helper, when the message clearly says so. Prefer updating an existing checklist over starting a new one. Start a new checklist only for a new need; use a ready-made template id when one fits, otherwise write up to 6 steps that each start with a verb. ' +
    'Also keep their care contacts sheet up to date: when the message or a photo (business card, letter, visit summary) names a doctor, nurse, therapist, agency, pharmacy, caseworker or other helper with a name or phone, email or website, add them; if it is the same person or replaces someone in the same role, update that contact by id instead of adding a duplicate. Copy names and numbers exactly; never guess them. Never include passwords, PINs, Social Security, Medicaid or member ID, or bank numbers. Contact groups: ' + CT_GROUPS.map(function(G) { return G[0] + ' = ' + G[1]; }).join('; ') + '. ' +
    'The website has sections you can mention by name: Start Here, HD Clinics, SSDI, Medicare and Medicaid, Veterans, Legal and Financial Planning, Long-Term Care, Caregiving and In-Home Care, Clinical Trials, Guides for the hard parts. ' +
    'Reply ONLY with JSON: {"reply": "2 to 3 short sentences to the person", "done": ["step ids that are now finished"], "update": [{"id": "step id", "due": "YYYY-MM-DD or empty", "who": "name or empty"}], "add": [{"p": "existing checklist id", "t": "new step starting with a verb", "due": "YYYY-MM-DD or empty", "who": "name or empty"}], "new": {"template": "template id or empty", "title": "short checklist name", "steps": ["only if no template"]} or null, "contacts": [{"id": "existing contact id to update, or empty for a new contact", "g": "group key", "role": "", "name": "", "ph": "", "cell": "", "em": "", "fax": "", "web": "", "addr": "", "note": ""}]}. Use empty lists when nothing applies.';
}
function plAsk() {
  var i = document.getElementById('pl-ask-in'), q = i.value.trim(), out = document.getElementById('pl-ask-out');
  if (!q && !plAskImgs.length) { i.focus(); return; }
  var d = plLoad();
  out.innerHTML = '<p class="pl-muted pl-think">Reading and updating your plan...</p>';
  var tr = document.getElementById('pl-ask-try'); if (tr) tr.innerHTML = '';
  var lists = d.p.map(function(p) { return 'Checklist ' + p.id + ' | ' + p.t + (p.f ? ' | for ' + p.f : '') + '\n' + p.s.map(function(x) { return '  ' + x.id + ' | ' + (x.done ? 'DONE' : 'open') + ' | ' + x.t + (x.due ? ' | due ' + x.due : '') + (x.who ? ' | ' + x.who : ''); }).join('\n'); }).join('\n') || '(none yet)';
  var tpls = PL_TPL.map(function(t) { return t.id + ': ' + t.t; }).join('\n');
  var cts = plCtGet(d).c.map(function(c) { return c.id + ' | ' + c.g + ' | ' + (c.role || '') + ' | ' + (c.name || '') + ' | ' + (c.ph || c.cell || '') + ' | ' + (c.em || ''); }).join('\n') || '(none yet)';
  var content = plAskImgs.map(function(b) { return { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: b } }; });
  content.push({ type: 'text', text: 'My checklists (step id | status | step | due | who):\n' + lists + '\n\nMy care contacts (id | group | role | name | phone | email):\n' + cts + '\n\nReady-made templates:\n' + tpls + '\n\n' + (plAskPid ? 'This message is about checklist ' + plAskPid + '.\n' : '') + 'My message:\n' + (q || '(see the photos)').slice(0, 12000) });
  fetch(PROXY_BASE + '/api/claude', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: AI_MODEL, max_tokens: 1500, system: plSysBrain(), messages: [{ role: 'user', content: content }] }) })
    .then(function(r) { return r.json(); }).then(function(j) {
      if (j.error) throw new Error('ai');
      var o = plJSON(aiText(j)); if (!o) throw new Error('parse');
      plShowProp(o, q);
    }).catch(function() { plAskFallback(q); });
}
function plAskFallback(q) {
  var out = document.getElementById('pl-ask-out'), d = plLoad();
  var hit = PL_KW.filter(function(k) { return k[1].test(q || ''); }).map(function(k) { return k[0]; }).filter(function(id) { return !d.p.some(function(p) { return p.src === id; }); }).slice(0, 2);
  out.innerHTML = '<div class="pl-reply"><p>I could not reach the AI helper just now.' + (hit.length ? ' These ready-made checklists may fit:' : ' You can pick a ready-made checklist instead.') + '</p>' +
    (hit.length ? '<div class="pl-row">' + hit.map(function(id) { var t = PL_TPL.filter(function(x) { return x.id === id; })[0]; return '<button type="button" class="btn-plum" onclick="plAddTemplate(\'' + id + '\');document.getElementById(\'pl-ask-out\').innerHTML=\'\'">' + t.icon + ' ' + escHtml(t.t) + '</button>'; }).join('') + '</div>' : '<button type="button" class="btn-line" onclick="plTab(\'add\')">See ready-made checklists</button>') + '</div>';
}
function plShowProp(o, q) {
  var d = plLoad(), out = document.getElementById('pl-ask-out'), byId = {}, pById = {};
  d.p.forEach(function(p) { pById[p.id] = p; p.s.forEach(function(x) { byId[x.id] = { s: x, p: p }; }); });
  var okDate = function(v) { return /^\d{4}-\d{2}-\d{2}$/.test(v || '') ? v : ''; };
  o.done = (o.done || []).filter(function(id) { return byId[id] && !byId[id].s.done; });
  o.update = (o.update || []).filter(function(u) { return u && byId[u.id] && (okDate(u.due) || u.who); });
  o.add = (o.add || []).filter(function(a) { return a && a.t && pById[a.p]; }).slice(0, 10);
  var nw = o['new'] && (o['new'].template || o['new'].title) ? o['new'] : null, tp = null;
  if (nw && nw.template) { tp = PL_TPL.filter(function(x) { return x.id === nw.template; })[0] || null; if (tp && d.p.some(function(p) { return p.src === tp.id; })) { nw = null; tp = null; } }
  if (nw && !tp && !(nw.steps || []).length) nw = null;
  var ctOld = {}, CTK = ['role', 'name', 'ph', 'cell', 'em', 'fax', 'web', 'addr', 'note'], gk = CT_GROUPS.map(function(G) { return G[0]; });
  plCtGet(d).c.forEach(function(c) { ctOld[c.id] = c; });
  o.contacts = (o.contacts || []).map(function(c) {
    if (!c || typeof c !== 'object') return null; var r = { id: ctOld[c.id] ? c.id : '', g: gk.indexOf(c.g) > -1 ? c.g : (ctOld[c.id] ? ctOld[c.id].g : 'doc') }, all = '';
    CTK.forEach(function(k) { r[k] = String(c[k] || '').trim().slice(0, k === 'note' ? 600 : 200); all += ' ' + r[k]; });
    if (CT_SECRET.test(all) || /\b\d{3}-\d{2}-\d{4}\b/.test(all)) return null;
    if (!r.id && !r.name && !r.ph && !r.em && !r.web) return null;
    if (r.id) { var old = ctOld[r.id], ch = CTK.some(function(k) { return r[k] && r[k] !== (old[k] || ''); }) || r.g !== old.g; if (!ch) return null; }
    return r;
  }).filter(Boolean).slice(0, 8);
  o['new'] = nw; o.tp = tp; o.q = q; plProp = o;
  var row = function(k, i, html) { return '<label class="pl-prop"><input type="checkbox" checked data-k="' + k + '" data-i="' + i + '"><span>' + html + '</span></label>'; };
  var meta = function(x) { return x.due || x.who ? ' <small>' + (okDate(x.due) ? 'for ' + escHtml(plNice(x.due)) : '') + (okDate(x.due) && x.who ? ', ' : '') + (x.who ? escHtml(x.who) : '') + '</small>' : ''; };
  var gName = function(g) { return (CT_GROUPS.filter(function(G) { return G[0] === g; })[0] || [0, ''])[1]; };
  var ctLine = function(c) { return [c.role, c.name, c.ph, c.cell, c.em, c.web].filter(Boolean).map(escHtml).join(', ') + ' <small>' + escHtml(gName(c.g)) + '</small>'; };
  var any = o.done.length || o.update.length || o.add.length || nw || o.contacts.length;
  out.innerHTML = '<div class="pl-reply"><p>' + escHtml(o.reply || '') + '</p>' + (any ? '<div class="pl-props"><p class="pl-props-h">Here is what I will change:</p>' +
    (nw ? row('new', 0, '<b>Start a checklist:</b> ' + (tp ? tp.icon + ' ' + escHtml(tp.t) + ' <small>' + tp.s.length + ' steps</small>' : escHtml(nw.title || 'New checklist') + '<ol>' + nw.steps.slice(0, 8).map(function(x) { return '<li>' + escHtml(x) + '</li>'; }).join('') + '</ol>')) : '') +
    o.done.map(function(id, i) { return row('done', i, '<b>Check off:</b> ' + escHtml(byId[id].s.t)); }).join('') +
    o.update.map(function(u, i) { return row('update', i, '<b>Update:</b> ' + escHtml(byId[u.id].s.t) + meta(u)); }).join('') +
    o.add.map(function(a, i) { return row('add', i, '<b>Add to ' + escHtml(pById[a.p].t) + ':</b> ' + escHtml(a.t) + meta(a)); }).join('') +
    o.contacts.map(function(c, i) { return row('ct', i, '<b>' + (c.id ? 'Update care contact' : 'Add to care contacts') + ':</b> ' + ctLine(c)); }).join('') +
    '</div><div class="pl-row"><button type="button" class="btn-plum" onclick="plApplyProp()">Yes, update my plan</button><button type="button" class="lnk" onclick="plProp=null;document.getElementById(\'pl-ask-out\').innerHTML=\'\'">No thanks</button></div>' : '') + '</div>';
}
function plApplyProp() {
  var o = plProp; if (!o) return;
  var keep = function(k, i) { var c = document.querySelector('#pl-ask-out input[data-k="' + k + '"][data-i="' + i + '"]'); return !c || c.checked; };
  var okDate = function(v) { return /^\d{4}-\d{2}-\d{2}$/.test(v || '') ? v : ''; };
  var d = plLoad(), n = 0, touched = {}, cf = ''; try { cf = localStorage.getItem('hdva_plan_for') || ''; } catch (e) {}
  var each = function(id, fn) { d.p.forEach(function(p) { p.s.forEach(function(x) { if (x.id === id) { fn(x); touched[p.id] = 1; } }); }); };
  o.done.forEach(function(id, i) { if (keep('done', i)) each(id, function(x) { x.done = true; x.doneAt = Date.now(); n++; }); });
  o.update.forEach(function(u, i) { if (keep('update', i)) each(u.id, function(x) { if (okDate(u.due)) x.due = u.due; if (u.who) x.who = String(u.who).slice(0, 60); n++; }); });
  o.add.forEach(function(a, i) { if (!keep('add', i)) return; var p = plFind(d, a.p); if (!p) return; p.s.push({ id: plId(), t: String(a.t).slice(0, 200), h: '', g: '', done: false, due: okDate(a.due), who: String(a.who || '').slice(0, 60) }); touched[p.id] = 1; n++; });
  var ctN = 0; (o.contacts || []).forEach(function(c, i) {
    if (!keep('ct', i)) return; d.ct = plCtGet(d);
    var ex = c.id ? d.ct.c.filter(function(x) { return x.id === c.id; })[0] : null;
    if (ex) { Object.keys(c).forEach(function(k) { if (k !== 'id' && c[k]) ex[k] = c[k]; }); } else { c.id = plId(); d.ct.c.push(c); }
    ctN++; n++;
  });
  var newId = '';
  if (o['new'] && keep('new', 0)) {
    var np = o.tp ? { id: plId(), src: o.tp.id, f: cf, icon: o.tp.icon, t: o.tp.t, c: Date.now(), s: o.tp.s.map(function(x) { return { id: plId(), t: x[0], h: x[1], done: false, due: '', who: '' }; }) }
      : { id: plId(), f: cf, icon: '&#10024;', t: String(o['new'].title || 'New checklist').slice(0, 90), c: Date.now(), s: o['new'].steps.slice(0, 8).map(function(x) { return { id: plId(), t: String(x).slice(0, 140), h: '', done: false, due: '', who: '' }; }) };
    d.p.unshift(np); newId = np.id; n++;
  }
  Object.keys(touched).forEach(function(pid) { var p = plFind(d, pid); if (!p) return; p.log = p.log || []; p.log.unshift({ at: Date.now(), t: String(o.reply || o.q || 'Update').slice(0, 400) }); p.log = p.log.slice(0, 50); });
  plSave(d); plProp = null; plAskImgs = []; plAskThumbs(); plAskPid = '';
  document.getElementById('pl-ask-in').value = '';
  document.getElementById('pl-ask-out').innerHTML = '<p class="pl-ok">&#10003; Done. ' + n + ' change' + (n === 1 ? '' : 's') + ' made to your plan.' + (ctN ? ' <button type="button" class="lnk" onclick="plTab(\'contacts\')">See care contacts</button>' : '') + '</p>';
  if (newId) plOpenId = newId;
  plTab(ctN && !Object.keys(touched).length && !newId ? 'contacts' : 'projects'); plRender(); plAskTry();
  var dash = document.querySelector('#pl-today .pl-dash'); if (dash) sparkle(dash);
}
function plAcceptPending(meetingId) {
  if (!plPending || !plPending.s.length) return;
  var d = plLoad();
  d.p.unshift({ id: plId(), icon: meetingId ? '&#128222;' : '&#10024;', t: String(plPending.t).slice(0, 90), c: Date.now(), s: plPending.s.map(function(s) { return { id: plId(), t: String(s).slice(0, 140), h: '', done: false, due: '', who: '' }; }) });
  plSave(d); plPending = null; document.getElementById('pl-ask-out').innerHTML = ''; var ro = document.getElementById('pl-rec-out'); if (ro) ro.innerHTML = '';
  plTab('projects'); plRender(); var f = document.querySelector('#pl-projects .pl-proj'); if (f) sparkle(f);
}
var PL_SYS_NOTES = 'You turn notes or a transcript from a Huntington\'s disease related call or appointment into a summary and a to-do list. Plain words, 6th grade level, no em dashes. Do not add medical advice that was not said. Reply ONLY with JSON: {"summary": "3 to 5 short sentences", "steps": ["each action item, starting with a verb, include who and when if said"], "followup": "next appointment or deadline if mentioned, else empty"}.';
function plMakeActions() {
  var txt = document.getElementById('pl-rec-text').value.trim(), out = document.getElementById('pl-rec-out'), title = document.getElementById('pl-rec-title').value.trim() || 'Call notes';
  if (txt.length < 20) { out.innerHTML = '<p class="pl-muted">Record the call or type a few notes first.</p>'; return; }
  out.innerHTML = '<p class="pl-muted">Writing your summary and to-do list...</p>';
  plAI(PL_SYS_NOTES, 'Title: ' + title + '\n\nNotes:\n' + txt.slice(0, 12000), 1200).then(function(t) {
    var j = plJSON(t) || { summary: t, steps: [] };
    var d = plLoad(), mid = plId();
    d.m.unshift({ id: mid, t: title.slice(0, 90), when: new Date().toISOString(), notes: txt.slice(0, 20000), sum: String(j.summary || '').slice(0, 1500), steps: (j.steps || []).slice(0, 12), fu: String(j.followup || '').slice(0, 200) });
    plSave(d); plRenderMeetings();
    plPending = { t: title, s: (j.steps || []).slice(0, 12) };
    out.innerHTML = '<div class="pl-reply"><p><b>Summary:</b> ' + escHtml(j.summary || '') + '</p>' + (j.followup ? '<p><b>Next:</b> ' + escHtml(j.followup) + '</p>' : '') + (plPending.s.length ? '<ol>' + plPending.s.map(function(s) { return '<li>' + escHtml(s) + '</li>'; }).join('') + '</ol><button type="button" class="btn-plum" onclick="plAcceptPending(\'' + mid + '\')">Add these to-dos to my plan</button>' : '') + '<p class="pl-muted">Saved under My calls and notes.</p></div>';
    document.getElementById('pl-rec-text').value = ''; plRecFinal = '';
  }).catch(function() {
    var d = plLoad(); d.m.unshift({ id: plId(), t: title.slice(0, 90), when: new Date().toISOString(), notes: txt.slice(0, 20000), sum: '', steps: [] }); plSave(d); plRenderMeetings();
    out.innerHTML = '<p class="pl-muted">Your notes are saved, but the to-do list writer is not answering right now. Try again later from My calls and notes.</p>';
  });
}
function plIcsDate(dt) { return dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
function plSchedule() {
  var t = document.getElementById('pl-m-title').value.trim(), dd = document.getElementById('pl-m-date').value, tt = document.getElementById('pl-m-time').value || '09:00', who = document.getElementById('pl-m-who').value.trim(), qs = document.getElementById('pl-m-q').value.trim(), msg = document.getElementById('pl-m-msg');
  if (!t || !dd) { msg.textContent = 'Please add what it is and the date.'; return; }
  var start = new Date(dd + 'T' + tt), end = new Date(start.getTime() + 45 * 60000);
  var d = plLoad(); d.m.unshift({ id: plId(), t: t.slice(0, 90), when: start.toISOString(), who: who.slice(0, 120), q: qs.slice(0, 1500), notes: '', sum: '', steps: [] }); plSave(d);
  var details = (who ? 'With: ' + who + '\n' : '') + (qs ? 'Questions:\n' + qs + '\n' : '') + '\nAfter the call, open hdvaguide.org/#plan to record notes and get a to-do list.';
  var g = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(t) + '&dates=' + plIcsDate(start) + '/' + plIcsDate(end) + '&details=' + encodeURIComponent(details);
  var ics = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//HDVA//My HD Plan//EN\r\nBEGIN:VEVENT\r\nUID:' + plId() + '@hdvaguide.org\r\nDTSTAMP:' + plIcsDate(new Date()) + '\r\nDTSTART:' + plIcsDate(start) + '\r\nDTEND:' + plIcsDate(end) + '\r\nSUMMARY:' + t.replace(/[,;\\]/g, ' ') + '\r\nDESCRIPTION:' + details.replace(/\n/g, '\\n').replace(/[,;]/g, ' ') + '\r\nBEGIN:VALARM\r\nTRIGGER:-PT1H\r\nACTION:DISPLAY\r\nDESCRIPTION:Reminder\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR';
  var url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  var cc = plCalGet(); if (cc) g += '&src=' + encodeURIComponent(cc.id);
  msg.innerHTML = 'Saved. Add it to your calendar: <a href="' + g + '" target="_blank" rel="noopener">' + (cc ? escHtml(cc.n) + ' (Google)' : 'Google Calendar') + '</a> &middot; <a href="' + url + '" download="hd-plan-call.ics">Apple or Outlook</a>';
  ['pl-m-title', 'pl-m-date', 'pl-m-time', 'pl-m-who', 'pl-m-q'].forEach(function(x) { document.getElementById(x).value = ''; });
  plRenderMeetings(); plRenderToday();
}
function plRenderMeetings() {
  var d = plLoad(), el = document.getElementById('pl-meetings'); if (!el) return;
  if (!d.m.length) { el.innerHTML = '<p class="pl-muted">No calls or notes yet.</p>'; return; }
  el.innerHTML = d.m.map(function(m) {
    var when = m.when ? new Date(m.when).toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '';
    return '<details class="pl-meet"><summary><b>' + escHtml(m.t) + '</b><small>' + escHtml(when) + (m.who ? ' &middot; ' + escHtml(m.who) : '') + (m.notes ? ' &middot; notes saved' : '') + '</small></summary>' +
      (m.q ? '<p><b>Questions to ask:</b><br>' + escHtml(m.q).replace(/\n/g, '<br>') + '</p>' : '') + (m.sum ? '<p><b>Summary:</b> ' + escHtml(m.sum) + '</p>' : '') +
      (m.steps && m.steps.length ? '<p><b>To-dos:</b></p><ol>' + m.steps.map(function(s) { return '<li>' + escHtml(s) + '</li>'; }).join('') + '</ol>' : '') +
      (m.notes ? '<details class="pl-notes"><summary>Full notes</summary><p>' + escHtml(m.notes).replace(/\n/g, '<br>') + '</p></details>' : '') +
      '<div class="pl-acts"><button type="button" class="btn-line" onclick="plNotesFor(\'' + m.id + '\')">Record or add notes</button><button type="button" class="lnk" onclick="plDelMeet(\'' + m.id + '\')">Remove</button></div></details>';
  }).join('');
}
function plNotesFor(mid) { var m = plLoad().m.filter(function(x) { return x.id === mid; })[0]; if (!m) return; document.getElementById('pl-rec-title').value = m.t; document.getElementById('pl-rec-text').value = m.notes || ''; document.getElementById('pl-rec-title').scrollIntoView({ behavior: 'smooth', block: 'center' }); }
function plDelMeet(mid) { if (!window.confirm('Remove this call and its notes?')) return; var d = plLoad(); d.m = d.m.filter(function(x) { return x.id !== mid; }); plSave(d); plRenderMeetings(); plRenderToday(); }
function plExport() {
  var blob = new Blob([JSON.stringify(plLoad(), null, 1)], { type: 'application/json' }), a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'my-hd-plan-backup.json'; document.body.appendChild(a); a.click(); a.remove();
  document.getElementById('pl-bk-msg').textContent = 'Backup saved to your downloads. Keep it somewhere safe; it may include private notes.';
}
function plImport(inp) {
  var f = inp.files && inp.files[0], msg = document.getElementById('pl-bk-msg'); if (!f) return;
  f.text().then(function(t) { var o = JSON.parse(t); if (!o || !Array.isArray(o.p)) throw 0; if (!window.confirm('Replace the plan on this device with the backup?')) return; plSave({ p: o.p, m: o.m || [], ct: o.ct || null, sv: o.sv || [] }); plRender(); msg.textContent = 'Your plan was restored.'; }).catch(function() { msg.textContent = 'That file did not look like a My HD Plan backup.'; });
  inp.value = '';
}
// "Add to My Plan" on guides: turns a guide's short version into a project.
function plFromGuide(gid) {
  try { localStorage.setItem('hdva_plan_stage', 'now'); } catch (e) {}
  var g = document.getElementById(gid); if (!g) return;
  var h = g.querySelector('h3'), items = [].map.call(g.querySelectorAll('.gd-short li'), function(li) { return li.textContent.trim(); });
  var d = plLoad(); if (d.p.some(function(p) { return p.src === 'guide:' + gid; })) { switchTab('plan', null); plRender(); return; }
  d.p.unshift({ id: plId(), src: 'guide:' + gid, icon: '&#128214;', t: h ? h.textContent.trim() : 'Guide', c: Date.now(), s: [{ id: plId(), t: 'Read the guide', h: '#' + gid, done: true, due: '', who: '' }].concat(items.map(function(t) { return { id: plId(), t: t.slice(0, 160), h: '', done: false, due: '', who: '' }; })) });
  plSave(d); switchTab('plan', null); plTab('projects'); plRender();
}
document.querySelectorAll('article.guide[id^="g-"], details.guide[id^="g-"]').forEach(function(g) {
  var sh = g.querySelector('.gd-short'); if (!sh) return;
  var b = document.createElement('button'); b.type = 'button'; b.className = 'pl-save'; b.innerHTML = '&#43; Add to My Plan'; b.setAttribute('aria-label', 'Add this guide to My Plan as a checklist');
  b.onclick = function() { plFromGuide(g.id); }; sh.insertAdjacentElement('afterend', b);
  var h3 = g.querySelector('h3, summary b, summary'); var w = document.createElement('span'); w.innerHTML = svBtn('guide', (h3 ? h3.textContent : 'Guide').trim().slice(0, 120), '#' + g.id, 'Guide on hdvaguide.org'); b.insertAdjacentElement('afterend', w.firstChild);
});
// ── TRIAL FINDER: plain-language fit check (checked against ClinicalTrials.gov, Dec 15 2026) ──
var TF = { who: '', tfc: null };
var TF_TRIALS = [
  { id: 'NCT07326709', name: 'INVEST-HD: votoplam (Novartis)', kind: 'Daily pill that lowers the HD protein', phase: 'Phase 3', st: 'now', near: 'VCU in Richmond, Georgetown (DC), Johns Hopkins (Baltimore), Duke and UNC (North Carolina), Vanderbilt (Nashville)', va: true,
    age: [21, 70], need: 'Early HD: full daily function (TFC of 13), mild movement signs, walking on your own. No past gene therapy or brain surgery for HD.', who: ['sym', 'gene'], fit: function(t) { return t === null ? 'maybe' : t >= 13 ? 'yes' : 'no'; } },
  { id: 'NCT07378644', name: 'FALCON-HD: SKY-0515 (Skyhawk)', kind: 'Daily pill that lowers the HD protein and PMS1', phase: 'Phase 2/3', st: 'now', near: 'Colorado, Massachusetts and Ohio so far; more U.S. sites are being added', va: false,
    age: [25, 120], need: 'Age 25 or older, TFC of 10 or more, some movement signs. No gene therapy ever. No suicidal thoughts or attempts in the past year.', who: ['sym'], fit: function(t) { return t === null ? 'maybe' : t >= 10 ? 'yes' : 'no'; } },
  { id: 'NCT07609108', name: 'PRECISE-HD: pridopidine (Prilenia)', kind: 'Daily pill to help brain cells stay healthy', phase: 'Phase 3', st: 'now', near: 'Duke (Durham, NC) and Vanderbilt now; Georgetown and Johns Hopkins opening soon', va: false,
    age: [23, 65], need: 'Clear HD symptoms that started at 21 or older, TFC of 7 or more, and needing some help day to day.', who: ['sym'], fit: function(t) { return t === null ? 'maybe' : t >= 7 && t <= 12 ? 'yes' : t >= 13 ? 'maybe' : 'no'; } },
  { id: 'NCT06826612', name: 'SPK-10001 gene therapy (Roche)', kind: 'One-time gene therapy given by brain surgery', phase: 'Phase 1/2', st: 'now', near: 'Massachusetts, Ohio and Pennsylvania', va: false,
    age: [25, 65], need: 'Early HD with some movement signs and early brain changes on MRI, TFC of 11 or more.', who: ['sym'], fit: function(t) { return t === null ? 'maybe' : t >= 11 ? 'yes' : 'no'; } },
  { id: 'NCT07451613', name: 'REGEN4HD: neural stem cells (UC Irvine)', kind: 'Stem cells placed in the brain by surgery', phase: 'Phase 1/2', st: 'now', near: 'California only', va: false,
    age: [18, 65], need: 'Adults with HD symptoms. Ask the UC Irvine team about stage and travel.', who: ['sym'], fit: function(t) { return t === null ? 'maybe' : t >= 7 ? 'maybe' : 'no'; } },
  { id: 'NCT07965763', name: 'Latus Bio gene therapy (AAV-miRNA)', kind: 'One-time gene therapy', phase: 'Phase 1/2', st: 'soon', near: 'Maryland (planned)', va: false,
    age: [25, 60], need: 'Early HD. Not enrolling yet.', who: ['sym', 'gene'], fit: function(t) { return t === null ? 'maybe' : t >= 11 ? 'maybe' : 'no'; } },
  { id: '', name: 'Brezosiran (Alnylam)', kind: 'Spinal injection about twice a year that lowers the HD protein', phase: 'Phase 3 planned for 2027', st: 'soon', near: 'Sites not announced yet', va: false,
    age: [18, 120], need: 'Details not posted yet. Ask your HD clinic to watch for it.', who: ['sym', 'gene'], fit: function() { return 'maybe'; } },
  { id: '', name: 'AMT-130 gene therapy (uniQure)', kind: 'One-time gene therapy given by brain surgery', phase: 'FDA decision expected May 2027', st: 'soon', near: 'Not enrolling new people now', va: false,
    age: [18, 120], need: 'If approved, your HD clinic will explain who can get it.', who: ['sym'], fit: function() { return 'maybe'; } },
  { id: '', name: 'Enroll-HD research study', kind: 'Yearly research visits, no study drug', phase: 'Observational', st: 'now', near: 'VCU, UVA and most HD clinics', va: true, url: 'https://www.enroll-hd.org/',
    age: [0, 120], need: 'Open to people with HD, gene carriers, people at risk, and family members. Being in Enroll-HD helps trials find you.', who: ['sym', 'gene', 'risk', 'fam'], fit: function() { return 'yes'; } }
];
function tfSet(k, b) {
  b.parentNode.querySelectorAll('button').forEach(function(x) { x.setAttribute('aria-checked', String(x === b)); });
  if (k === 'who') TF.who = b.getAttribute('data-v');
  if (k === 'tfc') TF.tfc = b.getAttribute('data-v') === '' ? null : +b.getAttribute('data-v');
  var q2 = document.getElementById('tf-q2'); if (q2) q2.hidden = TF.who === 'risk' || TF.who === 'fam';
  tfRun();
}
function tfRun() {
  var out = document.getElementById('tf-out'); if (!out || !TF.who) return;
  var age = +document.getElementById('tf-age').value || 0, t = (TF.who === 'sym' || TF.who === 'gene') ? TF.tfc : null;
  var rows = TF_TRIALS.map(function(tr) {
    var f = tr.who.indexOf(TF.who) < 0 ? 'no' : tr.fit(t);
    if (age && (age < tr.age[0] || age > tr.age[1])) f = 'no';
    if (TF.who === 'gene' && f === 'yes' && tr.id) f = 'maybe';
    return { tr: tr, f: f };
  });
  var rank = { yes: 0, maybe: 1, no: 2 };
  var card = function(r) {
    var tr = r.tr, label = r.f === 'yes' ? 'May fit you' : r.f === 'maybe' ? 'Ask your HD clinic' : 'Probably not right now';
    var link = tr.url || (tr.id ? 'https://clinicaltrials.gov/study/' + tr.id : '');
    return '<div class="tf-card tf-' + r.f + '"><span class="tf-fit">' + label + '</span><b>' + escHtml(tr.name) + '</b><span class="tf-kind">' + escHtml(tr.kind) + ' &middot; ' + escHtml(tr.phase) + '</span>' +
      '<p><b>Who it is for:</b> ' + escHtml(tr.need) + '</p><p><b>Nearest sites:</b> ' + escHtml(tr.near) + (tr.va ? ' <span class="tf-va">In Virginia</span>' : '') + '</p>' +
      '<div class="tf-acts">' + (link ? '<a href="' + link + '" target="_blank" rel="noopener">Full details</a>' : '') + svBtn('trial', tr.name, link || '#trials', tr.kind + ' · ' + tr.phase + (tr.va ? ' · In Virginia' : '')) + '<button type="button" class="lnk" onclick="tfToPlan(\'' + escHtml(tr.name).replace(/'/g, '') + '\')">Add to My Plan</button></div></div>';
  };
  var now = rows.filter(function(r) { return r.tr.st === 'now'; }).sort(function(a, b) { return rank[a.f] - rank[b.f]; });
  var soon = rows.filter(function(r) { return r.tr.st === 'soon'; }).sort(function(a, b) { return rank[a.f] - rank[b.f]; });
  var n = rows.filter(function(r) { return r.f === 'yes'; }).length;
  out.innerHTML = '<div class="tf-sum">' + (TF.who === 'risk' ? 'Most drug trials need a confirmed HD gene test. Enroll-HD welcomes people at risk, and our <a href="#g-testing">gene testing guide</a> can help you decide about testing.' :
    TF.who === 'fam' ? 'Family members can join Enroll-HD and help a loved one look for trials. Use "I have HD symptoms" to check trials for them.' :
    (t === null ? 'Without a TFC score we cannot narrow this much. Ask your HD clinic for your TFC, TMS (movement) and Independence Scale scores.' : (n ? n + ' trial' + (n > 1 ? 's' : '') + ' may fit. Bring this list to your HD clinic.' : 'No drug trials look like a fit right now. Enroll-HD still helps, and new trials open often.'))) + '</div>' +
    '<h4 class="tf-h4">Enrolling now</h4><div class="tf-grid">' + now.map(card).join('') + '</div>' +
    '<h4 class="tf-h4">Coming soon</h4><div class="tf-grid">' + soon.map(card).join('') + '</div>' +
    '<div class="tf-ask"><b>Questions to ask your HD clinic</b><ul><li>What are my TFC, Total Motor Score and Independence Scale scores?</li><li>Which of these trials could I qualify for, and which would you pick?</li><li>Would joining one trial keep me out of another later?</li><li>Who is the trial coordinator I should call?</li></ul><a href="#clinics">Find your HD clinic\'s trial contacts</a></div>';
}
function tfToPlan(name) {
  var d = plLoad();
  d.p.unshift({ id: plId(), icon: '&#128300;', t: 'Trial: ' + name, c: Date.now(), s: [['Ask my HD clinic if this trial fits me', '#clinics'], ['Get my TFC, motor and independence scores', ''], ['Call the trial coordinator', '#clinics'], ['Plan travel and who will come with me', ''], ['Read 2026 research in plain words', '#ev-research']].map(function(x) { return { id: plId(), t: x[0], h: x[1], done: false, due: '', who: '' }; }) });
  plSave(d); switchTab('plan', null); plTab('projects'); plRender();
}

// ── Shared Google Calendar (the family's own calendar; nothing is stored on our side) ──
var PL_CAL = 'hdva_plan_cal_v1';
function plCalGet() { try { return JSON.parse(localStorage.getItem(PL_CAL) || 'null'); } catch (e) { return null; } }
function plCalId(v) {
  v = String(v || '').trim(); var m;
  if ((m = v.match(/[?&]src=([^&]+)/))) v = decodeURIComponent(m[1]);
  else if ((m = v.match(/[?&]cid=([^&]+)/))) { try { v = atob(decodeURIComponent(m[1]).replace(/-/g, '+').replace(/_/g, '/')); } catch (e) { v = decodeURIComponent(m[1]); } }
  return /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(v) ? v : '';
}
function plCalSave() {
  var id = plCalId(document.getElementById('pl-cal-id').value), nm = document.getElementById('pl-cal-name').value.trim(), msg = document.getElementById('pl-cal-msg');
  if (!id) { msg.textContent = 'That does not look like a calendar ID. In Google Calendar open the calendar\'s Settings, then Integrate calendar, and copy the Calendar ID.'; return; }
  try { localStorage.setItem(PL_CAL, JSON.stringify({ id: id, n: nm.slice(0, 60) || 'Our care calendar' })); } catch (e) {} plCloudQueue();
  plCalRender();
}
function plCalForget() { try { localStorage.removeItem(PL_CAL); } catch (e) {} plCalRender(); }
function plCalRender() {
  var el = document.getElementById('pl-cal'); if (!el) return; var c = plCalGet();
  if (!c) {
    el.innerHTML = '<h3>Share a calendar with your helpers</h3><p>Keep every appointment in one Google Calendar that family and helpers can see and add to.</p>' +
      '<ol class="pl-how"><li><a href="https://calendar.google.com/calendar/r/settings/createcalendar" target="_blank" rel="noopener">Create a new Google calendar</a>, for example "Chris care calendar". Or use one you already have.</li><li>In that calendar\'s Settings, find <b>Integrate calendar</b> and copy the <b>Calendar ID</b>.</li><li>Paste it here. It is saved only on this device.</li></ol>' +
      '<label>Calendar ID<input id="pl-cal-id" placeholder="abc123@group.calendar.google.com"></label><label>Name (optional)<input id="pl-cal-name" placeholder="Our care calendar"></label><button type="button" class="btn-plum" onclick="plCalSave()">Connect this calendar</button><p id="pl-cal-msg" class="pl-muted" role="status"></p>';
    return;
  }
  var enc = encodeURIComponent(c.id), b64 = btoa(c.id).replace(/=+$/, '');
  el.innerHTML = '<h3>' + escHtml(c.n) + '</h3>' +
    '<div class="pl-row"><a class="btn-plum" href="https://calendar.google.com/calendar/r?cid=' + b64 + '" target="_blank" rel="noopener">Open the calendar</a><a class="btn-line" href="https://calendar.google.com/calendar/u/0/r/settings/calendar/' + b64 + '" target="_blank" rel="noopener">Invite people</a><a class="btn-line" href="https://calendar.google.com/calendar/render?action=TEMPLATE&src=' + enc + '" target="_blank" rel="noopener">Add an appointment</a></div>' +
    '<p class="pl-muted">To invite someone: open Invite people, go to <b>Share with specific people</b>, add their email and choose "Make changes to events" so they can add appointments too. When you add an appointment, pick this calendar in Google\'s calendar list.</p>' +
    '<iframe class="pl-cal-frame" title="' + escHtml(c.n) + ', upcoming appointments" src="https://calendar.google.com/calendar/embed?src=' + enc + '&mode=AGENDA&showTitle=0&showPrint=0&showTabs=0&showCalendars=0&ctz=America%2FNew_York" loading="lazy"></iframe>' +
    '<p class="pl-muted">If the list above is blank, you may need to be signed in to Google in this browser with an account that can see this calendar. <button type="button" class="lnk" onclick="plCalForget()">Disconnect</button></p>';
}
// ── Update a project from a text message, email or screenshot ──
// ── DAILY NEEDS CHECK: symptoms tied to daily activities (ADLs) and ICD-10 codes ──
// Codes checked against the FY2027 ICD-10-CM code set (Dec 2026). d: true = a diagnosis only a clinician can make.
var NA_ADL = { bathe: 'Bathing', dress: 'Dressing', toilet: 'Toileting', transfer: 'Getting in and out of bed or a chair', walk: 'Walking', eat: 'Eating',
  meds: 'Medicines', meals: 'Making meals', money: 'Money and bills', phone: 'Phone and appointments', ride: 'Getting places', house: 'Housework', shop: 'Shopping', safe: 'Safety at home' };
var NA_SYM = ['Not a problem', 'Sometimes', 'Often', 'Most days'];
var NA_HELP = ['Does it alone', 'Needs reminders or someone nearby', 'Needs hands-on help', 'Someone does it for them'];
var NA_SECTIONS = [
  { id: 'move', t: 'Movement', s: 'How HD affects the body', items: [
    { id: 'chorea', q: 'Unwanted jerky, twisting or dance-like movements (chorea)', adl: ['eat', 'dress', 'bathe', 'walk', 'meals'], w: 'has involuntary movements (chorea)', c: [['G10', 'Huntington\u2019s disease (chorea is part of this code)', 1], ['R25.8', 'Other abnormal involuntary movements', 1]], x: [['Tell the HD doctor how the movements affect daily tasks', '#clinics']] },
    { id: 'stiff', q: 'Stiff, tight or stuck muscles, or a twisted posture (dystonia, rigidity)', adl: ['dress', 'walk', 'transfer'], w: 'has stiff or twisting muscles', c: [['R29.3', 'Abnormal posture', 1], ['G24.9', 'Dystonia, unspecified', 2, 1], ['R25.2', 'Cramp and spasm', 1]], x: [['Ask about physical therapy for stiffness', '#clinics']] },
    { id: 'shake', q: 'Shaking, or restless legs that make it hard to sit or sleep', adl: [], w: 'has tremor or restless legs', c: [['R25.1', 'Tremor, unspecified', 1], ['G25.81', 'Restless legs syndrome', 2, 1]] },
    { id: 'hands', q: 'Clumsy hands: dropping things, trouble with buttons, utensils or writing', adl: ['dress', 'eat', 'meals', 'money'], w: 'has trouble with coordination and fine hand use', c: [['R27.8', 'Other lack of coordination', 1], ['R29.818', 'Other symptoms and signs involving the nervous system (motor impersistence)', 2]], x: [['Ask the HD clinic about an occupational therapy visit', '#clinics']] },
    { id: 'weak', q: 'Weakness or tiring quickly', adl: ['walk', 'transfer', 'house'], w: 'has weakness and tires quickly', c: [['R53.83', 'Other fatigue', 1], ['M62.81', 'Muscle weakness (generalized)', 1], ['M62.59', 'Muscle wasting and atrophy, multiple sites', 3, 1]] },
    { id: 'falls', q: 'Falls or near falls, losing balance', adl: ['walk', 'transfer', 'bathe'], w: 'has falls and poor balance', c: [['R26.81', 'Unsteadiness on feet', 1], ['R29.6', 'Repeated falls', 2], ['Z91.81', 'History of falling', 1]], x: [['Ask about physical therapy for balance and fall prevention', '#clinics'], ['Look at grab bars, a shower chair and other safety equipment', '#resources']] }
  ] },
  { id: 'bulbar', t: 'Swallowing, speech and weight', s: 'Mouth, throat and nutrition', items: [
    { id: 'swallow', q: 'Coughing or choking with food, drinks or pills', adl: ['eat'], w: 'coughs or chokes when eating or drinking', c: [['R13.10', 'Dysphagia, unspecified', 1], ['R13.12', 'Dysphagia, oropharyngeal phase (after a swallow study)', 2, 1]], x: [['Ask for a swallow evaluation with a speech therapist', '#clinics'], ['Read Swallowing and HD', '#g-swallow']] },
    { id: 'speech', q: 'Speech is hard to understand, or the voice has changed', adl: ['phone'], w: 'has speech that is hard to understand', c: [['R47.1', 'Dysarthria and anarthria', 1], ['R49.0', 'Dysphonia (voice changes)', 2]], x: [['Ask about speech therapy and communication aids', '#clinics']] },
    { id: 'weight', q: 'Losing weight without trying, or eating less', adl: ['eat'], w: 'is losing weight without trying', c: [['R63.4', 'Abnormal weight loss', 1], ['R63.0', 'Anorexia (loss of appetite)', 2], ['R63.30', 'Feeding difficulties, unspecified', 2], ['R62.7', 'Adult failure to thrive', 3, 1]], x: [['Ask the HD clinic about a dietitian and high-calorie foods', '#clinics']] }
  ] },
  { id: 'mind', t: 'Thinking', s: 'Memory, planning and awareness', items: [
    { id: 'memory', q: 'Forgetting recent things, appointments or conversations', adl: ['meds', 'phone', 'money'], w: 'has memory problems', c: [['R41.3', 'Other amnesia (memory loss)', 1]] },
    { id: 'plan', q: 'Trouble planning, starting or finishing tasks, or switching from one task to another', adl: ['meals', 'money', 'meds', 'house'], w: 'has trouble planning and starting tasks or switching between them', c: [['R41.844', 'Frontal lobe and executive function deficit', 1], ['F02.8-', 'Dementia due to another disease (the doctor picks the exact F02 code for severity and behavior, coded with G10)', 3, 1]], x: [['Make a power of attorney and health care directive while the person can still sign', '#planning']] },
    { id: 'focus', q: 'Trouble paying attention or following a conversation', adl: ['phone', 'ride'], w: 'has trouble focusing', c: [['R41.840', 'Attention and concentration deficit', 1]] },
    { id: 'space', q: 'Misjudging distances, bumping into things, or getting lost in familiar places', adl: ['walk', 'ride'], w: 'misjudges space and distance', c: [['R41.842', 'Visuospatial deficit', 1]] },
    { id: 'aware', q: 'Does not notice or believe their own changes (they may say they are fine)', adl: ['safe', 'meds'], w: 'has reduced awareness of their own symptoms (anosognosia), so they may say they are fine when they are not', c: [], nb: 'There is no ICD-10 code for anosognosia. Ask the doctor to write "reduced insight" in the notes; it explains why the person needs supervision even when they say they are fine.' }
  ] },
  { id: 'mood', t: 'Mood and behavior', s: 'Changes that come from HD in the brain', items: [
    { id: 'sad', q: 'Sad, hopeless or down', adl: [], w: 'has low mood', c: [['F06.31', 'Mood disorder due to known physiological condition with depressive features', 2, 1]], x: [['Tell the HD doctor about mood changes and ask about the HD psychiatrist or a counselor', '#clinics']] },
    { id: 'worry', q: 'Worry, nervousness or panic', adl: [], w: 'has anxiety', c: [['F06.4', 'Anxiety disorder due to known physiological condition', 2, 1]] },
    { id: 'irrit', q: 'Irritable, quick to anger, or outbursts', adl: ['safe'], w: 'has irritability and anger outbursts', c: [['R45.4', 'Irritability and anger', 1], ['R45.1', 'Restlessness and agitation', 2]], x: [['Make a behavior crisis plan', '#g-crisis']] },
    { id: 'swings', q: 'Mood swings, crying or laughing that does not fit the moment', adl: [], w: 'has mood swings', c: [['R45.86', 'Emotional lability', 1]] },
    { id: 'apathy', q: 'Lost interest, does not start things, stays in bed or in one chair', adl: ['bathe', 'dress', 'house'], w: 'has apathy and does not start tasks on their own', c: [['R45.3', 'Demoralization and apathy', 1]] },
    { id: 'impulse', q: 'Acts on impulse: spending, saying hurtful things, unsafe choices', adl: ['money', 'safe'], w: 'acts on impulse', c: [['R45.87', 'Impulsiveness', 1]], x: [['Look at protecting money: power of attorney, spending limits, ABLE account', '#planning']] },
    { id: 'stuck', q: 'Gets stuck on one idea, worry or routine and cannot let it go', adl: [], w: 'gets stuck on thoughts or routines (perseveration)', c: [['R46.81', 'Obsessive-compulsive behavior', 1]] },
    { id: 'psych', q: 'Sees or hears things others do not, or holds fixed false beliefs', adl: ['safe'], w: 'has hallucinations or false beliefs', c: [['F06.0', 'Psychotic disorder with hallucinations due to known physiological condition', 1, 1], ['F06.2', 'Psychotic disorder with delusions due to known physiological condition', 1, 1]], x: [['Call the HD doctor soon about hallucinations or false beliefs', '#clinics']] },
    { id: 'harm', q: 'Talks about not wanting to live, or about hurting themselves', adl: ['safe'], w: 'has talked about not wanting to live', c: [['R45.851', 'Suicidal ideations', 1]], crisis: 1 }
  ] },
  { id: 'body', t: 'Body and sleep', s: 'Sleep, temperature, pain and bladder', items: [
    { id: 'sleep', q: 'Trouble falling or staying asleep, or up at night', adl: [], w: 'has sleep problems', c: [['G47.00', 'Insomnia, unspecified', 1], ['G47.9', 'Sleep disorder, unspecified', 2]], x: [['Tell the HD doctor about sleep problems', '#clinics']] },
    { id: 'temp', q: 'Overheating, heavy sweating, or dry mouth', adl: [], w: 'overheats and sweats heavily', c: [['R61', 'Generalized hyperhidrosis (sweating)', 1], ['R68.89', 'Other general symptoms and signs (poor temperature control)', 1], ['R68.2', 'Dry mouth', 1], ['G90.9', 'Disorder of the autonomic nervous system, unspecified', 2, 1]] },
    { id: 'pain', q: 'Pain, sore muscles or back pain', adl: [], w: 'has ongoing pain', c: [['M79.10', 'Myalgia (muscle pain)', 1], ['M54.9', 'Back pain (dorsalgia), unspecified', 1], ['G89.29', 'Other chronic pain', 2, 1]] },
    { id: 'contin', q: 'Bladder or bowel accidents, or rushing to the bathroom', adl: ['toilet'], w: 'has bladder or bowel accidents', c: [['R32', 'Unspecified urinary incontinence', 1], ['N39.41', 'Urge incontinence', 1, 1], ['R15.9', 'Full incontinence of feces', 2]], x: [['Ask the doctor about bladder changes and supplies', '#clinics']] }
  ] },
  { id: 'adl', t: 'Daily care', s: 'Activities of daily living (ADLs)', help: 1, items: [
    { id: 'a_bathe', a: 'bathe', q: 'Bathing or showering', c: [['Z74.1', 'Need for assistance with personal care', 2]] },
    { id: 'a_dress', a: 'dress', q: 'Getting dressed', c: [['Z74.1', 'Need for assistance with personal care', 2]] },
    { id: 'a_toilet', a: 'toilet', q: 'Using the toilet and cleaning up', c: [['Z74.1', 'Need for assistance with personal care', 2]] },
    { id: 'a_transfer', a: 'transfer', q: 'Getting in and out of bed or a chair', c: [['Z74.09', 'Other reduced mobility', 1]] },
    { id: 'a_walk', a: 'walk', q: 'Walking and getting around the home', o: ['Walks alone', 'Needs someone nearby', 'Needs hands-on help or a walker', 'Uses a wheelchair or cannot walk'], c: [['R26.89', 'Other abnormalities of gait and mobility', 1], ['Z74.09', 'Other reduced mobility', 1], ['Z97.8', 'Presence of other specified devices (walker or other aid)', 2], ['Z99.3', 'Dependence on wheelchair', 3]] },
    { id: 'a_eat', a: 'eat', q: 'Eating: cutting food and getting it to the mouth', c: [['Z74.1', 'Need for assistance with personal care', 2]] }
  ] },
  { id: 'iadl', t: 'Running a home', s: 'Instrumental activities of daily living (IADLs)', help: 1, items: [
    { id: 'i_meds', a: 'meds', q: 'Taking medicines on time and the right dose', c: [['Z91.148', 'Noncompliance with medication regimen for other reason (only when caused by thinking changes)', 2, 1]], x: [['Set up a pill organizer, alarms or pharmacy blister packs', '']] },
    { id: 'i_meals', a: 'meals', q: 'Making meals safely', c: [['Z73.6', 'Limitation of activities due to disability', 2]] },
    { id: 'i_money', a: 'money', q: 'Handling money and paying bills', c: [['Z73.6', 'Limitation of activities due to disability', 2]] },
    { id: 'i_phone', a: 'phone', q: 'Using the phone and keeping appointments', c: [['Z73.6', 'Limitation of activities due to disability', 2]] },
    { id: 'i_ride', a: 'ride', q: 'Driving or getting to places', c: [['Z73.6', 'Limitation of activities due to disability', 2]], x: [['Book a driving evaluation', '#g-driving']] },
    { id: 'i_house', a: 'house', q: 'Housework and laundry', c: [['Z73.6', 'Limitation of activities due to disability', 2]] },
    { id: 'i_shop', a: 'shop', q: 'Shopping', c: [['Z73.6', 'Limitation of activities due to disability', 2]] }
  ] },
  { id: 'safety', t: 'Safety and support', s: 'Supervision and the caregiver', items: [
    { id: 's_alone', a: 'safe', q: 'Can they be left alone safely?', o: ['Yes, all day', 'For a few hours', 'Only for a short time', 'No, needs someone all the time'], sl: ['Can be alone all day', 'Can be alone a few hours', 'Can be alone only briefly', 'Needs someone there all the time'], w: 'cannot be left alone safely', c: [['Z74.3', 'Need for continuous supervision', 2]], x: [['Look into in-home care and the Medicaid CCC Plus waiver', '#g-inhome']] },
    { id: 's_help', q: 'Is there someone at home who can give all the help needed?', o: ['Yes', 'Mostly', 'Only part of the time', 'No one at home can'], w: 'does not have enough help at home', c: [['Z74.2', 'Need for assistance at home and no other household member able to render care', 3]], x: [['Look into in-home care and the Medicaid CCC Plus waiver', '#g-inhome']] },
    { id: 's_cg', q: 'How is the main caregiver holding up?', o: ['Doing okay', 'Stretched sometimes', 'Stretched often', 'At a breaking point'], w: 'has a caregiver who is stretched thin', c: [['Z63.6', 'Dependent relative needing care at home (used on the caregiver\u2019s own chart)', 2], ['Z73.3', 'Stress, not elsewhere classified (caregiver\u2019s chart)', 2]], x: [['Plan a break for the caregiver (respite)', '#g-respite'], ['Join an HD caregiver group', '#g-groups']] }
  ] }
];
var NA_ITEMS = {}; NA_SECTIONS.forEach(function(S) { S.items.forEach(function(it) { it.sec = S; NA_ITEMS[it.id] = it; }); });
function naGet(d) { d = d || plLoad(); var n = d.na; if (!n || typeof n !== 'object') n = {}; if (!n.cur) n.cur = { a: {}, n: {}, by: '', at: 0 }; if (!Array.isArray(n.hist)) n.hist = []; return n; }
function naOpts(it) { return it.o || (it.sec.help ? NA_HELP : NA_SYM); }
var naView = 'form', naOpen = 'move';
function naSet(id, v) {
  var d = plLoad(); d.na = naGet(d); var cur = d.na.cur;
  if (cur.a[id] === v) delete cur.a[id]; else cur.a[id] = v;
  cur.at = Date.now(); d.na.u = Date.now(); plSave(d);
  var el = document.querySelector('.na-item[data-id="' + id + '"]'); if (el) el.outerHTML = naItemHtml(NA_ITEMS[id], cur);
  naProgress(cur);
  var S = NA_ITEMS[id].sec, sm = document.querySelector('.na-sec[data-s="' + S.id + '"] .na-sec-n'); if (sm) sm.textContent = naSecCount(S, cur);
}
function naNote(id, v) { var d = plLoad(); d.na = naGet(d); v = String(v).trim().slice(0, 300); if (v) d.na.cur.n[id] = v; else delete d.na.cur.n[id]; d.na.cur.at = Date.now(); d.na.u = Date.now(); plSave(d); }
function naBy(v) { var d = plLoad(); d.na = naGet(d); d.na.cur.by = v; d.na.u = Date.now(); plSave(d); }
function naSecCount(S, cur) { var k = S.items.filter(function(it) { return cur.a[it.id] !== undefined; }).length; return k + ' of ' + S.items.length; }
function naProgress(cur) {
  var tot = Object.keys(NA_ITEMS).length, k = Object.keys(cur.a).filter(function(x) { return NA_ITEMS[x]; }).length, el = document.getElementById('na-prog');
  if (el) el.innerHTML = '<span class="pl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + tot + '" aria-valuenow="' + k + '" aria-label="Questions answered"><i style="width:' + Math.round(k * 100 / tot) + '%"></i></span><small>' + k + ' of ' + tot + ' answered</small>';
}
function naItemHtml(it, cur) {
  var v = cur.a[it.id], opts = naOpts(it), note = cur.n[it.id] || '';
  return '<div class="na-item" data-id="' + it.id + '"><p class="na-q">' + escHtml(it.q) + '</p><div class="na-opts" role="radiogroup" aria-label="' + escHtml(it.q) + '">' +
    opts.map(function(o, i) { return '<button type="button" role="radio" aria-checked="' + (v === i) + '" class="na-o l' + i + '" onclick="naSet(\'' + it.id + '\',' + i + ')">' + escHtml(o) + '</button>'; }).join('') + '</div>' +
    (it.crisis && v > 0 ? '<p class="na-crisis" role="alert"><b>If they might act on these thoughts, call or text 988 now</b> (Suicide and Crisis Lifeline), or call 911 in an emergency. Tell the HD doctor this week.</p>' : '') +
    (v > 0 ? '<label class="na-ex">An example helps doctors and Social Security understand (optional)<input value="' + escHtml(note) + '" placeholder="For example: fell twice in March getting out of the shower" onchange="naNote(\'' + it.id + '\',this.value)"></label>' : '') + '</div>';
}
function naRender() {
  var el = document.getElementById('na-root'); if (!el) return;
  var d = plLoad(), na = naGet(d), cur = na.cur;
  if (naView === 'sum') { el.innerHTML = naSummaryHtml(d, na, cur); return; }
  el.innerHTML = '<div class="na-intro"><h3>Daily needs check</h3><p>HD is often described as having symptoms of Parkinson\u2019s, Alzheimer\u2019s and ALS all at once: it affects movement, mind and mood together. Go through this together, the person with HD and a caregiver. Tap the answer that fits most days. It turns your answers into plain words, the daily activities that need help, and ICD-10 codes to bring to doctors, Social Security, Medicaid and the VA.</p>' +
    '<p class="na-fine">This is not a diagnosis. Only a doctor can diagnose and choose codes. People with HD often do not notice their own changes, so a caregiver\u2019s view matters.</p>' +
    '<div class="na-by" role="radiogroup" aria-label="Who is filling this in"><span class="pl-muted">Filled in by:</span>' + [['person', 'The person with HD'], ['cg', 'A caregiver'], ['both', 'Together']].map(function(b) { return '<button type="button" role="radio" aria-checked="' + (cur.by === b[0]) + '" onclick="naBy(\'' + b[0] + '\');naRender()">' + b[1] + '</button>'; }).join('') + '</div>' +
    '<div id="na-prog" class="na-prog"></div></div>' +
    NA_SECTIONS.map(function(S) {
      return '<details class="na-sec" data-s="' + S.id + '"' + (naOpen === S.id ? ' open' : '') + ' ontoggle="if(this.open)naOpen=\'' + S.id + '\'"><summary><span><b>' + escHtml(S.t) + '</b><small>' + escHtml(S.s) + '</small></span><span class="na-sec-n">' + naSecCount(S, cur) + '</span></summary>' +
        S.items.map(function(it) { return naItemHtml(it, cur); }).join('') + '</details>';
    }).join('') +
    '<div class="pl-row na-go"><button type="button" class="btn-plum" onclick="naView=\'sum\';naRender();document.getElementById(\'na-root\').scrollIntoView({behavior:\'smooth\'})">See the summary</button>' + (na.hist.length ? '<span class="pl-muted">Last saved ' + escHtml(new Date(na.hist[0].at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })) + '</span>' : '') + '</div>';
  naProgress(cur);
}
function naCompute(cur) {
  var adl = {}, sym = [], codes = {}, steps = [], words = [], crisis = false, aware = false;
  Object.keys(NA_ADL).forEach(function(k) { adl[k] = { lvl: -1, why: [] }; });
  NA_SECTIONS.forEach(function(S) { S.items.forEach(function(it) {
    var v = cur.a[it.id]; if (v === undefined) return;
    if (it.a && v >= adl[it.a].lvl) { adl[it.a].lvl = v; adl[it.a].lbl = (it.sl || naOpts(it))[v]; }
    if (v > 0) {
      if (!S.help && !it.o) { sym.push({ it: it, v: v }); (it.adl || []).forEach(function(a) { adl[a].why.push(it.w.replace(/^(has|is|gets) /, '').replace(/ \(.*\)/, '').split(',')[0]); }); }
      if (it.crisis) crisis = true; if (it.id === 'aware') aware = true;
      (it.c || []).forEach(function(c) { if (v >= c[2]) { var k = c[0]; if (!codes[k]) codes[k] = { c: k, t: c[1], d: !!c[3], from: [] }; codes[k].from.push(it.sec.help || it.o ? it.q : it.w); } });
      (it.x || []).forEach(function(x) { if (!steps.some(function(s) { return s[0] === x[0]; })) steps.push(x); });
      var ex = cur.n[it.id] ? ' For example: ' + cur.n[it.id].replace(/\.?$/, '.') : '';
      if (S.help) words.push(NA_ADL[it.a] + ': ' + ['', 'needs reminders or someone nearby', 'needs hands-on help', 'cannot do this; someone does it for them'][v] + '.' + ex);
      else if (it.o) words.push(it.w.charAt(0).toUpperCase() + it.w.slice(1) + ' (' + it.o[v].toLowerCase() + ').' + ex);
      else words.push(it.w.charAt(0).toUpperCase() + it.w.slice(1) + ', ' + NA_SYM[v].toLowerCase() + '.' + ex);
    }
  }); });
  return { adl: adl, sym: sym, codes: codes, steps: steps, words: words, crisis: crisis };
}
function naCodeList(r) {
  var list = Object.keys(r.codes).map(function(k) { return r.codes[k]; });
  var rank = function(c) { return c.c === 'G10' ? 0 : /^Z/.test(c.c) ? 3 : c.d ? 2 : 1; };
  list.sort(function(a, b) { return rank(a) - rank(b) || (a.c < b.c ? -1 : 1); });
  if (!r.codes.G10) list.unshift({ c: 'G10', t: 'Huntington\u2019s disease (main diagnosis, if diagnosed)', d: true, from: [] });
  return list;
}
function naSummaryHtml(d, na, cur) {
  var r = naCompute(cur), who = plCtGet(d).who || '', when = new Date(cur.at || Date.now()).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' });
  var answered = Object.keys(cur.a).length;
  if (!answered) return '<div class="na-intro"><p>No answers yet.</p><button type="button" class="btn-plum" onclick="naView=\'form\';naRender()">Start the check</button></div>';
  var lvlName = ['Does it alone', 'Reminders or someone nearby', 'Hands-on help', 'Someone does it for them'];
  var adlRows = Object.keys(NA_ADL).filter(function(k) { return r.adl[k].lvl > 0 || (r.adl[k].lvl < 0 && r.adl[k].why.length); }).map(function(k) {
    var a = r.adl[k], why = a.why.filter(function(x, i) { return a.why.indexOf(x) === i; });
    return '<tr><th scope="row">' + escHtml(NA_ADL[k]) + '</th><td class="na-l' + Math.max(a.lvl, 0) + '">' + (a.lvl > 0 ? escHtml(a.lbl || lvlName[a.lvl]) : 'Not rated yet') + '</td><td>' + (why.length ? escHtml(why.join('; ')) : '') + '</td></tr>';
  }).join('');
  var codes = naCodeList(r);
  var prev = na.hist[0], diff = '';
  if (prev && prev.at !== cur.at) {
    var worse = [], better = [];
    Object.keys(cur.a).forEach(function(k) { if (!NA_ITEMS[k] || prev.a[k] === undefined) return; if (cur.a[k] > prev.a[k]) worse.push(NA_ITEMS[k].q); else if (cur.a[k] < prev.a[k]) better.push(NA_ITEMS[k].q); });
    if (worse.length || better.length) diff = '<div class="na-box"><h4>Since the last check (' + escHtml(new Date(prev.at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })) + ')</h4>' + (worse.length ? '<p><b>Harder now:</b> ' + escHtml(worse.join('; ')) + '</p>' : '') + (better.length ? '<p><b>Easier now:</b> ' + escHtml(better.join('; ')) + '</p>' : '') + '</div>';
  }
  return '<div class="na-sum" id="na-sum">' +
    (r.crisis ? '<p class="na-crisis" role="alert"><b>If they might act on thoughts of not wanting to live, call or text 988 now</b>, or call 911 in an emergency.</p>' : '') +
    '<h3>Daily needs summary' + (who ? ' for ' + escHtml(who) : '') + '</h3><p class="pl-muted">' + escHtml(when) + (cur.by ? ' &middot; filled in by ' + ({ person: 'the person with HD', cg: 'a caregiver', both: 'the person with HD and a caregiver' })[cur.by] : '') + ' &middot; ' + answered + ' questions answered</p>' +
    '<div class="na-acts"><button type="button" class="btn-plum" onclick="naSaveCheck()">Save this check</button><button type="button" class="btn-line" onclick="naPrint()">Print or save as PDF</button><button type="button" class="btn-line" onclick="naCopy()">Copy as text</button>' + (r.steps.length ? '<button type="button" class="btn-line" onclick="naToPlan()">Add next steps to my checklist</button>' : '') + '<button type="button" class="lnk" onclick="naView=\'form\';naRender()">Change answers</button></div><p id="na-msg" class="pl-muted" role="status"></p>' +
    diff +
    (adlRows ? '<div class="na-box"><h4>Daily activities that need help</h4><div class="na-tw"><table class="na-t"><thead><tr><th scope="col">Activity</th><th scope="col">Help needed</th><th scope="col">Because of</th></tr></thead><tbody>' + adlRows + '</tbody></table></div></div>' : '') +
    (r.words.length ? '<div class="na-box"><h4>In plain words</h4><p class="na-fine">Use these sentences on forms and with doctors, Social Security, Medicaid and the VA.</p><ul class="na-words">' + r.words.map(function(w) { return '<li>' + escHtml(w) + '</li>'; }).join('') + '</ul>' + (cur.a.aware > 0 ? '<p class="na-fine">' + escHtml(NA_ITEMS.aware.nb) + '</p>' : '') + '</div>' : '') +
    '<div class="na-box"><h4>ICD-10 codes to talk about with the doctor</h4><p class="na-fine">Doctors use these codes in medical records. Bring this list so symptoms get written down; the doctor decides which codes fit. Codes marked <span class="na-dx">Doctor diagnosis</span> need a clinician\u2019s exam. In HD, mood and thinking codes are usually the "due to known physiological condition" kind, listed together with G10.</p>' +
      '<ul class="na-codes">' + codes.map(function(c) { return '<li><code>' + escHtml(c.c) + '</code><span>' + escHtml(c.t) + (c.d ? ' <span class="na-dx">Doctor diagnosis</span>' : '') + (c.from.length ? '<small>From: ' + escHtml(c.from.filter(function(x, i) { return c.from.indexOf(x) === i; }).join('; ')) + '</small>' : '') + '</span></li>'; }).join('') + '</ul></div>' +
    (r.steps.length ? '<div class="na-box"><h4>Helpful next steps</h4><ul class="na-steps">' + r.steps.map(function(s) { return '<li>' + plLink(s[1], s[0]) + '</li>'; }).join('') + '</ul></div>' : '') +
    '<p class="na-fine">Codes checked against the 2027 ICD-10-CM code set. This summary is general information, not medical or legal advice.</p></div>';
}
function naSaveCheck() {
  var d = plLoad(); d.na = naGet(d); var c = d.na.cur; if (!Object.keys(c.a).length) return;
  c.at = Date.now(); var snap = { at: c.at, by: c.by, a: JSON.parse(JSON.stringify(c.a)), n: JSON.parse(JSON.stringify(c.n)) };
  if (d.na.hist[0] && JSON.stringify(d.na.hist[0].a) === JSON.stringify(snap.a) && JSON.stringify(d.na.hist[0].n) === JSON.stringify(snap.n)) d.na.hist[0] = snap; else d.na.hist.unshift(snap);
  d.na.hist = d.na.hist.slice(0, 24); d.na.u = Date.now(); plSave(d); plRenderToday();
  var m = document.getElementById('na-msg'); if (m) m.textContent = 'Saved. Do it again in a few months, or after a big change, to see what changed.';
}
function naText() {
  var d = plLoad(), na = naGet(d), cur = na.cur, r = naCompute(cur), who = plCtGet(d).who || '';
  var out = ['DAILY NEEDS SUMMARY' + (who ? ' FOR ' + who.toUpperCase() : ''), new Date(cur.at || Date.now()).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' }), ''];
  var rows = Object.keys(NA_ADL).filter(function(k) { return r.adl[k].lvl > 0; });
  if (rows.length) { out.push('DAILY ACTIVITIES THAT NEED HELP'); rows.forEach(function(k) { var a = r.adl[k]; out.push('- ' + NA_ADL[k] + ': ' + (a.lbl || NA_HELP[a.lvl]).toLowerCase() + (a.why.length ? ' (because of ' + a.why.filter(function(x, i) { return a.why.indexOf(x) === i; }).join('; ') + ')' : '')); }); out.push(''); }
  if (r.words.length) { out.push('IN PLAIN WORDS'); r.words.forEach(function(w) { out.push('- ' + w); }); out.push(''); }
  out.push('ICD-10 CODES TO TALK ABOUT WITH THE DOCTOR (the doctor decides which fit)');
  naCodeList(r).forEach(function(c) { out.push('- ' + c.c + ' ' + c.t + (c.d ? ' [doctor diagnosis]' : '')); });
  out.push('', 'Made with My HD Plan at hdvaguide.org. Not medical advice.');
  return out.join('\n');
}
function naCopy() { var t = naText(), m = document.getElementById('na-msg'); if (navigator.clipboard) navigator.clipboard.writeText(t).then(function() { if (m) m.textContent = 'Copied. Paste it into an email, a form or a note.'; }, function() { prompt('Copy this:', t); }); else prompt('Copy this:', t); }
function naPrint() {
  var el = document.getElementById('na-sum'); if (!el) return;
  var w = window.open('', '_blank'); if (!w) { window.print(); return; }
  var html = el.innerHTML.replace(/<div class="na-acts">[\s\S]*?<\/div><p id="na-msg"[^>]*><\/p>/, '');
  w.document.write('<!doctype html><meta charset="utf-8"><title>Daily needs summary</title><style>body{font:12pt/1.45 Arial,sans-serif;color:#111;max-width:7.5in;margin:.5in auto}h3{font-size:18pt;margin:0 0 4px}h4{font-size:13pt;margin:18px 0 6px;border-bottom:1px solid #999}table{border-collapse:collapse;width:100%}th,td{border:1px solid #bbb;padding:5px 7px;text-align:left;vertical-align:top;font-size:11pt}ul{padding-left:20px}li{margin:3px 0}code{font-weight:700;margin-right:8px}small{display:block;color:#555}.na-dx{font-size:9pt;border:1px solid #777;border-radius:4px;padding:0 4px}.na-fine,.pl-muted{color:#444;font-size:10pt}.na-codes li span{display:inline}</style>' + html);
  w.document.close(); w.focus(); setTimeout(function() { w.print(); }, 300);
}
function naToPlan() {
  var r = naCompute(naGet().cur); if (!r.steps.length) return;
  var d = plLoad(), cf = ''; try { cf = localStorage.getItem('hdva_plan_for') || ''; } catch (e) {}
  var ex = d.p.filter(function(p) { return p.src === 'needs'; })[0];
  if (ex) { r.steps.forEach(function(s) { if (!ex.s.some(function(x) { return x.t === s[0]; })) ex.s.push({ id: plId(), t: s[0], h: s[1], done: false, due: '', who: '' }); }); }
  else d.p.unshift({ id: plId(), src: 'needs', f: cf, icon: '&#129658;', t: 'Follow up on the daily needs check', c: Date.now(), s: r.steps.map(function(s) { return { id: plId(), t: s[0], h: s[1], done: false, due: '', who: '' }; }) });
  plSave(d); var m = document.getElementById('na-msg'); if (m) m.innerHTML = 'Added to your checklist. <button type="button" class="lnk" onclick="plTab(\'projects\')">See it</button>';
  plRender();
}
var plUpdImgs = [], plUpdPid = '', plUpdProposal = null;
function plImgToB64(file) {
  return new Promise(function(resolve) {
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function() {
      var s = Math.min(1, 1500 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.85).split(',')[1]);
    };
    img.onerror = function() { resolve(''); }; img.src = url;
  });
}
function plUpdOpen(pid) {
  var d = plLoad(); plUpdImgs = []; plUpdProposal = null; plUpdPid = pid || (d.p[0] && d.p[0].id) || '';
  if (!d.p.length) { plTab('add'); return; }
  openReader('Update my plan', '#5B2D8E', '<h2 id="rd-title">Update from a text, email or screenshot</h2><div class="rd-body">' +
    '<p>Paste a text message or email, or add screenshots. We read it and suggest what to check off and what to add. Nothing changes until you say yes.</p>' +
    '<form class="fx" onsubmit="event.preventDefault();plUpdRead()">' +
    '<label>Which project<select id="pl-upd-p">' + d.p.map(function(p) { return '<option value="' + p.id + '"' + (p.id === plUpdPid ? ' selected' : '') + '>' + escHtml(p.t) + '</option>'; }).join('') + '</select></label>' +
    '<label>Paste the message here<textarea id="pl-upd-text" rows="6" placeholder="Paste a text or email. You can also paste a screenshot here."></textarea></label>' +
    '<div class="pl-row"><label class="btn-line pk-file">Add screenshots<input type="file" accept="image/*" multiple onchange="plUpdFiles(this.files);this.value=\'\'"></label><button type="button" class="btn-line" onclick="plDictate(\'pl-upd-text\', this)">Talk</button></div>' +
    '<div id="pl-upd-thumbs" class="pl-thumbs"></div>' +
    '<button class="btn-plum" type="submit">Read it and suggest updates</button><div id="pl-upd-out" role="status" aria-live="polite"></div>' +
    '<p class="su-privacy">Your message is sent to an AI service to read it. Cover or crop out Social Security, bank or other private numbers first.</p></form></div>');
  var ta = document.getElementById('pl-upd-text');
  ta.addEventListener('paste', function(e) { var items = (e.clipboardData && e.clipboardData.files) || []; if (items.length) { e.preventDefault(); plUpdFiles(items); } });
}
function plUpdFiles(files) {
  [].slice.call(files || []).filter(function(f) { return /^image\//.test(f.type); }).slice(0, 4 - plUpdImgs.length).forEach(function(f) {
    plImgToB64(f).then(function(b) { if (!b) return; plUpdImgs.push(b); plUpdThumbs(); });
  });
}
function plUpdThumbs() {
  var el = document.getElementById('pl-upd-thumbs'); if (!el) return;
  el.innerHTML = plUpdImgs.map(function(b, i) { return '<span><img src="data:image/jpeg;base64,' + b + '" alt="Screenshot ' + (i + 1) + '"><button type="button" aria-label="Remove screenshot ' + (i + 1) + '" onclick="plUpdImgs.splice(' + i + ',1);plUpdThumbs()">&times;</button></span>'; }).join('');
}
var PL_SYS_UPD = 'You help a family update a Huntington\'s disease to-do list from a text message, email or screenshot. Today is ' + new Date().toISOString().slice(0, 10) + '. Compare the message with the current steps. Only use what the message actually says. Plain words, no em dashes. Reply ONLY with JSON: {"summary": "1 to 2 sentences on what the message says", "done": ["ids of steps the message shows are finished"], "update": [{"id": "step id", "due": "YYYY-MM-DD or empty", "who": "name or empty"}], "add": [{"t": "new step starting with a verb", "due": "YYYY-MM-DD or empty", "who": "name or empty", "g": "topic from the existing topics, or empty"}]}. Leave lists empty when nothing applies.';
function plUpdRead() {
  var pid = document.getElementById('pl-upd-p').value, txt = document.getElementById('pl-upd-text').value.trim(), out = document.getElementById('pl-upd-out');
  var d = plLoad(), p = plFind(d, pid); if (!p) return; plUpdPid = pid;
  if (!txt && !plUpdImgs.length) { out.innerHTML = '<p class="pl-muted">Paste a message or add a screenshot first.</p>'; return; }
  out.innerHTML = '<p class="pl-muted">Reading it...</p>';
  var steps = p.s.map(function(s) { return s.id + ' | ' + (s.done ? 'DONE' : 'open') + ' | ' + (s.g ? s.g + ' | ' : '') + s.t + (s.due ? ' | due ' + s.due : '') + (s.who ? ' | ' + s.who : ''); }).join('\n');
  var content = plUpdImgs.map(function(b) { return { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: b } }; });
  content.push({ type: 'text', text: 'Project: ' + p.t + '\nCurrent steps (id | status | topic | step | due | who):\n' + steps + '\n\nMessage:\n' + (txt || '(see screenshots)').slice(0, 12000) });
  fetch(PROXY_BASE + '/api/claude', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: AI_MODEL, max_tokens: 1500, system: PL_SYS_UPD, messages: [{ role: 'user', content: content }] }) })
    .then(function(r) { return r.json(); }).then(function(j) {
      if (j.error) throw new Error('ai');
      var o = plJSON(aiText(j)); if (!o) throw new Error('parse');
      var byId = {}; p.s.forEach(function(s) { byId[s.id] = s; });
      o.done = (o.done || []).filter(function(id) { return byId[id] && !byId[id].done; });
      o.update = (o.update || []).filter(function(u) { return byId[u.id] && (u.due || u.who); });
      o.add = (o.add || []).filter(function(a) { return a && a.t; }).slice(0, 10);
      plUpdProposal = o;
      if (!o.done.length && !o.update.length && !o.add.length) { out.innerHTML = '<div class="pl-reply"><p>' + escHtml(o.summary || '') + '</p><p>No changes to the steps were found. You can still save it as a note.</p><button type="button" class="btn-line" onclick="plUpdApply()">Save as a note</button></div>'; return; }
      var row = function(k, i, html) { return '<label class="pl-prop"><input type="checkbox" checked data-k="' + k + '" data-i="' + i + '"><span>' + html + '</span></label>'; };
      out.innerHTML = '<div class="pl-reply"><p>' + escHtml(o.summary || '') + '</p>' +
        (o.done.length ? '<p><b>Check off</b></p>' + o.done.map(function(id, i) { return row('done', i, escHtml(byId[id].t)); }).join('') : '') +
        (o.update.length ? '<p><b>Update</b></p>' + o.update.map(function(u, i) { return row('update', i, escHtml(byId[u.id].t) + ' <small>' + (u.due ? 'for ' + escHtml(plNice(u.due)) : '') + (u.due && u.who ? ', ' : '') + (u.who ? escHtml(u.who) : '') + '</small>'); }).join('') : '') +
        (o.add.length ? '<p><b>Add new steps</b></p>' + o.add.map(function(a, i) { return row('add', i, escHtml(a.t) + (a.due || a.who ? ' <small>' + (a.due ? 'for ' + escHtml(plNice(a.due)) : '') + (a.due && a.who ? ', ' : '') + (a.who ? escHtml(a.who) : '') + '</small>' : '')); }).join('') : '') +
        '<div class="pl-row"><button type="button" class="btn-plum" onclick="plUpdApply()">Update my plan</button></div></div>';
    }).catch(function() { out.innerHTML = '<p class="pl-muted">Sorry, I could not read that just now. Please try again in a minute.</p>'; });
}
function plUpdApply() {
  var o = plUpdProposal; if (!o) return;
  var keep = function(k, i) { var c = document.querySelector('#pl-upd-out input[data-k="' + k + '"][data-i="' + i + '"]'); return !c || c.checked; };
  var d = plLoad(), p = plFind(d, plUpdPid); if (!p) return; var n = 0;
  (o.done || []).forEach(function(id, i) { if (!keep('done', i)) return; p.s.forEach(function(s) { if (s.id === id) { s.done = true; s.doneAt = Date.now(); n++; } }); });
  (o.update || []).forEach(function(u, i) { if (!keep('update', i)) return; p.s.forEach(function(s) { if (s.id === u.id) { if (/^\d{4}-\d{2}-\d{2}$/.test(u.due || '')) s.due = u.due; if (u.who) s.who = String(u.who).slice(0, 60); n++; } }); });
  (o.add || []).forEach(function(a, i) { if (!keep('add', i)) return; p.s.push({ id: plId(), t: String(a.t).slice(0, 200), h: '', g: String(a.g || '').slice(0, 40), done: false, due: /^\d{4}-\d{2}-\d{2}$/.test(a.due || '') ? a.due : '', who: String(a.who || '').slice(0, 60) }); n++; });
  p.log = (p.log || []); p.log.unshift({ at: Date.now(), t: String(o.summary || 'Update added').slice(0, 400) }); p.log = p.log.slice(0, 50);
  plSave(d); plUpdProposal = null; plUpdImgs = [];
  var out = document.getElementById('pl-upd-out'); if (out) out.innerHTML = '<p><b>Done.</b> ' + n + ' change' + (n === 1 ? '' : 's') + ' made to your plan.</p><button type="button" class="btn-line" onclick="closeReader&&closeReader()">Close</button>';
  plRender();
}
plOpenShared();
plCtOpenShared();

// ════════ PERSONAL HD PROFILE: personas, intake, report, quick questions (Noom meets 23andMe, for HD) ════════
var ME_Q = [
  { id: 'for', q: 'Who are you here for?', sub: 'This helps us show what matters to you.', opts: [['me', 'Myself'], ['care', 'Someone I care for'], ['child', 'My child'], ['family', 'A family member or friend'], ['pro', 'I work with HD families']] },
  { id: 'status', q: 'Where are you with HD?', sub: 'Pick the closest one. For someone you care for, answer for them.', when: function(p) { return p['for'] !== 'pro'; }, opts: [['sym', 'Has HD symptoms'], ['pos', 'Tested positive, no symptoms yet'], ['risk', 'At risk, has not tested'], ['testing', 'Thinking about testing'], ['jhd', 'Juvenile HD (symptoms before age 20)'], ['unsure', 'Not sure']] },
  { id: 'stage', q: 'How are day-to-day things going?', sub: 'Every person with HD is different.', when: function(p) { return p.status === 'sym' || p.status === 'jhd'; }, opts: [['early', 'Mostly independent, still working or driving'], ['middle', 'Needs some help with daily life'], ['late', 'Needs help with most things'], ['unsure', 'Not sure']] },
  { id: 'age', q: 'How old is the person with or at risk for HD?', when: function(p) { return p['for'] !== 'pro'; }, opts: [['u18', 'Under 18'], ['18-25', '18 to 25'], ['26-45', '26 to 45'], ['46-64', '46 to 64'], ['65', '65 or older']] },
  { id: 'concerns', q: 'What is on your mind right now?', sub: 'Pick as many as you like.', multi: true, opts: [['money', 'Money and benefits'], ['insurance', 'Health or life insurance'], ['doctor', 'Finding a doctor who knows HD'], ['home', 'Help at home'], ['legal', 'Legal papers and planning'], ['work', 'Work'], ['driving', 'Driving and safety'], ['mood', 'Mood, worry or behavior changes'], ['food', 'Eating, swallowing or weight'], ['research', 'Research and clinical trials'], ['family', 'Telling family or gene risk'], ['alone', 'Feeling alone'], ['burnout', 'Caregiver stress']] },
  { id: 'region', q: 'Where in Virginia are you?', sub: 'So we can show help nearby.', opts: [['richmond', 'Richmond and Central Virginia'], ['cville', 'Charlottesville and Shenandoah Valley'], ['roanoke', 'Roanoke and Southwest'], ['hampton', 'Hampton Roads and Williamsburg'], ['nova', 'Northern Virginia'], ['southside', 'Southside'], ['outside', 'Outside Virginia']] },
  { id: 'facts', q: 'Do any of these fit?', sub: 'Pick any that apply, including things you already have, so we do not suggest them again.', multi: true, when: function(p) { return p['for'] !== 'pro'; }, opts: [['vet', 'A veteran is involved'], ['vahc', 'Enrolled in VA health care'], ['ssdi', 'Already gets SSDI or SSI'], ['medicaid', 'Has Medicaid'], ['waiver', 'Has Medicaid waiver help at home'], ['medicare', 'Has Medicare'], ['hdclinic', 'Already sees an HD clinic'], ['working', 'Still working'], ['alone', 'Lives alone'], ['kids', 'Children at home'], ['none', 'None of these']] },
  { id: 'learn', q: 'How do you like to learn?', multi: true, opts: [['read', 'Short reads'], ['video', 'Videos'], ['people', 'Talking with people'], ['check', 'Checklists']] },
  { id: 'name', q: 'What should we call you?', sub: 'Optional. Just for a friendly hello.', text: true }
];
var PERSONAS = {
  'living-early': { icon: '&#127793;', name: 'Living with early HD', blurb: 'You are still doing most things on your own. This is the best time to build your team and get plans in place, at your own pace.', needs: ['An HD specialty team that knows you', 'Keeping your job and insurance as long as it works for you', 'Legal and money plans while decisions are easier', 'Support for mood and worry', 'A way into research'], goals: ['hd-team', 'social-worker', 'insurance', 'policies', 'poa', 'directive', 'work', 'care-partner', 'mental-health', 'trial', 'driving', 'contacts'], learn: ['start', 'money', 'research', 'food'] },
  'living-middle': { icon: '&#129309;', name: 'Living with HD and needing more help', blurb: 'Daily life takes more help now. The right benefits and supports at home can make a big difference.', needs: ['Income support and benefits', 'Help at home', 'Safety at home and on the road', 'Safe eating and enough calories', 'Staying connected'], goals: ['social-worker', 'ssdi', 'home', 'home-safety', 'swallow', 'contacts', 'care-partner', 'mental-health', 'community', 'driving', 'poa', 'directive'], learn: ['care', 'money', 'food', 'stories'] },
  'living-late': { icon: '&#128155;', name: 'Full-time care', blurb: 'Care is needed for most of the day. Focus on comfort, safety and support for the whole family.', needs: ['Enough help at home, or the right care setting', 'Safe eating and nutrition', 'Comfort and planning ahead', 'Breaks and support for caregivers'], goals: ['home', 'swallow', 'contacts', 'mental-health', 'community', 'social-worker'], learn: ['care', 'food', 'guides', 'stories'] },
  'caregiver': { icon: '&#129730;', name: 'Caring for someone with HD', blurb: 'You are doing important, hard work. Let us help with the paperwork, the help at home, and care for you too.', needs: ['Understanding what is happening and what comes next', 'Benefits, paperwork and the authority to help', 'Help at home and getting paid as a family caregiver', 'Breaks (respite) and your own support', 'A care team you can call'], goals: ['social-worker', 'contacts', 'poa', 'directive', 'ssdi', 'home', 'mental-health', 'community', 'organize', 'home-safety', 'swallow'], extra: ['paid', 'respite'], learn: ['care', 'money', 'food', 'stories'] },
  'premanifest': { icon: '&#129516;', name: 'Gene positive, no symptoms yet', blurb: 'You have time to plan calmly. Protect your options, stay healthy, and help shape research if you want to.', needs: ['Protecting insurance and income options', 'A baseline visit with an HD team', 'Research and Enroll-HD, if you choose', 'Healthy habits and support for worry', 'Family planning information'], goals: ['policies', 'insurance', 'hd-team', 'trial', 'poa', 'directive', 'organize', 'mental-health', 'community', 'family'], learn: ['start', 'research', 'food', 'money'] },
  'at-risk': { icon: '&#129517;', name: 'At risk for HD', blurb: 'Whether and when to test is your choice. Here is what to know first, and people who understand.', needs: ['Information to decide about testing, at your pace', 'Insurance to think about before testing', 'Genetic counseling', 'People who understand'], goals: ['policies', 'mental-health', 'community', 'family', 'trial'], extra: ['testing'], learn: ['start', 'research', 'stories', 'food'] },
  'young': { icon: '&#11088;', name: 'Young person in an HD family', blurb: 'You are not alone. There are other young people who get it, and help made just for you.', needs: ['Clear, age-right information', 'Friends who understand', 'Someone to talk to', 'Knowing testing can wait until you are ready'], goals: ['community', 'mental-health', 'family'], learn: ['stories', 'start', 'research'] },
  'jhd-parent': { icon: '&#127752;', name: 'Parent of a child with juvenile HD', blurb: 'Juvenile HD is rare, and you should not have to figure it out alone. Here is where to start.', needs: ['A care team that knows juvenile HD', 'School supports and benefits for children', 'Help at home and breaks for you', 'Support for siblings'], goals: ['hd-team', 'social-worker', 'contacts', 'home', 'ssdi', 'mental-health', 'community'], extra: ['respite'], learn: ['care', 'money', 'stories'] },
  'family-support': { icon: '&#128588;', name: 'Family member or friend', blurb: 'Thank you for showing up. Small, steady help means a lot.', needs: ['Understanding HD', 'Simple ways to help', 'Support for yourself'], goals: ['community', 'mental-health'], extra: ['helper'], learn: ['start', 'stories', 'care'] },
  'pro': { icon: '&#129658;', name: 'Professional', blurb: 'Thank you for caring for Virginia HD families. Here are the clinics, programs and guides to share.', needs: ['Referral options and HD centers', 'Programs families qualify for', 'Plain-language guides to share'], goals: [], extra: ['care-team'], learn: ['start', 'care', 'money', 'research'] },
  'exploring': { icon: '&#128075;', name: 'Learning about HD', blurb: 'Welcome. Start with the basics, then explore what fits.', needs: ['The basics of HD', 'Where to get help in Virginia'], goals: ['hd-team', 'community'], learn: ['start', 'stories'] }
};
var ME_CONCERN = { money: ['ssdi', 'insurance'], insurance: ['insurance', 'policies'], doctor: ['hd-team'], home: ['home'], legal: ['poa', 'directive', 'will'], work: ['work'], driving: ['driving'], mood: ['mental-health'], food: ['swallow'], research: ['trial'], family: ['family'], alone: ['community'], burnout: ['mental-health'] };
var ME_QQ = [
  { id: 'clinic', q: 'Do you (or your loved one) see an HD specialty clinic?', opts: [['yes', 'Yes'], ['no', 'Not yet'], ['unsure', 'Not sure']], add: { no: ['hd-team'], unsure: ['hd-team'] }, when: function(p) { return p['for'] !== 'pro' && p.status !== 'risk'; } },
  { id: 'sw', q: 'Have you met an HD social worker?', opts: [['yes', 'Yes'], ['no', 'Not yet']], add: { no: ['social-worker'] }, when: function(p) { return p['for'] !== 'pro'; } },
  { id: 'partner', q: 'Is there someone who helps with appointments and paperwork?', opts: [['yes', 'Yes'], ['no', 'Not yet']], add: { no: ['care-partner'] }, when: function(p) { return p['for'] === 'me'; } },
  { id: 'poa', q: 'Is a durable power of attorney in place?', opts: [['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']], add: { no: ['poa'], unsure: ['poa'] }, when: function(p) { return p['for'] !== 'pro' && p.age !== 'u18'; } },
  { id: 'ad', q: 'Is there a written advance directive for health care wishes?', opts: [['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']], add: { no: ['directive'], unsure: ['directive'] }, when: function(p) { return p['for'] !== 'pro' && p.age !== 'u18'; } },
  { id: 'card', q: 'Do you carry an HD emergency card?', opts: [['yes', 'Yes'], ['no', 'No']], add: { no: ['contacts'] }, when: function(p) { return p.status === 'sym' || p.status === 'jhd'; } },
  { id: 'swallow', q: 'Any coughing or choking at meals lately?', opts: [['yes', 'Yes'], ['no', 'No']], add: { yes: ['swallow'] }, tip: { yes: 'Tell the HD team soon. A speech therapist can check swallowing and make meals safer.' }, when: function(p) { return p.status === 'sym' || p.status === 'jhd'; } },
  { id: 'weight', q: 'Any weight loss that was not planned?', opts: [['yes', 'Yes'], ['no', 'No']], add: { yes: ['swallow'] }, tip: { yes: 'Weight loss is common in HD. See Food and brain health for extra-calorie ideas, and ask for a dietitian.' }, when: function(p) { return p.status === 'sym' || p.status === 'jhd'; } },
  { id: 'drive', q: 'Is the person with HD still driving?', opts: [['yes', 'Yes'], ['no', 'No']], add: { yes: ['driving'] }, when: function(p) { return p.status === 'sym' && p.age !== 'u18'; } },
  { id: 'enroll', q: 'Have you heard of Enroll-HD, the research study families can join?', opts: [['yes', 'Yes, joined'], ['heard', 'Heard of it'], ['no', 'No']], add: { heard: ['trial'], no: ['trial'] }, when: function(p) { return p['for'] !== 'pro'; } },
  { id: 'lifeins', q: 'Do you have life, disability or long-term care insurance?', opts: [['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']], add: { no: ['policies'], unsure: ['policies'] }, when: function(p) { return p.status === 'pos' || p.status === 'risk' || p.status === 'testing' || (p.status === 'sym' && p.stage === 'early'); } },
  { id: 'people', q: 'Do you feel you have people to lean on?', opts: [['yes', 'Yes'], ['some', 'Some'], ['no', 'Not really']], add: { no: ['community'], some: ['community'] } },
  { id: 'break', q: 'As a caregiver, have you had a real break in the last month?', opts: [['yes', 'Yes'], ['no', 'No']], add: { no: ['mental-health'] }, xtra: { no: ['respite'] }, when: function(p) { return p['for'] === 'care' || p['for'] === 'child'; } },
  { id: 'mood', q: 'In the last two weeks, have worry, sadness or irritability been hard to manage?', opts: [['yes', 'Yes'], ['some', 'Sometimes'], ['no', 'No']], add: { yes: ['mental-health'], some: ['mental-health'] }, tip: { yes: 'Thank you for sharing. These are common with HD and treatable. In a crisis, call or text 988.' } }
];
var REGION_HELP = {
  richmond: ['VCU Health Huntington Disease Program', "goCenter('vcu')"], cville: ['UVA Health HD Program', "goCenter('uva')"], roanoke: ['Carilion Clinic HD Program', "goCenter('carilion')"],
  hampton: ['HD doctors in Hampton Roads and Williamsburg', "switchTab('clinics',null);setTimeout(function(){goRegion('hamptonroads')},80)"], nova: ['HD care in Northern Virginia', "switchTab('clinics',null);setTimeout(function(){goRegion('northernva')},80)"],
  southside: ['VCU and Carilion HD programs', "switchTab('clinics',null)"], outside: ['HD clinics near Virginia', "switchTab('clinics',null)"]
};
var REGION_DIR = { richmond: 'Richmond', cville: 'Charlottesville', roanoke: 'Roanoke', hampton: 'Hampton Roads', nova: 'Northern Virginia', southside: 'Virginia', outside: 'Virginia' };
function meGet(d) { d = d || plLoad(); return d.prof || null; }
function mePersona(p) {
  if (!p) return null;
  if (p['for'] === 'pro') return 'pro';
  if (p.status === 'jhd' || (p['for'] === 'child' && p.status === 'sym')) return p['for'] === 'me' ? 'young' : 'jhd-parent';
  if (p['for'] === 'me' && (p.age === 'u18' || p.age === '18-25') && p.status !== 'sym') return 'young';
  if (p.status === 'sym') { var st = p.stage === 'late' ? 'late' : p.stage === 'middle' ? 'middle' : 'early'; if (p['for'] === 'me') return 'living-' + st; return st === 'late' ? 'living-late' : 'caregiver'; }
  if (p.status === 'pos') return p['for'] === 'me' ? 'premanifest' : 'family-support';
  if (p.status === 'risk' || p.status === 'testing') return p['for'] === 'me' ? 'at-risk' : 'family-support';
  if (p['for'] === 'family') return 'family-support';
  return 'exploring';
}
function meSuggest(p) {
  var per = PERSONAS[mePersona(p)] || PERSONAS.exploring, out = [], xtra = (per.extra || []).slice();
  var push = function(id) { if (out.indexOf(id) < 0) out.push(id); };
  (p.concerns || []).forEach(function(c) { (ME_CONCERN[c] || []).forEach(push); if (c === 'burnout' && xtra.indexOf('respite') < 0) xtra.push('respite'); });
  ME_QQ.forEach(function(q) { var a = (p.qa || {})[q.id]; if (a && q.add && q.add[a]) q.add[a].forEach(push); if (a && q.xtra && q.xtra[a]) q.xtra[a].forEach(function(x) { if (xtra.indexOf(x) < 0) xtra.push(x); }); });
  per.goals.forEach(push);
  if ((p.facts || []).indexOf('vet') > -1 && xtra.indexOf('va') < 0) xtra.unshift('va');
  if ((p.facts || []).indexOf('working') > -1) push('work');
  var done = {}; (plLoad().p || []).forEach(function(x) { if (x.src) done[x.src] = 1; });
  var f = p.facts || [], skip = { ssdi: 'big-ssdi', hdclinic: 'big-hd-team', waiver: 'big-home' }; Object.keys(skip).forEach(function(k) { if (f.indexOf(k) > -1) done[skip[k]] = 1; });
  var qa = p.qa || {}; if (qa.clinic === 'yes') done['big-hd-team'] = 1; if (qa.sw === 'yes') done['big-social-worker'] = 1; if (qa.poa === 'yes') done['big-poa'] = 1; if (qa.ad === 'yes') done['big-directive'] = 1; if (qa.card === 'yes') done['big-contacts'] = 1; if (qa.partner === 'yes') done['big-care-partner'] = 1;
  return { goals: out.map(function(g) { return 'big-' + g; }).filter(function(g) { return PL_TPL.some(function(t) { return t.id === g; }); }), extra: xtra.filter(function(x) { return PL_TPL.some(function(t) { return t.id === x; }); }), done: done };
}
function mePrograms(p) {
  var f = p.facts || [], per = mePersona(p), sym = p.status === 'sym' || p.status === 'jhd', L = [];
  var add = function(t, why, href) { L.push([t, why, href]); };
  if (f.indexOf('vet') > -1 || f.indexOf('vahc') > -1) { if (f.indexOf('vahc') < 0) add('VA health care and benefits', 'Veterans with HD may qualify for VA care, disability pay and caregiver support.', '#veterans'); else add('VA disability claim and Home Based Primary Care', 'Already in VA health care? Ask about a disability claim, Home Based Primary Care and Aid and Attendance.', '#veterans'); add('VA caregiver program (PCAFC)', 'A monthly stipend and support for family caregivers of eligible veterans.', '#g-paid'); }
  if (sym && f.indexOf('medicaid') > -1 && f.indexOf('waiver') < 0) add('Medicaid CCC Plus waiver', 'Can pay for personal care at home, respite and some home changes.', '#g-inhome');
  if (sym && f.indexOf('medicaid') < 0 && f.indexOf('waiver') < 0 && (p.stage === 'middle' || p.stage === 'late')) add('Apply for Virginia Medicaid', 'Medicaid is the main way to pay for long-term help at home in Virginia.', 'https://commonhelp.virginia.gov/');
  if (sym && f.indexOf('medicare') < 0 && f.indexOf('ssdi') < 0 && p.age !== 'u18') add('SSDI, then Medicare', 'Social Security disability pays monthly income, and Medicare starts after 2 years on SSDI.', '#ssdi');
  if (f.indexOf('working') > -1) add('Your rights at work', 'Accommodations, FMLA leave and Virginia DARS job services.', '#g-work');
  if (p.age && p.age !== '46-64' && p.age !== '65' && p['for'] !== 'pro') add('ABLEnow savings account', 'Starting in 2026, a disability that began before age 46 can qualify for this tax-advantaged account that protects benefits.', 'https://www.ablenow.com/');
  if (per === 'caregiver' || per === 'living-late' || per === 'jhd-parent') { add('Virginia respite voucher', 'Money toward a short break for family caregivers.', 'https://www.vda.virginia.gov/vlrv.htm'); add('Get paid as a family caregiver', 'Consumer-directed care through Medicaid can pay family members.', '#g-paid'); }
  if (per === 'premanifest' || per === 'at-risk') { add('Insurance before testing or symptoms', 'Life, disability and long-term care insurance are not protected by federal gene-privacy law.', '#g-testing'); add('Enroll-HD research study', 'Open to people with the gene, at risk, and family members.', 'https://www.enroll-hd.org/'); }
  if (per === 'jhd-parent' || per === 'young') add('Juvenile HD and HD Youth', 'Information and community for children, teens and young adults.', per === 'young' ? '#youth' : '#g-juvenile');
  if (f.indexOf('alone') > -1 && sym) add('Home safety and help at home', 'Living alone with HD is easier with a safety plan and check-ins.', '#g-inhome');
  if (f.indexOf('kids') > -1) add('Talking with children about HD', 'HD Youth has help for kids and teens in HD families.', '#youth');
  if ((p.concerns || []).indexOf('food') > -1) add('Food and brain health', 'Extra-calorie ideas and recipes for softer textures.', '#g-food');
  var have = p.have || [];
  return L.filter(function(x) { return have.indexOf(x[0]) < 0; });
}
function meHave(t, on) { var d = plLoad(), p = d.prof; if (!p) return; p.have = p.have || []; var i = p.have.indexOf(t); if (on && i < 0) p.have.push(t); if (!on && i > -1) p.have.splice(i, 1); p.at = Date.now(); plSave(d); svToast2(on ? 'Marked as already in place. Nice.' : 'Moved back to your list.'); meRenderAll(); }
function meDone(id) {
  var tp = PL_TPL.filter(function(x) { return x.id === id; })[0]; if (!tp) return; var d = plLoad();
  if (d.p.some(function(p) { return p.src === id; })) { d.p.forEach(function(p) { if (p.src === id) { p.st = 'done'; p.doneAt = p.doneAt || Date.now(); p.s.forEach(function(x) { x.done = true; }); } }); }
  else d.p.unshift({ id: plId(), src: id, st: 'done', doneAt: Date.now(), already: true, icon: tp.icon, t: tp.t, c: Date.now(), s: tp.s.map(function(x) { return { id: plId(), t: x[0], h: x[1], done: true, due: '', who: '' }; }) });
  plSave(d); svToast2('Marked as already done. It is saved in Accomplished.'); meRenderAll(); try { plRender(); } catch (e) {}
}
function meCompletion(p) {
  if (!p) return 0;
  var ask = ME_Q.filter(function(q) { return !q.when || q.when(p); }), qq = ME_QQ.filter(function(q) { return !q.when || q.when(p); });
  var n = ask.filter(function(q) { var v = p[q.id]; return Array.isArray(v) ? v.length : !!v; }).length + qq.filter(function(q) { return (p.qa || {})[q.id]; }).length;
  return Math.round(n * 100 / (ask.length + qq.length));
}
function meNextQQ(p) { var f = p.facts || []; return ME_QQ.filter(function(q) { if (q.id === 'clinic' && f.indexOf('hdclinic') > -1) return false; return (!q.when || q.when(p)) && !(p.qa || {})[q.id]; })[0] || null; }
function meAnswerQQ(id, a) {
  var d = plLoad(), p = d.prof; if (!p) return; p.qa = p.qa || {}; p.qa[id] = a; p.at = Date.now();
  d.td = plTdGet(d); d.td.seeds += 1; plTdMark(d); plSave(d);
  var q = ME_QQ.filter(function(x) { return x.id === id; })[0];
  svToast2(q && q.tip && q.tip[a] ? q.tip[a] : 'Thanks! Your plan just got smarter. +1 seed');
  meRenderAll();
}
function meQQHtml(p) {
  var q = meNextQQ(p); if (!q) return '<div class="me-qq done"><b>Your profile is up to date.</b> We will ask new questions as things change.</div>';
  return '<div class="me-qq"><span class="me-qq-k">Quick question &middot; +1 seed</span><b>' + escHtml(q.q) + '</b><div class="me-qq-opts">' + q.opts.map(function(o) { return '<button type="button" onclick="meAnswerQQ(\'' + q.id + '\',\'' + o[0] + '\')">' + escHtml(o[1]) + '</button>'; }).join('') + '<button type="button" class="lnk" onclick="meAnswerQQ(\'' + q.id + '\',\'skip\')">Skip</button></div></div>';
}
// ── intake dialog
var meIk = { i: 0, a: {} };
function meStart(edit) {
  var d = plLoad(); meIk = { i: 0, a: edit && d.prof ? JSON.parse(JSON.stringify(d.prof)) : {} };
  var el = document.getElementById('ik'); if (!el) return; el.hidden = false; document.body.classList.add('ik-open'); meIkRender();
}
function meIkSteps() { return ME_Q.filter(function(q) { return !q.when || q.when(meIk.a); }); }
function meIkRender() {
  var steps = meIkSteps(), q = steps[meIk.i], el = document.getElementById('ik-body'); if (!el) return;
  if (!q) return meIkFinish();
  var v = meIk.a[q.id], pc = Math.round(meIk.i * 100 / steps.length);
  var body = q.text ? '<label class="sr-only" for="ik-name">Your first name</label><input id="ik-name" class="ik-text" maxlength="30" autocomplete="given-name" value="' + escHtml(v || '') + '" placeholder="First name">'
    : '<div class="ik-opts' + (q.multi ? ' multi' : '') + '" role="group" aria-label="' + escHtml(q.q) + '">' + q.opts.map(function(o) { var on = q.multi ? (v || []).indexOf(o[0]) > -1 : v === o[0]; return '<button type="button" aria-pressed="' + on + '" onclick="meIkPick(\'' + q.id + '\',\'' + o[0] + '\')">' + escHtml(o[1]) + '</button>'; }).join('') + '</div>';
  el.innerHTML = '<div class="ik-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pc + '" aria-label="Progress"><i style="width:' + pc + '%"></i></div><p class="ik-step">Question ' + (meIk.i + 1) + ' of ' + steps.length + '</p><h2 id="ik-h">' + escHtml(q.q) + '</h2>' + (q.sub ? '<p class="ik-sub">' + escHtml(q.sub) + '</p>' : '') + body +
    '<div class="ik-nav">' + (meIk.i ? '<button type="button" class="btn-line" onclick="meIk.i--;meIkRender()">Back</button>' : '<span></span>') + '<span><button type="button" class="lnk" onclick="meIkNext(true)">Skip</button> <button type="button" class="btn-plum" onclick="meIkNext()">' + (meIk.i === steps.length - 1 ? 'See my profile' : 'Next') + '</button></span></div>';
  var f = el.querySelector('.ik-opts button, .ik-text'); if (f) f.focus();
}
function meIkPick(id, val) {
  var q = ME_Q.filter(function(x) { return x.id === id; })[0];
  if (q.multi) { var a = meIk.a[id] = meIk.a[id] || []; if (val === 'none') { meIk.a[id] = a.indexOf('none') > -1 ? [] : ['none']; } else { var i = a.indexOf(val); if (i > -1) a.splice(i, 1); else { a.push(val); var n = a.indexOf('none'); if (n > -1) a.splice(n, 1); } } meIkRender(); }
  else { meIk.a[id] = val; meIkRender(); setTimeout(function() { meIkNext(); }, 220); }
}
function meIkNext(skip) {
  var steps = meIkSteps(), q = steps[meIk.i];
  if (q && q.text) { var t = document.getElementById('ik-name'); if (t && !skip) meIk.a.name = t.value.trim().slice(0, 30); }
  meIk.i++; meIkRender();
}
function meIkClose() { var el = document.getElementById('ik'); if (el) el.hidden = true; document.body.classList.remove('ik-open'); try { localStorage.setItem('hdva_ik_later', String(Date.now())); } catch (e) {} meRenderAll(); }
function meIkFinish() {
  var d = plLoad(), first = !d.prof; meIk.a.qa = meIk.a.qa || (d.prof && d.prof.qa) || {}; meIk.a.v = 1; meIk.a.at = Date.now(); d.prof = meIk.a;
  if (first) { d.td = plTdGet(d); d.td.seeds += 5; plTdMark(d); }
  plSave(d);
  var el = document.getElementById('ik-body');
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (el) el.innerHTML = '<div class="ik-build"><div class="ik-dna" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div><h2>Building your HD profile&hellip;</h2><p class="ik-sub">Matching your answers to Virginia programs, goals and guides.</p></div>';
  setTimeout(function() { var x = document.getElementById('ik'); if (x) x.hidden = true; document.body.classList.remove('ik-open'); switchTab('plan', null); plTab('profile'); meRenderAll(); if (first) svToast2('Your HD profile is ready. +5 seeds to start your garden.'); window.scrollTo(0, 0); }, rm ? 200 : 1500);
}
function meAddGoal(id, st) { plAddTemplate(id, st || 'now'); meRenderAll(); }
// ── report
function meReportHtml(p) {
  var key = mePersona(p), per = PERSONAS[key] || PERSONAS.exploring, sg = meSuggest(p), progs = mePrograms(p), pc = meCompletion(p);
  var label = function(id, v) { var q = ME_Q.filter(function(x) { return x.id === id; })[0]; if (!q || !q.opts) return v; var o = q.opts.filter(function(x) { return x[0] === v; })[0]; return o ? o[1] : v; };
  var chips = [];
  if (p['for']) chips.push(label('for', p['for'])); if (p.status) chips.push(label('status', p.status)); if (p.stage) chips.push(label('stage', p.stage)); if (p.region) chips.push(label('region', p.region));
  (p.concerns || []).forEach(function(c) { chips.push(label('concerns', c)); });
  var byId = {}; PL_TPL.forEach(function(t) { byId[t.id] = t; });
  var open = sg.goals.filter(function(g) { return !sg.done[g]; }), top = open.slice(0, 3), rest = open.slice(3);
  var goalCard = function(id, big) { var t = byId[id]; if (!t) return ''; return '<article class="me-goal' + (big ? ' big' : '') + '"><span class="me-gi" aria-hidden="true">' + t.icon + '</span><div><b>' + escHtml(t.t) + '</b>' + (t.why ? '<p>' + escHtml(t.why) + '</p>' : '') + '<div class="me-acts"><button type="button" class="btn-plum" onclick="meAddGoal(\'' + id + '\',\'now\')">Start this goal</button><button type="button" class="lnk" onclick="meAddGoal(\'' + id + '\',\'later\')">Save for later</button><button type="button" class="lnk" onclick="meDone(\'' + id + '\')">&#10003; Already done</button></div></div></article>'; };
  var rh = REGION_HELP[p.region];
  var learn = (per.learn || []).map(function(k) { return LR_ROWS.filter(function(r) { return r[0] === k; })[0]; }).filter(Boolean);
  return '<div class="me-rep">' +
    '<header class="me-hero"><span class="me-pi" aria-hidden="true">' + per.icon + '</span><div><p class="me-k">Your HD profile' + (p.name ? ' &middot; ' + escHtml(p.name) : '') + '</p><h2>' + per.name + '</h2><p>' + per.blurb + '</p><div class="me-chips">' + chips.map(function(c) { return '<span>' + escHtml(c) + '</span>'; }).join('') + '</div></div></header>' +
    '<div class="me-meter"><div><b>Profile ' + pc + '% complete</b><span class="pl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pc + '" aria-label="Profile complete"><i style="width:' + pc + '%"></i></span></div>' + meQQHtml(p) + '</div>' +
    '<section class="me-sec"><h3>What people in your situation often need</h3><ul class="me-needs">' + per.needs.map(function(n) { return '<li>' + escHtml(n) + '</li>'; }).join('') + '</ul></section>' +
    '<section class="me-sec"><h3>Your top next steps</h3>' + (top.length ? top.map(function(g) { return goalCard(g, true); }).join('') : '<p class="pl-stage-empty">You have started every goal we would suggest. Nice work! See them in <button type="button" class="lnk" onclick="plTab(\'projects\')">My goals</button>.</p>') +
      (sg.extra.length ? '<p class="me-more-h">Also helpful for you</p>' + sg.extra.filter(function(x) { return !sg.done[x]; }).map(function(x) { return goalCard(x); }).join('') : '') +
      (rest.length ? '<details class="me-rest"><summary>' + rest.length + ' more goals that fit you</summary>' + rest.map(function(g) { return goalCard(g); }).join('') + '</details>' : '') + '</section>' +
    (progs.length ? '<section class="me-sec"><h3>Programs and help to look into</h3><p class="pl-muted">Based on your answers. You may qualify; the linked guides explain who does.</p><ul class="me-progs">' + progs.map(function(x) { var ext = /^https?:/.test(x[2]); return '<li><a href="' + escHtml(x[2]) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '><b>' + escHtml(x[0]) + '</b><span>' + escHtml(x[1]) + '</span></a><button type="button" class="lnk me-have" onclick="meHave(\'' + escHtml(x[0]).replace(/'/g, '') + '\',true)">&#10003; Already have this</button></li>'; }).join('') + '</ul></section>' : '') +
    meAlreadyHtml(p) +
    (rh ? '<section class="me-sec"><h3>Near you</h3><div class="me-near"><button type="button" class="me-near-c" onclick="' + rh[1] + '"><b>' + escHtml(rh[0]) + '</b><span>HD specialty care closest to you</span></button><button type="button" class="me-near-c" onclick="homeFilter(event,\'' + REGION_DIR[p.region] + '\',\'\')"><b>Services near you</b><span>Support groups, help at home and more</span></button><a class="me-near-c" href="#events"><b>Events</b><span>Education days, walks and talks</span></a></div></section>' : '') +
    (learn.length ? '<section class="me-sec"><h3>Your learning path</h3>' + learn.map(function(r) { return lrRowHtml(r); }).join('') + '</section>' : '') +
    '<p class="me-fine">This profile is a starting point, not medical, legal or financial advice. It stays on this device unless you sign in, and then it is kept in your private HDVA account. <button type="button" class="lnk" onclick="meStart(true)">Change my answers</button> &middot; <button type="button" class="lnk" onclick="meStart()">Start over</button></p></div>';
}
function meAlreadyHtml(p) {
  var f = p.facts || [], lbl = { vahc: 'Enrolled in VA health care', ssdi: 'Gets SSDI or SSI', medicaid: 'Has Medicaid', waiver: 'Medicaid waiver help at home', medicare: 'Has Medicare', hdclinic: 'Sees an HD clinic' };
  var items = f.filter(function(k) { return lbl[k]; }).map(function(k) { return '<li>&#10003; ' + lbl[k] + '</li>'; });
  (p.have || []).forEach(function(t) { items.push('<li>&#10003; ' + escHtml(t) + ' <button type="button" class="lnk" onclick="meHave(\'' + escHtml(t).replace(/'/g, '') + '\',false)">Undo</button></li>'); });
  (plLoad().p || []).filter(function(x) { return x.st === 'done'; }).forEach(function(x) { items.push('<li>&#10003; ' + escHtml(x.t) + (x.already ? ' <small>(already done)</small>' : '') + '</li>'); });
  if (!items.length) return '';
  return '<section class="me-sec"><h3>Already in place</h3><p class="pl-muted">Things you have done or already have. We will not list them as to-dos. <button type="button" class="lnk" onclick="meStart(true)">Update your answers</button></p><ul class="me-already">' + items.join('') + '</ul></section>';
}
function meHomeHtml(d, p) {
  var key = mePersona(p), per = PERSONAS[key] || PERSONAS.exploring, pc = meCompletion(p), hr = new Date().getHours(), nm = p.name || '';
  try { if (!nm && plFb.user && plFb.user.displayName) nm = plFb.user.displayName.split(' ')[0]; } catch (e) {}
  return '<section class="me-home"><h1 class="me-hi">' + (hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening') + (nm ? ', ' + escHtml(nm) : '') + '.</h1>' +
    '<div class="me-top"><button type="button" class="me-card" onclick="switchTab(\'plan\',null);plTab(\'profile\')"><span class="me-pi" aria-hidden="true">' + per.icon + '</span><span><small>Your HD profile</small><b>' + per.name + '</b><span class="pl-bar" aria-hidden="true"><i style="width:' + pc + '%"></i></span><small>' + pc + '% complete &middot; See your report</small></span></button>' + meQQHtml(p) + '</div>' +
    meNearHtml(p) + (mePersona(p) === 'young' ? '<a class="me-team" href="#youth"><span aria-hidden="true">&#11088;</span><span><b>HD Youth zone</b><small>Made for kids, teens and young adults in HD families</small></span><span class="me-team-go">Open</span></a>' : '') + (function() { var L = []; try { L = mePrograms(p); } catch (e) {} return L.length ? '<button type="button" class="me-team" onclick="switchTab(\'plan\',null);plTab(\'profile\')"><span aria-hidden="true">&#127979;</span><span><b>Virginia programs that may fit you</b><small>' + L.length + ' to look into, based on your answers</small></span><span class="me-team-go">See</span></button>' : ''; })() + (function() { var n = ((d.ct && d.ct.c) || []).length; return '<button type="button" class="me-team" onclick="switchTab(\'plan\',null);plTab(\'contacts\')"><span aria-hidden="true">&#128199;</span><span><b>My care team</b><small>' + (n ? n + ' contacts &middot; tap to call, email or get directions' : 'Keep every doctor, pharmacy and therapist in one place') + '</small></span><span class="me-team-go">' + (n ? 'Open' : 'Start') + '</span></button>'; })() + '<div id="pl-td"></div></section>';
}
function meRenderAll() {
  var d = plLoad(), p = d.prof, pane = document.getElementById('pane-home');
  var box = document.getElementById('home-me'), cta = document.getElementById('home-ik');
  if (pane) pane.classList.toggle('me', !!p);
  if (box) box.innerHTML = p ? meHomeHtml(d, p) : '';
  if (cta) cta.hidden = !!p;
  var rep = document.getElementById('pl-prof'); if (rep) rep.innerHTML = p ? meReportHtml(p) : '<div class="me-empty"><span aria-hidden="true">&#129516;</span><h3>Get your personal HD profile</h3><p>Answer a few quick questions, about 2 minutes. We will match you with goals, Virginia programs, help nearby and things to learn.</p><button type="button" class="btn-plum" onclick="meStart()">Start my profile</button></div>';
  try { plTdRender(); } catch (e) {}
  try { fhRender(); lrRender(); } catch (e) {}
}
// ── LEARN (success kit) and FIND HELP
var LR_ROWS = [
  ['start', 'Start here', 'The basics, one step at a time', '#FFF1C7', [['&#127793;', 'New to HD? Start here', 'Your first steps checklist', '#start'], ['&#128172;', 'Ask a question', 'Plain answers about HD in Virginia', '#search'], ['&#127919;', 'The 20 big goals', 'What to work on after a diagnosis', '#plan-goals'], ['&#128214;', 'Guides for the hard parts', 'Testing, work, driving and more', '#guides']]],
  ['food', 'Food and recipes', 'Brain-healthy eating, calories and textures', '#F4E6D6', [['&#129379;', 'Food and brain health', 'What to eat at each stage', '#g-food'], ['&#127858;', 'Whole-family recipes', 'Salmon, lentil soup and more', '#g-rc-salmon'], ['&#129371;', 'Extra-calorie recipes', 'Shakes, fortified milk, creamy mash', '#g-rc-smoothie'], ['&#129379;', 'Softer textures', 'Soft, minced and pureed recipes', '#g-rc-chicken'], ['&#128166;', 'Swallowing and eating', 'Warning signs and safer meals', '#g-swallow']]],
  ['research', 'Research and trials', 'Hope, in plain words', '#EDE4F7', [['&#128300;', 'Could a trial fit me?', 'Trials enrolling now and coming soon', '#trials'], ['&#128240;', 'Research in plain words', 'Where treatments stand', '#ev-research'], ['&#128240;', 'HD news', 'The latest from trusted sources', '#news'], ['&#127909;', 'Talks and webinars', 'Watch experts explain', '#ev-watch'], ['&#129516;', 'Deciding about gene testing', 'Your choice, your timing', '#g-testing']]],
  ['stories', 'Stories and community', 'You are not alone', '#F5E1EC', [['&#127916;', 'Family stories', 'Short films from HD families', '#watch'], ['&#128248;', '#FacesofHD', 'The Virginia community mural', '#faces'], ['&#11088;', 'HD Youth', 'For kids, teens and young adults', '#youth'], ['&#128197;', 'Events', 'Education days, walks and talks', '#events'], ['&#128227;', 'Advocacy', 'Speak up for HD families', '#advocacy'], ['&#128525;', 'Picks that help', 'Products families recommend', '#picks']]],
  ['guides', 'Guides for the hard parts', 'Plain-language help for big moments', '#E8EEF4', [['&#129490;', 'Juvenile HD', 'When symptoms start before age 20', '#g-juvenile'], ['&#128663;', 'Driving and HD', 'Warning signs and a driving test', '#g-driving'], ['&#9878;&#65039;', 'Guardianship and decisions', 'Easier options first', '#g-guardian'], ['&#128330;&#65039;', 'Hospice and grief', 'Comfort and support', '#g-hospice'], ['&#128101;', 'HD caregiver groups', 'Private groups for caregivers', '#g-groups']]]
];
function lrGo(h) { if (h === '#plan-goals') { switchTab('plan', null); plTab('add'); return false; } return true; }
function lrRowHtml(r) { return '<div class="lr-sec"><div class="lr-h"><h3>' + r[1] + '</h3><span>' + r[2] + '</span></div><div class="lr-row">' + r[4].map(function(c) { return '<a class="lr-card" href="' + c[3] + '" onclick="return lrGo(\'' + c[3] + '\')"><span class="lr-art" style="background:' + r[3] + '" aria-hidden="true">' + c[0] + '</span><b>' + c[1] + '</b><small>' + c[2] + '</small></a>'; }).join('') + '</div></div>'; }
function lrRender() {
  var el = document.getElementById('lr-root'); if (!el) return;
  var p = meGet(), per = p ? PERSONAS[mePersona(p)] : null, order = LR_ROWS.slice();
  if (per) order.sort(function(a, b) { var ia = per.learn.indexOf(a[0]), ib = per.learn.indexOf(b[0]); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
  el.innerHTML = (per ? '<p class="lr-for">Arranged for you: <b>' + per.name + '</b>. <button type="button" class="lnk" onclick="switchTab(\'plan\',null);plTab(\'profile\')">See your profile</button></p>' : '<p class="lr-for"><button type="button" class="lnk" onclick="meStart()">Answer a few questions</button> and we will arrange these for you.</p>') + order.map(lrRowHtml).join('');
}
function meNearHtml(p) { var rh = p && REGION_HELP[p.region]; return rh ? '<div class="fh-me"><b>Near you</b><div class="me-near"><button type="button" class="me-near-c" onclick="' + rh[1] + '"><b>' + escHtml(rh[0]) + '</b><span>HD specialty care closest to you</span></button><button type="button" class="me-near-c" onclick="homeFilter(event,\'' + REGION_DIR[p.region] + '\',\'\')"><b>Services near you</b><span>Support groups, help at home and more</span></button></div></div>' : ''; }
function fhRender() {
  var el = document.getElementById('fh-near'); if (!el) return;
  var p = meGet(), rh = p && REGION_HELP[p.region];
  el.innerHTML = rh ? '<div class="fh-me"><b>Near you</b><div class="me-near"><button type="button" class="me-near-c" onclick="' + rh[1] + '"><b>' + escHtml(rh[0]) + '</b><span>HD specialty care closest to you</span></button><button type="button" class="me-near-c" onclick="homeFilter(event,\'' + REGION_DIR[p.region] + '\',\'\')"><b>Services near you</b><span>Support groups, help at home and more</span></button></div></div>'
    : '<p class="lr-for"><button type="button" class="lnk" onclick="meStart()">Tell us where you are</button> and we will show help closest to you first.</p>';
}
// navigation groups for the four tabs
var NAV_GROUP = { home: 'home', plan: 'plan', picks: 'plan', search: 'help', help: 'help', clinics: 'help', resources: 'help', caregivers: 'help', ltc: 'help', ssdi: 'help', medicare: 'help', veterans: 'help', planning: 'help', learn: 'learn', start: 'learn', guides: 'learn', trials: 'learn', news: 'learn', watch: 'learn', faces: 'learn', photos: 'learn', youth: 'learn', advocacy: 'learn', events: 'learn' };
(function() { var o = switchTab; switchTab = function(id, btn) { o(id, btn); var g = NAV_GROUP[id] || ''; document.querySelectorAll('[data-grp]').forEach(function(a) { var on = a.getAttribute('data-grp') === g; a.classList.toggle('current', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); if (id === 'learn') lrRender(); if (id === 'help') fhRender(); if (id === 'home') meRenderAll(); }; })();
meRenderAll();

function rcFilter(b) {
  var c = b.getAttribute('data-rc');
  document.querySelectorAll('.rc-filters button').forEach(function(x) { x.setAttribute('aria-pressed', String(x === b)); });
  document.querySelectorAll('#rc-list .rc').forEach(function(r) { r.hidden = c !== 'all' && r.getAttribute('data-cat') !== c; });
}
document.querySelectorAll('#rc-list .rc').forEach(function(r) {
  var b = r.querySelector('summary b'), t = r.querySelector('.rc-tag'); if (!b) return;
  var w = document.createElement('div'); w.innerHTML = svBtn('recipe', b.textContent.trim(), '#' + r.id, t ? t.textContent : 'Recipe');
  r.appendChild(w.firstChild);
});

// ── Streamlined home helpers ──
function goToEl(id) {
  var el = document.getElementById(id); if (!el) return true;
  var pane = el.closest('.pane'); if (pane) switchTab(pane.id.replace('pane-', ''), null);
  setTimeout(function() { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80);
  return false;
}
function homeDashLine(d) {
  var c = function(st) { return d.p.filter(function(p) { return (p.st || 'now') === st; }).length; }, col = 0; try { col = (d.sv || []).length + (pkLoad().i || []).length; } catch (e) {}
  var a = function(st, n, lbl) { return '<a href="#plan" onclick="try{localStorage.setItem(\'hdva_plan_stage\',\'' + st + '\')}catch(e){}">' + n + ' ' + lbl + '</a>'; };
  return '<p class="hnx-s hnx-dash">' + a('now', c('now'), 'in progress') + ' &middot; ' + a('later', c('later'), 'up next') + ' &middot; ' + a('done', c('done'), 'accomplished') + ' &middot; ' + col + ' collected</p>';
}
function renderHomeNext() {
  var box = document.getElementById('home-next'); if (!box) return;
  var d = null; try { d = plLoad(); } catch (e) {}
  var nx = null;
  if (d && d.p) d.p.some(function(p) { if ((p.st || 'now') !== 'now') return false; var st = (p.s || []).filter(function(x) { return !x.done; })[0]; if (st) { var done = (p.s || []).filter(function(x) { return x.done; }).length; nx = { t: st.t, p: p.t, n: done, of: (p.s || []).length }; return true; } return false; });
  var hr = new Date().getHours(), nm = ''; try { if (plFb && plFb.user && plFb.user.displayName) nm = plFb.user.displayName.split(' ')[0]; } catch (e) {}
  var role = ''; try { role = localStorage.getItem(YOU_KEY) || ''; } catch (e) {}
  var greet = (hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening') + (nm ? ', ' + escHtml(nm) : '') + '.';
  var sub = { diagnosed: 'We are glad you found us. Take it one step at a time.', living: 'Here is a good place to keep your next steps.', caring: 'Caring is hard work, and you do not have to do it alone.', atrisk: 'Take your time. Here is a good place to start.', veteran: 'Here is a good place to keep your next steps.', teen: 'You are not alone in this.', pro: 'Thank you for helping Virginia HD families.' };
  box.innerHTML = (nx || role || nm ? '<p class="home-greet">' + greet + (nx ? '' : ' ' + (sub[role] || '')) + '</p>' : '') + (nx
    ? '<div class="hnx"><div class="hnx-tx"><p class="hnx-k">Your next step</p><p class="hnx-t">' + escHtml(nx.t) + '</p><p class="hnx-s">From "' + escHtml(nx.p) + '" in My HD Plan &middot; ' + nx.n + ' of ' + nx.of + ' steps done</p>' + homeDashLine(d) + '</div><a class="hnx-go" href="#plan">Open My Plan</a></div>'
    : '<div class="hnx"><div class="hnx-tx"><p class="hnx-k">My HD Plan</p><p class="hnx-t">' + (d && (d.p || []).length ? 'Pick what to work on next.' : 'Keep your next steps, saved trials and care contacts in one place.') + '</p><p class="hnx-s">Free. Works on any phone or computer.</p>' + (d && ((d.p || []).length || (d.sv || []).length) ? homeDashLine(d) : '') + '</div><a class="hnx-go" href="#plan">' + (d && (d.p || []).length ? 'Open My Plan' : 'Start my plan') + '</a><a class="hnx-alt" href="#start">New to HD? Start here</a></div>');
}
try { renderHomeNext(); } catch (e) {}
(function() { var o = switchTab; switchTab = function(id, btn) { o(id, btn); if (id === 'home') try { renderHomeNext(); } catch (e) {} }; })();
plAskTry();
(function() { var t = document.getElementById('pl-ask-in'); if (t) t.addEventListener('paste', function(e) { var f = (e.clipboardData && e.clipboardData.files) || []; if (f.length) { e.preventDefault(); plAskFiles(f); } }); })();
document.querySelectorAll('details.rs').forEach(function(r) {
  var b = r.querySelector('summary b'); if (!b) return;
  var w = document.createElement('div'); w.innerHTML = svBtn('research', b.textContent.trim(), '#ev-research', (r.querySelector('.rs-tag') || {}).textContent || '');
  r.appendChild(w.firstChild);
});

// ── KEEP GOING: related sections at the end of every page ───────────────
var KG = { start: ['clinics', 'ssdi', 'resources'], ssdi: ['medicare', 'planning', 'veterans'], medicare: ['ssdi', 'ltc', 'resources'], veterans: ['ssdi', 'planning', 'resources'],
  planning: ['ltc', 'ssdi', 'start'], ltc: ['medicare', 'planning', 'resources'], clinics: ['trials', 'resources', 'start'], resources: ['clinics', 'caregivers', 'ssdi'], trials: ['news', 'clinics', 'advocacy'],
  news: ['trials', 'advocacy', 'events'], advocacy: ['events', 'trials', 'faces'], events: ['advocacy', 'photos', 'faces'], youth: ['faces', 'start', 'events'], faces: ['watch', 'photos', 'events'],
  photos: ['faces', 'watch', 'events'], guides: ['start', 'planning', 'ltc'], caregivers: ['ltc', 'medicare', 'veterans'], watch: ['faces', 'start', 'events'], espanol: ['resources', 'clinics', 'ssdi'], search: ['start', 'resources', 'clinics'] };
Object.keys(KG).forEach(function(pid) {
  var p = document.getElementById('pane-' + pid); if (!p) return;
  var cards = KG[pid].map(function(t) { var s = GS_SECTIONS.filter(function(x) { return x[0] === t; })[0]; return s ? '<a href="#' + (TAB_TO_HASH[t] || '#' + t).replace('#', '') + '"><b>' + escHtml(s[1]) + '</b><span>' + escHtml(s[2]) + '</span></a>' : ''; }).join('');
  var d = document.createElement('nav'); d.className = 'kg'; d.setAttribute('aria-label', 'Keep going');
  d.innerHTML = '<h3>' + (pid === 'espanol' ? 'Siga explorando' : 'Keep going') + '</h3><div class="kg-row">' + cards + '</div>';
  p.appendChild(d);
});

// ── APP SHELL: every page sits inside one of the four tabs, with a way back and one next step ──
var APP_TABS = { home: ['#home', 'Today'], plan: ['#plan', 'My Plan'], help: ['#help', 'Ask & find help'], learn: ['#learn', 'Learn'] };
var APP_NEXT = { clinics: 'big-hd-team', start: 'big-hd-team', caregivers: 'big-care-partner', ltc: 'big-home', ssdi: 'big-ssdi', medicare: 'big-insurance', planning: 'big-poa', veterans: 'big-policies', trials: 'big-trial', news: 'big-trial', youth: 'big-community', faces: 'big-community', photos: 'big-community', events: 'big-community', watch: 'big-community', advocacy: 'big-community', guides: 'big-mental-health', resources: 'big-contacts' };
function appTpl(id) { return PL_TPL.filter(function(x) { return x.id === id; })[0]; }
function appInPlan(id) { try { return plLoad().p.some(function(p) { return p.src === id; }); } catch (e) { return false; } }
function appNextHtml(pid) {
  var id = APP_NEXT[pid], t = id && appTpl(id), tab = APP_TABS[NAV_GROUP[pid]] || APP_TABS.home;
  var card = t ? '<div class="an-card"><span class="an-ic" aria-hidden="true">' + t.icon + '</span><div class="an-tx"><small>A good next step</small><b>' + escHtml(t.t) + '</b><span>' + escHtml(t.why || '') + '</span></div><div class="an-acts">' +
    (appInPlan(id) ? '<a class="btn-line" href="#plan">&#10003; In My Plan</a>' : '<button type="button" class="btn-plum" onclick="plAddTemplate(\'' + id + '\',\'now\');appNextRefresh()">Start this goal</button><button type="button" class="lnk" onclick="plAddTemplate(\'' + id + '\',\'later\');appNextRefresh()">Save for later</button>') + '</div></div>' : '';
  return card + '<a class="an-back" href="' + tab[0] + '">&larr; Back to ' + tab[1] + '</a>';
}
function appNextRefresh() { document.querySelectorAll('.app-next').forEach(function(n) { n.innerHTML = appNextHtml(n.getAttribute('data-pid')); }); }
function appShell(pid) {
  if (!pid || /^(home|plan|help|learn)$/.test(pid)) return;
  var p = document.getElementById('pane-' + pid); if (!p) return;
  if (p.querySelector('.app-crumb')) { appNextRefresh(); return; }
  var tab = APP_TABS[NAV_GROUP[pid]] || APP_TABS.home, h = p.querySelector('h2'), lbl = h ? h.textContent.replace(/\s+/g, ' ').trim() : '';
  var c = document.createElement('nav'); c.className = 'app-crumb'; c.setAttribute('aria-label', 'You are here');
  c.innerHTML = '<a href="' + tab[0] + '"><span aria-hidden="true">&larr;</span> ' + tab[1] + '</a>' + (lbl ? '<span class="app-here">' + escHtml(lbl.slice(0, 60)) + '</span>' : '');
  p.insertBefore(c, p.firstChild);
  var n = document.createElement('div'); n.className = 'app-next'; n.setAttribute('data-pid', pid); n.innerHTML = appNextHtml(pid); p.appendChild(n);
}
(function() {
  var o = switchTab;
  switchTab = function(id, btn) {
    if (id === 'picks' && !new URLSearchParams(location.search).get('list')) { o('plan', btn); plStageSet('col'); return; }
    o(id, btn); try { appShell(id); } catch (e) {}
  };
  var ap = document.querySelector('.pane.active'); if (ap) { var id = ap.id.replace('pane-', ''); if (id === 'picks') switchTab('picks', null); else try { appShell(id); } catch (e) {} }
})();

// ── QUICK COURSES: each guide as short cards you tap or swipe through ──
var GC_GOAL = { 'g-driving': 'big-driving', 'g-swallow': 'big-swallow', 'g-food': 'big-swallow', 'g-work': 'big-work', 'g-guardian': 'big-poa', 'g-crisis': 'big-mental-health', 'g-testing': 'big-family', 'g-juvenile': 'big-family', 'g-inhome': 'big-care-partner', 'g-paid': 'big-care-partner', 'g-respite': 'big-care-partner', 'g-training': 'big-care-partner', 'g-groups': 'big-community', 'g-hospice': 'big-directive' };
var gc = { id: '', cards: [], i: 0, t: '' };
function gcCards(a) {
  var cards = [], sh = a.querySelector('.gd-short'), cur = null;
  if (sh) { var ul = sh.querySelector('ul'); cards.push({ h: 'The short version', b: ul ? ul.outerHTML : sh.innerHTML }); }
  Array.prototype.forEach.call(a.children, function(el) {
    if (el.tagName === 'H4') { cur = cards.length < 7 ? { h: el.textContent, b: '', n: 0 } : null; if (cur) cards.push(cur); return; }
    if (!cur || cur.n >= 2 || /gd-src|gd-short|gc-start/.test(el.className || '') || !/^(P|UL|OL|DIV|TABLE)$/.test(el.tagName)) return;
    var c = el.cloneNode(true);
    if (/^(UL|OL)$/.test(c.tagName)) Array.prototype.slice.call(c.children, 4).forEach(function(li) { li.remove(); });
    c.removeAttribute('id'); c.querySelectorAll('[id]').forEach(function(x) { x.removeAttribute('id'); }); c.querySelectorAll('.sv-btn,button').forEach(function(x) { x.remove(); });
    cur.b += c.outerHTML; cur.n++;
  });
  return cards.filter(function(c) { return c.b; });
}
function gcDone() { try { return JSON.parse(localStorage.getItem('hdva_gc_done') || '[]'); } catch (e) { return []; } }
function gcOpen(id) {
  var a = document.getElementById(id); if (!a) return;
  var h = a.querySelector('h3'); gc = { id: id, t: h ? h.textContent.trim() : 'Guide', cards: gcCards(a), i: 0, back: document.activeElement };
  var box = document.getElementById('gc');
  if (!box) {
    box = document.createElement('div'); box.id = 'gc'; box.className = 'gc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'gc-t');
    box.innerHTML = '<div class="gc-bg" onclick="gcClose()"></div><div class="gc-panel"><div class="gc-top"><span class="gc-t" id="gc-t"></span><button type="button" class="gc-x" onclick="gcClose()" aria-label="Close quick course">&times;</button></div><div class="gc-dots" aria-hidden="true"></div><div class="gc-card" aria-live="polite"></div><div class="gc-nav"><button type="button" class="btn-line" id="gc-prev" onclick="gcGo(-1)">Back</button><button type="button" class="btn-plum" id="gc-next" onclick="gcGo(1)">Next</button></div></div>';
    document.body.appendChild(box);
    box.addEventListener('keydown', function(e) { if (e.key === 'Escape') gcClose(); if (e.key === 'ArrowRight' && e.target.tagName !== 'INPUT') gcGo(1); if (e.key === 'ArrowLeft' && e.target.tagName !== 'INPUT') gcGo(-1); });
    var x0 = null, pn = box.querySelector('.gc-panel');
    pn.addEventListener('touchstart', function(e) { x0 = e.touches[0].clientX; }, { passive: true });
    pn.addEventListener('touchend', function(e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 60) gcGo(dx < 0 ? 1 : -1); }, { passive: true });
  }
  box.hidden = false; document.body.classList.add('gc-on'); gcRender(); box.querySelector('#gc-next').focus();
}
function gcClose() { var b = document.getElementById('gc'); if (b) b.hidden = true; document.body.classList.remove('gc-on'); if (gc.back && gc.back.focus) gc.back.focus(); }
function gcGo(n) { var max = gc.cards.length; gc.i = Math.max(0, Math.min(max, gc.i + n)); gcRender(); }
function gcRender() {
  var box = document.getElementById('gc'), n = gc.cards.length, end = gc.i >= n;
  box.querySelector('.gc-t').textContent = gc.t + ' \u00b7 quick course';
  box.querySelector('.gc-dots').innerHTML = gc.cards.concat([0]).map(function(_, k) { return '<i class="' + (k <= gc.i ? 'on' : '') + '"></i>'; }).join('');
  var card = box.querySelector('.gc-card');
  if (!end) { var c = gc.cards[gc.i]; card.innerHTML = '<small class="gc-k">Card ' + (gc.i + 1) + ' of ' + n + '</small><h3>' + escHtml(c.h) + '</h3><div class="gc-b">' + c.b + '</div>'; }
  else {
    var done = gcDone(), first = done.indexOf(gc.id) < 0;
    if (first) { done.push(gc.id); try { localStorage.setItem('hdva_gc_done', JSON.stringify(done)); } catch (e) {} try { var d = plLoad(); d.td = plTdGet(d); d.td.seeds += 1; plTdMark(d); plSave(d); } catch (e) {} }
    var gid = GC_GOAL[gc.id], t = gid && appTpl(gid);
    card.innerHTML = '<div class="gc-end"><span class="gc-tada" aria-hidden="true">&#127793;</span><h3>Nice work. You finished it.</h3><p>' + (first ? '+1 seed for your garden. ' : '') + 'Keep what helps:</p><div class="gc-acts">' +
      (t ? (appInPlan(gid) ? '<a class="btn-line" href="#plan" onclick="gcClose()">&#10003; "' + escHtml(t.t) + '" is in My Plan</a>' : '<button type="button" class="btn-plum" onclick="plAddTemplate(\'' + gid + '\',\'now\');gcRender()">Start a goal: ' + escHtml(t.t) + '</button>') : '') +
      svBtn('guide', gc.t, '#' + gc.id, 'Quick course') + '<button type="button" class="lnk" onclick="var id=gc.id;gcClose();goToEl(id)">Read the full guide</button></div></div>';
  }
  box.querySelector('#gc-prev').disabled = gc.i === 0;
  var nx = box.querySelector('#gc-next'); nx.textContent = end ? 'Close' : gc.i === n - 1 ? 'Finish' : 'Next'; nx.onclick = end ? gcClose : function() { gcGo(1); };
}
document.querySelectorAll('.guide[id^="g-"]').forEach(function(a) {
  var n = gcCards(a).length; if (n < 2) return;
  var b = document.createElement('button'); b.type = 'button'; b.className = 'gc-start'; b.innerHTML = '&#9654; Quick course <small>' + n + ' short cards</small>';
  b.onclick = function(e) { e.preventDefault(); e.stopPropagation(); gcOpen(a.id); };
  var sum = a.querySelector(':scope > summary'), sh = a.querySelector(':scope > .gd-short'), h = a.querySelector(':scope > h3');
  if (sh) a.insertBefore(b, sh); else if (sum) sum.insertAdjacentElement('afterend', b); else if (h) h.insertAdjacentElement('afterend', b);
});

// ── EASY MODE, READ ALOUD, TAP TO CALL, CALENDAR, REPORT, PRIVACY ────────
function toggleEasy(force) {
  var on = typeof force === 'boolean' ? force : !document.documentElement.classList.contains('easy');
  document.documentElement.classList.toggle('easy', on);
  var b = document.getElementById('easy-btn'); if (b) b.setAttribute('aria-pressed', String(on));
  try { localStorage.setItem('hdva_easy', on ? '1' : ''); } catch (e) {}
}
try { if (localStorage.getItem('hdva_easy')) toggleEasy(true); } catch (e) {}

var _listen = { on: false, q: [] };
function listenText() {
  var root = document.querySelector('#reader:not([hidden]) #rd-content') || document.querySelector('.pane.active');
  if (!root) return '';
  var clone = root.cloneNode(true);
  clone.querySelectorAll('script,style,svg,button,select,input,textarea,[hidden],[aria-hidden="true"],.shop-tags,.pk-chips').forEach(function(n) { n.remove(); });
  return (clone.innerText || clone.textContent || '').replace(/\s+\n/g, '\n').replace(/[\u2014\u2013]/g, ', ').trim();
}
function toggleListen() {
  var synth = window.speechSynthesis;
  if (!synth) { alertLite('Reading aloud is not available in this browser.'); return; }
  if (_listen.on) { stopListen(); return; }
  var text = listenText(); if (!text) return;
  var parts = text.split(/(?<=[.!?:])\s+|\n+/).map(function(x) { return x.trim(); }).filter(function(x) { return x.length > 1; });
  var chunks = [], cur = '';
  parts.forEach(function(x) { if ((cur + ' ' + x).length > 220) { if (cur) chunks.push(cur); cur = x; } else cur = cur ? cur + ' ' + x : x; });
  if (cur) chunks.push(cur);
  _listen.on = true; _listen.q = chunks;
  var voices = synth.getVoices(), v = voices.filter(function(x) { return /^en(-|_)US/i.test(x.lang) && /natural|samantha|google|aria|jenny/i.test(x.name); })[0] || voices.filter(function(x) { return /^en/i.test(x.lang); })[0];
  var speakNext = function() {
    if (!_listen.on) return;
    var c = _listen.q.shift(); if (!c) { stopListen(); return; }
    var u = new SpeechSynthesisUtterance(c); u.rate = 0.95; if (v) u.voice = v; u.lang = 'en-US';
    u.onend = speakNext; u.onerror = speakNext; synth.speak(u);
  };
  synth.cancel(); speakNext();
  var bar = document.getElementById('listen-bar');
  if (!bar) { bar = document.createElement('div'); bar.id = 'listen-bar'; bar.className = 'listen-bar'; bar.setAttribute('role', 'status'); bar.innerHTML = '<span>Reading aloud</span><button type="button" onclick="stopListen()">Stop</button>'; document.body.appendChild(bar); }
  bar.hidden = false;
  var b = document.getElementById('listen-btn'); if (b) b.setAttribute('aria-pressed', 'true');
  var l = document.getElementById('listen-label'); if (l) l.textContent = 'Stop';
}
function stopListen() {
  _listen.on = false; _listen.q = []; try { window.speechSynthesis.cancel(); } catch (e) {}
  var bar = document.getElementById('listen-bar'); if (bar) bar.hidden = true;
  var b = document.getElementById('listen-btn'); if (b) b.setAttribute('aria-pressed', 'false');
  var l = document.getElementById('listen-label'); if (l) l.textContent = 'Listen';
}
function alertLite(t) { var m = document.createElement('div'); m.className = 'listen-bar'; m.textContent = t; document.body.appendChild(m); setTimeout(function() { m.remove(); }, 3500); }

// Turn phone numbers into tap-to-call links everywhere on the site.
var PHONE_RE = /(?:\b1[-.\s])?(?:\(\d{3}\)\s?|\b\d{3}[-.\s])\d{3}[-.\s]\d{4}\b|\b1-8\d\d-\d{3}-[A-Z0-9]{4}\b|\b(?:988|911)\b/g;
var PHONE_SKIP = { A: 1, BUTTON: 1, SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1, TITLE: 1, LABEL: 1, SVG: 1 };
function phoneDigits(t) {
  var map = { A: 2, B: 2, C: 2, D: 3, E: 3, F: 3, G: 4, H: 4, I: 4, J: 5, K: 5, L: 5, M: 6, N: 6, O: 6, P: 7, Q: 7, R: 7, S: 7, T: 8, U: 8, V: 8, W: 9, X: 9, Y: 9, Z: 9 };
  return t.replace(/[A-Z]/g, function(c) { return map[c]; }).replace(/\D/g, '');
}
function linkPhones(root) {
  if (!root) return;
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function(n) {
    for (var p = n.parentNode; p && p !== root.parentNode; p = p.parentNode) { if (p.nodeType === 1 && (PHONE_SKIP[p.nodeName.toUpperCase()] || p.isContentEditable)) return NodeFilter.FILTER_REJECT; }
    PHONE_RE.lastIndex = 0; return PHONE_RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  var nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(function(n) {
    var t = n.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
    PHONE_RE.lastIndex = 0;
    while ((m = PHONE_RE.exec(t))) {
      var num = m[0];
      if (num === '988' || num === '911') {
        var before = t.slice(Math.max(0, m.index - 40), m.index);
        if (!before.trim()) { var ps = n.previousSibling || (n.parentNode && n.parentNode.previousSibling); before = ps ? String(ps.textContent).slice(-40) : ''; }
        if (!/(call|text|dial|llame|mensaje|al)[^.]{0,25}$/i.test(before)) continue;
      }
      frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      var a = document.createElement('a'); a.className = 'tel-link'; a.href = 'tel:' + phoneDigits(num); a.textContent = num; frag.appendChild(a);
      last = m.index + num.length;
    }
    if (!last) return;
    frag.appendChild(document.createTextNode(t.slice(last)));
    n.parentNode.replaceChild(frag, n);
  });
}
(function() {
  var pending = null;
  var run = function() { pending = null; linkPhones(document.body); };
  run();
  try { new MutationObserver(function() { if (!pending) pending = setTimeout(run, 400); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
})();

// Add-to-calendar buttons on dated events
function calSlug(title, st) { return st + '-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function icsDate(d) { return d.replace(/-/g, ''); }
function nextDay(d) { var x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + 1); return x.toISOString().slice(0, 10); }
document.querySelectorAll('[data-cal]').forEach(function(el) {
  var f = el.getAttribute('data-cal').split('|'), st = f[0], en = nextDay(f[1]), title = f[2], where = f[3] || '';
  var g = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + icsDate(st) + '/' + icsDate(en) + '&location=' + encodeURIComponent(where) + '&details=' + encodeURIComponent('From hdvaguide.org. Confirm details with the organizer.');
  var box = document.createElement('div'); box.className = 'ev-add';
  box.innerHTML = '<a href="' + g + '" target="_blank" rel="noopener">+ Google Calendar</a><a href="cal/' + calSlug(title, st) + '.ics">+ Apple or Outlook</a>';
  var body = el.children[1] || el; body.appendChild(box);
});

// Report a problem
function reportProblem(what) {
  var sub = 'Problem on hdvaguide.org' + (what ? ': ' + what : '');
  var body = (what ? 'Listing: ' + what + '\n' : '') + 'Page: ' + location.href + '\n\nWhat is wrong? (broken link, wrong phone number, closed, moved...)\n\n';
  location.href = 'mailto:huntingtonsdiseaseva@gmail.com?subject=' + encodeURIComponent(sub) + '&body=' + encodeURIComponent(body);
}
function openAccessibility() {
  openReader('Accessibility', '#5B2D8E', '<h2 id="rd-title">Accessibility</h2><div class="rd-body">' +
    '<p>Huntington\'s disease affects movement, vision, speech and thinking. We build this guide so that everyone in an HD family can use it, including people living with HD.</p>' +
    '<p><b>Our goal</b> is to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>' +
    '<p><b>Built in:</b></p><ul>' +
    '<li><b>Bigger text and buttons</b> (the Aa button at the top). Your choice is remembered on your device.</li>' +
    '<li><b>Listen</b> reads the page you are on out loud.</li>' +
    '<li>Large tap targets for shaky hands, and phone numbers you can tap to call.</li>' +
    '<li>Works with a keyboard and with screen readers like VoiceOver, TalkBack and NVDA.</li>' +
    '<li>Respects your device setting to reduce motion.</li>' +
    '<li>Plain language, with a Spanish guide and a full-site Spanish translation.</li></ul>' +
    '<p><b>How we check:</b> every section is tested with the axe accessibility checker at phone, tablet and computer sizes. Last full check: December 2026, with no issues found.</p>' +
    '<p><b>Known limits:</b> outside websites we link to have their own accessibility. The full-site Spanish version is an automatic Google translation.</p>' +
    '<p><b>Something hard to use?</b> Please tell us at <a href="mailto:huntingtonsdiseaseva@gmail.com?subject=Accessibility%20on%20hdvaguide.org">huntingtonsdiseaseva@gmail.com</a>. We will fix it or get you the information another way.</p></div>');
}
function openPrivacy() {
  openReader('Privacy', '#5B2D8E', '<h2 id="rd-title">Privacy</h2><div class="rd-body">' +
    '<p>hdvaguide.org is run by HDVA, Huntington\'s Disease Virginia. We keep this simple.</p>' +
    '<p><b>Signup form.</b> If you sign up for updates, we keep your name, email, ZIP code and interests in HDVA\'s Google account. We use them only to send HDVA updates. We never sell or share them. To unsubscribe or have your information deleted, email <a href="mailto:huntingtonsdiseaseva@gmail.com">huntingtonsdiseaseva@gmail.com</a>.</p>' +
    '<p><b>Your lists, checklists and settings</b> (My list, the Start Here checklist, bigger text) are saved only on your own device. We cannot see them. If you share a list, the link itself carries the list.</p>' +
    '<p><b>Photos you submit</b> are reviewed by HDVA before they appear on the site.</p>' +
    '<p><b>Visitor counts.</b> We count visits with GoatCounter, which uses no cookies and does not track you across other sites. It tells us which pages are useful, never who you are.</p>' +
    '<p><b>Ask a Question</b> sends your question to an AI service to write an answer. Do not include names, dates of birth or other private details.</p>' +
    '<p><b>Links to other sites</b> follow those sites\' own privacy rules.</p></div>');
}

// ── START HERE CHECKLIST (saved on this device only) ─────────────────────
(function() {
  var KEY = 'hdva_start_checklist_v1';
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  document.querySelectorAll('[data-checklist="start"] .step-check').forEach(function(cb) {
    var k = cb.getAttribute('data-key');
    cb.checked = !!saved[k];
    cb.closest('.step-item').classList.toggle('done', cb.checked);
    cb.addEventListener('change', function() {
      saved[k] = cb.checked;
      updateStartProgress(cb.checked ? cb : null);
      cb.closest('.step-item').classList.toggle('done', cb.checked);
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
    });
  });
})();

// ── HD EMERGENCY CARD ────────────────────────────────────────────────────
var HD_CARD_TEXT = {
  en: {
    top: 'Medical alert', big: 'I have Huntington\'s disease',
    body: 'HD is a brain disease. It can cause <b>unsteady walking, jerky movements, slurred speech and slow responses</b>. <b>I am not drunk.</b> Please be patient, speak simply, give me time to answer, and call my contact on the back.',
    foot: 'hdvaguide.org', name: 'Name', contact: 'Call', doc: 'HD doctor', notes: 'Meds/allergies',
    swallow: 'Choking risk: trouble swallowing.', falls: 'Falls easily.', vet: 'Veteran.'
  },
  es: {
    top: 'Alerta médica', big: 'Tengo la enfermedad de Huntington',
    body: 'La EH es una enfermedad del cerebro. Puede causar <b>marcha inestable, movimientos involuntarios, habla arrastrada y respuestas lentas</b>. <b>No estoy borracho/a.</b> Por favor tenga paciencia, hable con sencillez, deme tiempo para responder y llame a mi contacto.',
    foot: 'hdvaguide.org', name: 'Nombre', contact: 'Llamar a', doc: 'Médico EH', notes: 'Medicinas/alergias',
    swallow: 'Riesgo de asfixia: dificultad para tragar.', falls: 'Se cae con facilidad.', vet: 'Veterano/a.'
  }
};
HD_CARD_TEXT.bi = {
  top: 'Medical alert / Alerta médica', big: 'I have Huntington\'s disease<br><span style="font-size:11px;font-weight:700">Tengo la enfermedad de Huntington</span>',
  body: 'Brain disease: <b>unsteady walking, jerky movements, slurred speech, slow answers. I am not drunk.</b> Please be patient and call my contact. / <b>No estoy borracho/a.</b> Llame a mi contacto.',
  foot: 'hdvaguide.org', name: 'Name / Nombre', contact: 'Call / Llamar', doc: 'HD doctor', notes: 'Meds',
  swallow: 'Choking risk / Riesgo de asfixia.', falls: 'Falls easily / Se cae.', vet: 'Veteran / Veterano.'
};

function hdEsc(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, function(c) {
    return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
  });
}

function updateHDCard(prefix) {
  var g = function(id) { var el = document.getElementById(prefix + '-cb-' + id); return el ? el : null; };
  if (!g('lang')) return;
  var t = HD_CARD_TEXT[g('lang').value] || HD_CARD_TEXT.en;
  var val = function(id) { return hdEsc((g(id).value || '').trim()); };
  document.getElementById(prefix + '-cardFront').innerHTML =
    '<div class="hc-top">' + t.top + '</div>' +
    '<div class="hc-big">' + t.big + '</div>' +
    '<div class="hc-body">' + t.body + '</div>' +
    '<div class="hc-foot"><span>Huntington\'s Disease Virginia</span><span>' + t.foot + '</span></div>';
  var contact = [val('contact'), val('contact-ph')].filter(Boolean).join(' &middot; ');
  var doc = [val('doc'), val('doc-ph')].filter(Boolean).join(' &middot; ');
  var flags = [];
  if (g('swallow').checked) flags.push(t.swallow);
  if (g('falls').checked) flags.push(t.falls);
  if (g('vet').checked) flags.push(t.vet);
  document.getElementById(prefix + '-cardBack').innerHTML =
    '<div class="hc-row"><span class="hc-k">' + t.name + ':</span><span class="hc-v">' + val('name') + '</span></div>' +
    '<div class="hc-row"><span class="hc-k">' + t.contact + ':</span><span class="hc-v">' + contact + '</span></div>' +
    '<div class="hc-row"><span class="hc-k">' + t.doc + ':</span><span class="hc-v">' + doc + '</span></div>' +
    '<div class="hc-row"><span class="hc-k">' + t.notes + ':</span><span class="hc-v">' + val('notes') + '</span></div>' +
    '<div class="hc-row"><span class="hc-k">911 / 988</span><span class="hc-v" style="border:none">' + (g('lang').value === 'en' ? 'Emergency / Crisis line' : 'Emergencia / Crisis') + '</span></div>' +
    (flags.length ? '<div class="hc-flags">' + flags.join(' ') + '</div>' : '');
}

function printHDCard(prefix) {
  updateHDCard(prefix);
  var area = document.getElementById('card-print-area');
  area.innerHTML = '';
  ['cardFront', 'cardBack'].forEach(function(side) {
    var c = document.getElementById(prefix + '-' + side).cloneNode(true);
    c.removeAttribute('id');
    area.appendChild(c);
  });
  document.body.classList.add('printing-card');
  var done = function() { document.body.classList.remove('printing-card'); area.innerHTML = ''; window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  window.print();
  setTimeout(function() { if (!window.matchMedia || !window.matchMedia('print').matches) done(); }, 1000);
}

updateHDCard('start');
updateHDCard('espanol');


// ── OPTION A: GROUPED MENU + HOME ────────────────────────────────────────
function markNav(id) {
  document.querySelectorAll('[data-tab]').forEach(function(a) {
    var on = a.getAttribute('data-tab') === id;
    a.classList.toggle('current', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  document.querySelectorAll('.nav-group').forEach(function(g) {
    g.querySelector('.nav-top').classList.toggle('current', !!g.querySelector('[data-tab="' + id + '"]'));
  });
}
function closeNavMenus(except) {
  document.querySelectorAll('.nav-group.open').forEach(function(g) {
    if (g === except) return;
    g.classList.remove('open');
    g.querySelector('.nav-top').setAttribute('aria-expanded', 'false');
  });
}
function toggleNavGroup(btn) {
  var g = btn.closest('.nav-group');
  closeNavMenus(g);
  var open = !g.classList.contains('open');
  g.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}
document.addEventListener('click', function(e) { if (!e.target.closest('.nav-group')) closeNavMenus(); });
document.addEventListener('keydown', function(e) { if (e.key === 'Escape') { closeNavMenus(); closeSheet(); } });
function openSheet() { var s = document.getElementById('nav-sheet'); s.hidden = false; var b = s.querySelector('.sheet-head button'); if (b) b.focus(); }
function closeSheet() { var s = document.getElementById('nav-sheet'); if (s) s.hidden = true; }

function fhAsk(e) {
  e.preventDefault(); var q = document.getElementById('fh-q').value.trim(), first = document.querySelector('#fh-results .gs-item');
  if (q && first && !first.classList.contains('gs-ask') && q.split(/\s+/).length < 4 && !/\?$/.test(q)) { first.click(); return; }
  var h = document.getElementById('home-q'), r = document.getElementById('home-results'); if (r) r.innerHTML = ''; if (h) h.value = q; homeAsk(e);
}
function homeAsk(e) {
  e.preventDefault();
  var q0 = document.getElementById('home-q').value.trim();
  var first = document.querySelector('#home-results .gs-item');
  if (q0 && first && !first.classList.contains('gs-ask')) { first.click(); return; }
  var q = q0;
  location.hash = '#search';
  if (!q) return;
  setTimeout(function() {
    var inp = document.getElementById('ai-input');
    if (inp) { inp.value = q; try { sendMessage(); } catch (err) {} }
    document.getElementById('home-q').value = '';
  }, 60);
}
function homeFilter(e, loc, cat) {
  if (e) e.preventDefault();
  switchTab('resources', null);
  var lf = document.getElementById('locFilter'), cf = document.getElementById('catFilter'), q = document.getElementById('search');
  if (q) q.value = '';
  if (lf) lf.value = loc || '';
  if (cf) cf.value = cat ? cat.replace(/&amp;/g, '&') : '';
  try { renderResources(); } catch (err) {}
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function goCard(e) {
  e.preventDefault();
  switchTab('start', null);
  setTimeout(function() { var c = document.getElementById('start-card'); if (c) c.scrollIntoView({ behavior: 'smooth' }); }, 60);
}
function paintHomeNews() {
  var box = document.getElementById('home-news');
  if (!box || !allNewsItems || !allNewsItems.length) return;
  box.innerHTML = allNewsItems.slice(0, 3).map(function(it) {
    return '<a class="hn-item" href="#news" onclick="event.preventDefault();openNews(' + allNewsItems.indexOf(it) + ')">' +
      '<span class="hn-src" style="color:' + hdEsc(it.color) + '">' + hdEsc(it.sourceLabel) + (it.dateStr ? ' &middot; ' + hdEsc(it.dateStr) : '') + '</span>' +
      '<span class="hn-title">' + hdEsc(it.title) + '</span></a>';
  }).join('');
}
function paintHomeFaces(faces) {
  var box = document.getElementById('home-faces');
  var st = document.getElementById('stat-faces');
  if (st) st.textContent = faces && faces.length ? faces.length : '0';
  if (!box || !faces || !faces.length) return;
  var cells = box.querySelectorAll('.fm');
  faces.slice(0, cells.length).forEach(function(f, i) {
    cells[i].innerHTML = '<img src="' + hdEsc(f.url) + '" alt="' + hdEsc(f.name) + '" loading="' + (i < 3 ? 'eager' : 'lazy') + '" decoding="async" onerror="this.remove()"/>';
  });
}
(function initHomeStats() {
  try { var st = document.getElementById('stat-res'); if (st) st.textContent = dirResources().length; } catch (e) {}
  // Show the mural photos saved from a previous visit straight away.
  try { var c = JSON.parse(localStorage.getItem('hdva_faces_cache_v1') || 'null'); if (c && c.length) paintHomeFaces(c); } catch (e) {}
  try { var n = JSON.parse(localStorage.getItem('hdva_news_cache_v1') || 'null'); if (n && n.items && n.items.length && !allNewsItems.length) { allNewsItems = n.items.slice().sort(function(a,b){return (b.ts||0)-(a.ts||0);}); paintHomeNews(); } } catch (e) {}
})();


// ── PHOTO ALBUMS ─────────────────────────────────────────────────────────
var DRIVE_ALBUMS = { 'awareness-day-2026-jth': ["181VPhURGS66jqWWIn9mhztch0PsDoRuq", "1oUfOfFFV5N4h64NhxjO038X3XIz_fpaA", "1WT9vUHJ4AUIB5MkyFkls4BOZdrneIMmg", "1Pz7ky7-OQfRB_sxl7l_5S47ARPiC1X90", "1UZQx2H0EEaMuKmQS26pjVFcEQ5PmjMMZ", "15IIHup97Oe2gc1GRO-EO0J5kECpxWURH", "1JIEPP5TLVXscIQ3a2m7IXfcPbQVsb8ml", "1botflspbPfuzRcODOCGsjCTen_iTkt34", "1FX1x_UC2pBM6pyLX87AHoYDqtFfBy3sq", "1D8rHs-c_15izzBdEHY6bYKRDrHIbQjIA", "1wOSZW5mvV0IdLpyWiV6OKftrFj8AgfV-", "1RMC6eUNwM1GjmcblMZRziFJF1PsBHFnJ", "18_graWRGk5yHORy1TLDLCaIkqBSl1G4I", "1Fyqn1nviDFMmjPloF7s5TmOu6608qYOF", "1YbGhEZNJ6G5BDft3XdNtoOe8QllED8zA", "1eShFoVpw8dnG2VfYYz5ALvPQR9TSAIeo", "1MV0Sp110UKMR2vkLzU1R92WH8t76msT5", "1S1IhvuEvQQNTTH3D_kuvq1lFXw2QWhCf", "1yukF36jiYsACRk59qiFsr8wMUJSV-phT", "16Cq2yexSeE0sI2xrp6Th4f9arnsqCUSx", "1qS3bYO60LNP-7Qn3gunvM-NiztZxnHiH", "1fBtTJgWBhFCLs1fHmhrTiRBOCTI94NHD", "1v3SNAOrgYaTok5WFh7VyKmCBRjlmEGDk", "1x4mYOW_LcTUsekSTALaSgyNk7_cZKnH5", "1RhALpa704ZG35vbHzRUGZYBWvXn9s-wp", "1djj6Ol4jNw8ikOBzvTG9ikCZjzh0H9ow", "1JRhSnqRLzNNgqPWwuabOjJV6yBAcLOJO", "1zFT0vwUa3Zs35kl-_ACYTBix2SNgG6SW", "1BBuTMN2ZRB6QzQQVgVgNreP9SpaFBtZg", "1T6YR5PO3x3EeKe9e3J--foNtDJmQu5ue", "1RdqxjmVYvwyy8y998mA-x5Rns2yjEGop", "1vsVrTnRjATNqvck0oqHyBrcasy6ltBGO", "1sY17aoZ-m7rLiwH3Qp8n2i-9h3B4-nEz", "1EgQKCujq6tV71vuptxDE6DeIEL33uwti", "1AHzlYUTafcFt2fixhBrJUSb669oCIlzw", "1XpBxHjakzZlwb4AxybKK4XOJLnBVuL8I", "1xNsuHFvCB_CYW_JSJ6U7OFhOmveWkY2u", "103Il8QWcdPD5ORMPvHlJ11cSgOiJMQdU", "1LVv56_n2VGHjsb4NEcA-eJl1QZeZfthf", "1iosBuH_Mu-USP-_0y8Hf3nHSW8ylYkgF", "1Uaf99wN371Jp2BQDfKliG_H6PhqqhzWq", "1K2pRjMqyJaSthm7BeWoCDDrEOUZTy4XS", "1pi6oc9MPO8XdUXNUmpvYf49tITqVx-gg", "13lByM-R1zVlC4DytDajT_vTXMHqnIFY2", "183vlmARqobfJW3RChT6lqsb5o-JDJWCz", "1Q50A-LcwQm9rOHjbalfh4vx0POz5OMJ9", "1kH5D-pt6Rx0IW39ODjDS0N6LZHOGRhJ2", "1gK-GyW7BDYZSNfjKighfJydXLPaCkWgR", "10LM2Fo98lvR_kIOyk9ZhOif5wJEyhZOP", "1nQLs3yYbQMdIiHO_3eQFwCGjJ2FhRTj_", "17__zWkvRHg61uSOIA2dxftx9Ot5juEfO", "1JkdtsNTlOcb_67ydBk76vhSb8p2lcwWY", "1oGUxYuiY23p6EvseH22Ou86pz4AJC6hr", "1UP-eDUW9gRk7819nIUSTNaSg0I-UKw5V", "1TTSUKuFv2Cc2ijxuwqyCuJVuqCBWXPLI", "1bHEoQnU-r4BiXYJcx5xjTg3PsFawW-Rf", "1nEqOokhpuwtfsHH2q8dVUSmVkeq7Oifp", "1OlmFYbelHuT5zZaxGJmxEZZdGR_gZ1nl", "17klc4tCme5QkT6oo0pGcyEnUtH2VKPSH", "1GcqyzqTrntkqXiVyvAMS4u9lUBgkRIUI", "11_njWzFF_NNFloAOQY7bHiAqUrCRHj4q", "10ziu0ADdqhmBZyfS3vdNapm8PCxxnzv0", "1ezzUrRlpJq-ahJdpEuX0wzqXWQBByYaP", "1f8lcni-U4HEWQ_idPscJkYM1-0uOoS-r", "1Wu4KZJ4B99zyiDDjdxK1ZJPT89g3FlnB", "1rAaPQ26X_cwiYr-Zs68WnIzX4iuiIOwH", "1IIguQKDGx0q6YDSUi4R89lMBT-SkRbJ6", "1UUoduiel8HJzxghh3Mf4fwBmK9kPogKV", "1lFulC9ET1_sdB6YuMcX4K23dMWHflH1U"] };
var ALBUMS = { 'awareness-day-2026-jth': DRIVE_ALBUMS['awareness-day-2026-jth'], 'awareness-day-2026': ["DSC09295", "DSC09300", "DSC09305", "DSC09311", "DSC09313", "DSC09316", "DSC09317", "DSC09323", "DSC09331", "DSC09338", "DSC09340", "DSC09343", "DSC09350", "DSC09356", "DSC09359", "DSC09361", "DSC09363", "DSC09366", "DSC09367", "DSC09370", "DSC09375", "DSC09380", "DSC09381", "DSC09388", "DSC09397", "DSC09399", "DSC09407", "DSC09412", "DSC09415", "DSC09421", "DSC09429", "DSC09436", "DSC09441", "DSC09445", "DSC09452", "DSC09456", "DSC09460", "DSC09465", "DSC09473", "DSC09479", "DSC09481", "DSC09484", "DSC09490", "DSC09492", "DSC09494", "DSC09497", "DSC09503"] };
var lbState = { album: null, i: 0, credit: '' };
// JTH photos stored on the site (the rest still load from Google Drive until web-size copies arrive).
var ALBUM_LOCAL = { 'awareness-day-2026-jth': {"1oUfOfFFV5N4h64NhxjO038X3XIz_fpaA": "JTH-02", "1WT9vUHJ4AUIB5MkyFkls4BOZdrneIMmg": "JTH-03", "1Pz7ky7-OQfRB_sxl7l_5S47ARPiC1X90": "JTH-04", "1UZQx2H0EEaMuKmQS26pjVFcEQ5PmjMMZ": "JTH-05", "15IIHup97Oe2gc1GRO-EO0J5kECpxWURH": "JTH-06", "1JIEPP5TLVXscIQ3a2m7IXfcPbQVsb8ml": "JTH-07", "1botflspbPfuzRcODOCGsjCTen_iTkt34": "JTH-08", "1FX1x_UC2pBM6pyLX87AHoYDqtFfBy3sq": "JTH-09", "1D8rHs-c_15izzBdEHY6bYKRDrHIbQjIA": "JTH-10", "1RMC6eUNwM1GjmcblMZRziFJF1PsBHFnJ": "JTH-12", "18_graWRGk5yHORy1TLDLCaIkqBSl1G4I": "JTH-13", "1YbGhEZNJ6G5BDft3XdNtoOe8QllED8zA": "JTH-15", "1qS3bYO60LNP-7Qn3gunvM-NiztZxnHiH": "JTH-21", "1fBtTJgWBhFCLs1fHmhrTiRBOCTI94NHD": "JTH-22", "1v3SNAOrgYaTok5WFh7VyKmCBRjlmEGDk": "JTH-23", "1x4mYOW_LcTUsekSTALaSgyNk7_cZKnH5": "JTH-24", "1RhALpa704ZG35vbHzRUGZYBWvXn9s-wp": "JTH-25", "1sY17aoZ-m7rLiwH3Qp8n2i-9h3B4-nEz": "JTH-33", "1EgQKCujq6tV71vuptxDE6DeIEL33uwti": "JTH-34", "1LVv56_n2VGHjsb4NEcA-eJl1QZeZfthf": "JTH-39", "13lByM-R1zVlC4DytDajT_vTXMHqnIFY2": "JTH-44", "1kH5D-pt6Rx0IW39ODjDS0N6LZHOGRhJ2": "JTH-47", "10LM2Fo98lvR_kIOyk9ZhOif5wJEyhZOP": "JTH-49", "1nQLs3yYbQMdIiHO_3eQFwCGjJ2FhRTj_": "JTH-50", "17__zWkvRHg61uSOIA2dxftx9Ot5juEfO": "JTH-51", "1UP-eDUW9gRk7819nIUSTNaSg0I-UKw5V": "JTH-54", "1bHEoQnU-r4BiXYJcx5xjTg3PsFawW-Rf": "JTH-56", "1nEqOokhpuwtfsHH2q8dVUSmVkeq7Oifp": "JTH-57", "11_njWzFF_NNFloAOQY7bHiAqUrCRHj4q": "JTH-61", "1ezzUrRlpJq-ahJdpEuX0wzqXWQBByYaP": "JTH-63", "1f8lcni-U4HEWQ_idPscJkYM1-0uOoS-r": "JTH-64", "1Wu4KZJ4B99zyiDDjdxK1ZJPT89g3FlnB": "JTH-65", "1rAaPQ26X_cwiYr-Zs68WnIzX4iuiIOwH": "JTH-66", "1lFulC9ET1_sdB6YuMcX4K23dMWHflH1U": "JTH-69"} };
function albumLocal(key, n) { var L = ALBUM_LOCAL[key]; return L && L[n] ? 'photos/' + key + '/' + L[n] : ''; }
function albumThumb(key, n) { var l = albumLocal(key, n); if (l) return l + '-t.jpg'; return DRIVE_ALBUMS[key] ? 'https://lh3.googleusercontent.com/d/' + n + '=w640' : 'photos/' + key + '/' + n + '-t.jpg'; }
function albumFull(key, n) { var l = albumLocal(key, n); if (l) return l + '.jpg'; return DRIVE_ALBUMS[key] ? 'https://lh3.googleusercontent.com/d/' + n + '=w1600' : 'photos/' + key + '/' + n + '.jpg'; }
function renderAlbums() {
  var tot = document.getElementById('album-ad26-total');
  if (tot) tot.textContent = ALBUMS['awareness-day-2026'].length + ALBUMS['awareness-day-2026-jth'].length;
  document.querySelectorAll('.album-grid[data-album]').forEach(function(grid) {
    if (grid.children.length) return;
    var key = grid.getAttribute('data-album'), list = ALBUMS[key] || [];
    var count = document.getElementById(grid.id.replace('-grid', '-count'));
    if (count) count.textContent = list.length + ' photos';
    grid.innerHTML = list.map(function(n, i) {
      return '<button type="button" aria-label="Open photo ' + (i + 1) + ' of ' + list.length + '" onclick="openLightbox(\'' + key + '\',' + i + ')">' +
        '<img src="' + albumThumb(key, n) + '" alt="Awareness Day photo ' + (i + 1) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" width="640" height="427" onerror="this.closest(\'button\').style.display=\'none\'"/></button>';
    }).join('');
  });
}
function openLightbox(key, i) {
  var grid = document.querySelector('.album-grid[data-album="' + key + '"]');
  lbState = { album: key, i: i, credit: grid ? grid.getAttribute('data-credit') : '' };
  document.getElementById('lightbox').hidden = false;
  showLightbox();
  document.querySelector('.lb-close').focus();
}
function showLightbox() {
  var list = ALBUMS[lbState.album], n = list[lbState.i];
  var img = document.getElementById('lb-img');
  img.referrerPolicy = 'no-referrer';
  img.src = albumFull(lbState.album, n);
  img.alt = 'Awareness Day photo ' + (lbState.i + 1);
  document.getElementById('lb-cap').textContent = (lbState.i + 1) + ' / ' + list.length + (lbState.credit ? '  ·  ' + lbState.credit : '');
  [-1, 1].forEach(function(d) { var m = list[(lbState.i + d + list.length) % list.length]; var pre = new Image(); pre.referrerPolicy = 'no-referrer'; pre.src = albumFull(lbState.album, m); });
}
function stepLightbox(d) { var L = ALBUMS[lbState.album].length; lbState.i = (lbState.i + d + L) % L; showLightbox(); }
function closeLightbox() { document.getElementById('lightbox').hidden = true; }
document.addEventListener('keydown', function(e) {
  var lbx = document.getElementById('lightbox'); if (!lbx || lbx.hidden) return;
  if (e.key === 'ArrowLeft') stepLightbox(-1); else if (e.key === 'ArrowRight') stepLightbox(1); else if (e.key === 'Escape') closeLightbox();
});
document.addEventListener('DOMContentLoaded', function() {
  var lb = document.getElementById('lightbox'), x0 = null;
  if (!lb) return;
  lb.addEventListener('click', function(e) { if (e.target === lb) closeLightbox(); });
  lb.addEventListener('touchstart', function(e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function(e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1); x0 = null; });
});


// ── PHOTO SUBMISSIONS (go to Cloudinary for review; never shown automatically) ──
var ALBUM_SUBMIT_TAG = 'album_submission';
function previewAlbumPhotos() {
  var files = Array.prototype.slice.call(document.getElementById('sb-files').files, 0, 20);
  document.getElementById('sb-previews').innerHTML = files.map(function(f) {
    return '<img alt="" src="' + URL.createObjectURL(f) + '"/>';
  }).join('');
  document.getElementById('sb-status').textContent = files.length ? files.length + ' photo' + (files.length > 1 ? 's' : '') + ' ready to send' : '';
  document.getElementById('sb-status').classList.remove('err');
}
function shrinkPhoto(file) {
  // Resize big phone photos to 2400px on the long side before upload.
  return new Promise(function(resolve) {
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function() {
      var scale = Math.min(1, 2400 / Math.max(img.naturalWidth, img.naturalHeight));
      if (scale === 1 && file.size < 8e6) { resolve(file); return; }
      var c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(function(b) { resolve(b || file); }, 'image/jpeg', 0.88);
    };
    img.onerror = function() { resolve(file); };
    img.src = url;
  });
}
async function submitAlbumPhotos(e) {
  e.preventDefault();
  var files = Array.prototype.slice.call(document.getElementById('sb-files').files, 0, 20);
  var st = document.getElementById('sb-status'), btn = document.getElementById('sb-btn');
  st.classList.remove('err');
  if (!files.length) { st.textContent = 'Please choose at least one photo.'; st.classList.add('err'); return; }
  var clean = function(v) { return encodeURIComponent((v || '').trim().replace(/[|=]/g, ' ')); };
  var ctx = 'type=album|name=' + clean(document.getElementById('sb-name').value) +
    '|email=' + clean(document.getElementById('sb-email').value) +
    '|event=' + clean(document.getElementById('sb-event').value) +
    '|credit=' + clean(document.getElementById('sb-credit').value) + '|consent=yes';
  btn.disabled = true;
  var done = 0, failed = 0;
  for (var i = 0; i < files.length; i++) {
    st.textContent = 'Sending photo ' + (i + 1) + ' of ' + files.length + '...';
    try {
      var blob = await shrinkPhoto(files[i]);
      var fd = new FormData();
      fd.append('file', blob, files[i].name.replace(/\.\w+$/, '') + '.jpg');
      fd.append('upload_preset', CLOUDINARY_PRESET);
      fd.append('tags', ALBUM_SUBMIT_TAG);
      fd.append('context', ctx);
      var r = await fetch('https://api.cloudinary.com/v1_1/' + CLOUDINARY_CLOUD + '/image/upload', { method: 'POST', body: fd });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      done++;
    } catch (err) { failed++; console.log('Album upload failed:', err && err.message); }
  }
  btn.disabled = false;
  if (done) {
    document.getElementById('photo-submit').reset();
    document.getElementById('sb-previews').innerHTML = '';
    sparkle(btn);
    st.textContent = 'Thank you! ' + done + ' photo' + (done > 1 ? 's' : '') + ' sent. We review every photo before adding it to the album.' + (failed ? ' ' + failed + ' did not upload; please try those again.' : '');
  } else {
    st.textContent = 'Sorry, the photos did not upload. Please try again, or text them to (804) 396-3568.';
    st.classList.add('err');
  }
}
document.addEventListener('DOMContentLoaded', function() {
  var d = document.getElementById('sb-drop'); if (!d) return;
  ['dragenter', 'dragover'].forEach(function(ev) { d.addEventListener(ev, function(e) { e.preventDefault(); d.classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function(ev) { d.addEventListener(ev, function(e) { e.preventDefault(); d.classList.remove('over'); }); });
  d.addEventListener('drop', function(e) {
    var inp = document.getElementById('sb-files');
    try { inp.files = e.dataTransfer.files; previewAlbumPhotos(); } catch (err) {}
  });
});


// ── PROCLAMATION GENERATOR ───────────────────────────────────────────────
function buildProclamation() {
  var v = function(id, d) { var x = (document.getElementById(id) || {}).value; return (x && x.trim()) || d; };
  var place = v('pr-place', '[City or County]'), who = v('pr-official', '[Mayor or Chair name]'), date = v('pr-date', 'May 15, 2027');
  var story = v('pr-story', '');
  var yr = (date.match(/\d{4}/) || ['2027'])[0];
  var t = 'PROCLAMATION\n' + place + '\nHuntington\'s Disease Awareness Day\n\n' +
    'WHEREAS, Huntington\'s disease (HD) is a rare, inherited brain disorder that slowly affects movement, thinking and emotions, and is often described as having the symptoms of ALS, Parkinson\'s and Alzheimer\'s at the same time; and\n\n' +
    'WHEREAS, about 41,000 Americans have symptoms of HD and more than 200,000 are at risk of inheriting it, and every child of a parent with HD has a 50 percent chance of inheriting the gene; and\n\n' +
    'WHEREAS, symptoms usually begin between ages 30 and 50, though HD can also affect children and teens, and families often care for loved ones across several generations; and\n\n' +
    (story ? 'WHEREAS, ' + story.replace(/[.;]+$/, '') + '; and\n\n' : '') +
    'WHEREAS, there is not yet a cure, but researchers, clinicians and families are working together on promising treatments, and awareness helps families find care, support and research opportunities; and\n\n' +
    'WHEREAS, the Commonwealth of Virginia recognizes May as Huntington\'s Disease Awareness Month, and the amaryllis is the international symbol of hope for HD;\n\n' +
    'NOW, THEREFORE, I, ' + who + ', do hereby proclaim ' + date + ' as\n\nHUNTINGTON\'S DISEASE AWARENESS DAY\n\nin ' + place + ', and I call this observance to the attention of all our residents.\n\n' +
    'Signed this ____ day of ____________, ' + yr + '.\n\n______________________________\n' + who;
  var el = document.getElementById('procl-text'); if (el) el.textContent = t;
  return t;
}
function copyProclamation() {
  var t = buildProclamation(), msg = document.getElementById('procl-copied');
  var done = function() { sparkle(document.querySelector('.procl-btns .sb-btn')); msg.textContent = 'Copied! Paste it into your email to the mayor\'s office.'; setTimeout(function() { msg.textContent = ''; }, 4000); };
  if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function() { msg.textContent = 'Select the text above and copy it.'; });
  else msg.textContent = 'Select the text above and copy it.';
}
function printProclamation() {
  var t = buildProclamation(), w = window.open('', '_blank');
  if (!w) return;
  var esc = t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  w.document.write('<!doctype html><title>HD Awareness Day Proclamation</title><body style="font-family:Georgia,serif;font-size:14pt;line-height:1.6;max-width:7in;margin:0.8in auto;white-space:pre-wrap">' + esc + '</body>');
  w.document.close(); w.focus(); w.print();
}
document.addEventListener('DOMContentLoaded', buildProclamation);


// Results reported so far, matched to trials by drug name. Reviewed December 2026.
var TRIAL_RESULTS = [
  { re: /AMT-?130/i, drug: 'AMT-130', txt: 'Three-year data showed about 75% slower disease progression at the high dose compared with a matched outside group; these results were peer reviewed and published in The Lancet Neurology in December 2026. The FDA accepted uniQure’s application with priority review; a decision is expected by May 1, 2027.' },
  { re: /votoplam|PTC518/i, drug: 'Votoplam', txt: 'In the 24-month Phase 2 PIVOT-HD study, the 10 mg dose slowed progression by about 52% (28% at 5 mg) compared with a natural history group, and safety looked good. The Phase 3 INVEST-HD trial compares 10 mg with placebo in about 770 people.' },
  { re: /SKY-?0515/i, drug: 'SKY-0515', txt: 'At 9 mg, SKY-0515 lowered mutant huntingtin protein by more than 60% through 15 months. Clinical scores held steady while a natural history group declined (small group of 15 people). No treatment-related serious side effects were reported.' },
  { re: /pridopidine/i, drug: 'Pridopidine', txt: 'The earlier PROOF-HD study missed its main goal, and European regulators did not approve it. A new confirmatory Phase 3 study, PRECISE-HD, has started in Europe.' },
  { re: /brezosiran|ALN-?HTT/i, drug: 'Brezosiran', txt: 'Early testing lowered huntingtin in spinal fluid by up to about 64%. Alnylam plans a larger placebo-controlled study in 2027.' }
];
function trialResult(s) {
  var ps = s.protocolSection || {}, blob = JSON.stringify((ps.armsInterventionsModule || {}).interventions || []) + ' ' + ((ps.identificationModule || {}).briefTitle || '') + ' ' + ((ps.identificationModule || {}).officialTitle || '');
  for (var i = 0; i < TRIAL_RESULTS.length; i++) if (TRIAL_RESULTS[i].re.test(blob)) return TRIAL_RESULTS[i];
  return null;
}
function trialPhase(s) {
  var ph = (((s.protocolSection || {}).designModule || {}).phases || []).filter(function(x) { return x !== 'NA'; });
  return ph.length ? 'Phase ' + ph.map(function(x) { return x.replace('EARLY_PHASE1', 'Early 1').replace('PHASE', ''); }).join('/') : 'Observational';
}
function trialLocs(s) { return (((s.protocolSection || {}).contactsLocationsModule || {}).locations) || []; }
function trialWhere(s) {
  var L = trialLocs(s), va = L.filter(function(l) { return l.state === 'Virginia' || l.locationState === 'Virginia'; });
  if (!L.length) return 'Sites not listed yet';
  var fmt = function(l) { return [l.city || l.locationCity, (l.state || l.locationState || l.country || l.locationCountry)].filter(Boolean).join(', '); };
  if (va.length) return 'Virginia: ' + va.map(fmt).filter(function(x, i, a) { return a.indexOf(x) === i; }).join('; ') + (L.length > va.length ? ' + ' + (L.length - va.length) + ' more sites' : '');
  var us = L.filter(function(l) { return (l.country || l.locationCountry) === 'United States'; });
  var near = us.filter(function(l) { return /^(Maryland|District of Columbia|North Carolina|West Virginia|Pennsylvania|Tennessee|Kentucky)$/.test(l.state || ''); });
  if (near.length) return 'Nearby: ' + fmt(near[0]) + (L.length > 1 ? ' + ' + (L.length - 1) + ' more sites' : '');
  if (us.length) return fmt(us[0]) + (L.length > 1 ? ' + ' + (L.length - 1) + ' more sites' : '');
  return fmt(L[0]) + (L.length > 1 ? ' + ' + (L.length - 1) + ' more sites' : '');
}
function renderHomeTrials() {
  var n = document.getElementById('home-trials-n'); if (!n || !allLiveTrials) return;
  var isVA = function(s) { return trialLocs(s).some(function(l) { return l.state === 'Virginia' || l.locationState === 'Virginia'; }); };
  var va = allLiveTrials.filter(isVA);
  n.textContent = allLiveTrials.length;
  document.getElementById('home-trials-va').textContent = va.length;
  var score = function(s) { return (isVA(s) ? 100 : 0) + (trialResult(s) ? 50 : 0) + (/3/.test(trialPhase(s)) ? 20 : /2/.test(trialPhase(s)) ? 10 : 0) + (((s.protocolSection || {}).designModule || {}).studyType === 'INTERVENTIONAL' ? 5 : 0); };
  var pick = allLiveTrials.slice().sort(function(a, b) { return score(b) - score(a); }).slice(0, 3);
  document.getElementById('home-trials-list').innerHTML = pick.map(function(s) {
    var ps = s.protocolSection || {}, id = ps.identificationModule || {}, st = (ps.statusModule || {}).overallStatus || '', r = trialResult(s);
    return '<button type="button" class="tr-card" onclick="openTrial(\'' + escHtml(id.nctId || '') + '\')"><div class="tags"><span>' + escHtml(trialPhase(s)) + '</span><span class="rec">' + (st === 'RECRUITING' ? 'Recruiting' : 'Opening soon') + '</span>' + (isVA(s) ? '<span class="va">Virginia site</span>' : '') + '</div>' +
      '<b>' + escHtml(r ? r.drug + ': ' : '') + escHtml(id.briefTitle || '') + '</b><span class="loc">' + escHtml(trialWhere(s)) + '</span>' +
      (r ? '<span class="res">Results so far: ' + escHtml(r.txt.split('. ')[0]) + '.</span>' : '') + '<span class="more">Details, sites and eligibility</span></button>';
  }).join('') || '<span style="font-size:14px;color:#DCD0EC">See all trials on the Clinical Trials page.</span>';
  var asof = document.getElementById('home-trials-asof');
  if (asof) asof.textContent = 'Live from ClinicalTrials.gov, updated ' + new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) + '. Results summaries reviewed December 2026.';
}
function openTrial(nct) {
  var s = allLiveTrials.concat(typeof COE_TRIALS !== 'undefined' ? COE_TRIALS : []).filter(function(x) { return ((x.protocolSection || {}).identificationModule || {}).nctId === nct; })[0]; if (!s) return;
  var ps = s.protocolSection || {}, id = ps.identificationModule || {}, st = ps.statusModule || {}, el = ps.eligibilityModule || {}, sp = (ps.sponsorCollaboratorsModule || {}).leadSponsor || {}, dm = ps.descriptionModule || {};
  var iv = ((ps.armsInterventionsModule || {}).interventions || []).map(function(x) { return x.name; }).filter(function(x, i, a) { return x && a.indexOf(x) === i; }).join(', ');
  var L = trialLocs(s).slice().sort(function(a, b) { return (b.state === 'Virginia') - (a.state === 'Virginia') || ((a.country === 'United States') ? -1 : 1) - ((b.country === 'United States') ? -1 : 1); });
  var r = trialResult(s), contact = ((ps.contactsLocationsModule || {}).centralContacts || [])[0];
  var sum = String(dm.briefSummary || '').split(/\n+/).filter(Boolean);
  openReader('Clinical trial · ' + (id.nctId || ''), '#0F766E',
    '<h2 id="rd-title">' + escHtml(id.briefTitle || '') + '</h2><p class="rd-meta">' + escHtml(sp.name || '') + '</p>' +
    '<dl><dt>Phase</dt><dd>' + escHtml(trialPhase(s)) + '</dd><dt>Status</dt><dd>' + escHtml((st.overallStatus || '').replace(/_/g, ' ').toLowerCase().replace(/^./, function(c) { return c.toUpperCase(); })) + '</dd>' +
    (iv ? '<dt>Treatment</dt><dd>' + escHtml(iv) + '</dd>' : '') +
    '<dt>Who can join</dt><dd>' + escHtml([el.minimumAge && 'Ages ' + el.minimumAge + (el.maximumAge ? ' to ' + el.maximumAge : ' and up'), el.sex && el.sex !== 'ALL' ? el.sex.toLowerCase() + ' only' : '', el.healthyVolunteers ? 'healthy volunteers accepted' : ''].filter(Boolean).join(', ') || 'See full criteria') + '</dd>' +
    (st.startDateStruct ? '<dt>Started</dt><dd>' + escHtml(st.startDateStruct.date) + '</dd>' : '') + '</dl>' +
    '<h3>Results so far</h3>' + (r ? '<div class="rd-result">' + escHtml(r.txt) + '</div>' : '<div class="rd-result none">No results have been reported for this study yet.</div>') +
    (sum.length ? '<h3>About this study</h3><div class="rd-body" style="font-size:16px">' + sum.slice(0, 4).map(function(x) { return '<p>' + escHtml(x) + '</p>'; }).join('') + '</div>' : '') +
    '<h3>Where it’s happening</h3>' + (L.length ? '<ul class="rd-sites">' + L.slice(0, 25).map(function(l) { return '<li>' + escHtml([l.facility, l.city, l.state || l.country].filter(Boolean).join(', ')) + (l.status === 'RECRUITING' ? ' <b style="color:#166534">recruiting</b>' : '') + '</li>'; }).join('') + (L.length > 25 ? '<li>and ' + (L.length - 25) + ' more</li>' : '') + '</ul>' : '<p>Sites are not listed yet.</p>') +
    (contact ? '<h3>Contact</h3><p style="font-size:15px">' + escHtml(contact.name || '') + (contact.phone ? ' · ' + escHtml(contact.phone) : '') + (contact.email ? ' · <a href="mailto:' + escHtml(contact.email) + '">' + escHtml(contact.email) + '</a>' : '') + '</p>' : '') +
    '<div class="rd-credit">Study details come live from ClinicalTrials.gov, the U.S. government’s trial registry. Talk with your HD doctor before joining any trial.</div>' +
    '<div class="rd-cta"><a class="btn-line" href="https://clinicaltrials.gov/study/' + encodeURIComponent(id.nctId || '') + '" target="_blank" rel="noopener">Full listing on ClinicalTrials.gov</a><a class="btn-plum" href="#trials" onclick="closeReader()">All HD trials</a></div>');
}


// ── LITTLE JOYS ─────────────────────────────────────────────────────────
function sparkle(el) {
  if (!el || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var r = el.getBoundingClientRect(), cols = ['#be185d', '#7c3aed', '#fde047', '#22d3ee', '#16a34a'];
  for (var i = 0; i < 18; i++) {
    var d = document.createElement('span'); d.className = 'burst';
    d.style.left = (r.left + r.width / 2) + 'px'; d.style.top = (r.top + r.height / 2) + 'px';
    d.style.background = cols[i % cols.length];
    var a = Math.random() * Math.PI * 2, dist = 40 + Math.random() * 70;
    d.style.setProperty('--dx', Math.cos(a) * dist + 'px'); d.style.setProperty('--dy', Math.sin(a) * dist + 'px');
    document.body.appendChild(d); setTimeout(function(n) { n.remove(); }.bind(null, d), 1200);
  }
}
function updateStartProgress(justChecked) {
  var all = document.querySelectorAll('[data-checklist="start"] .step-check'); if (!all.length) return;
  var done = Array.prototype.filter.call(all, function(c) { return c.checked; }).length, pct = Math.round(done / all.length * 100);
  var fill = document.getElementById('st-fill'), msg = document.getElementById('st-msg');
  if (fill) fill.style.width = pct + '%';
  var lines = ['Every step counts. Check them off as you go.', 'You started. That is the hardest part.', 'Look at you go. One step at a time.', 'Halfway there. Be proud of yourself.', 'So close. You are doing something brave.', 'Every step done. You have built a real support plan. We are cheering for you.'];
  var idx = done === 0 ? 0 : done === all.length ? 5 : pct < 34 ? 1 : pct < 50 ? 2 : pct < 80 ? 3 : 4;
  if (msg) msg.textContent = done + ' of ' + all.length + ' done. ' + lines[idx];
  if (justChecked) sparkle(justChecked);
}
document.addEventListener('DOMContentLoaded', function() { updateStartProgress(null); });


// ── SIGNUP ──────────────────────────────────────────────────────────────
// When the HDVA Google Form is ready, paste its formResponse URL and entry ids here.
var SIGNUP_FORM = { action: 'https://docs.google.com/forms/d/e/1FAIpQLSfrrEFMLRzmkG24WrmbF-JP8gKzVMGPfkfa-tTHXJhb-4WnGA/formResponse', name: 'entry.1607518175', email: 'entry.2076917942', zip: 'entry.350670003', role: 'entry.507299802', interests: 'entry.1884292957' };
var HDVA_EMAIL = 'huntingtonsdiseaseva@gmail.com';
function submitSignup(e) {
  e.preventDefault();
  var g = function(id) { return (document.getElementById(id).value || '').trim(); };
  var d = { name: g('su-name'), email: g('su-email'), zip: g('su-zip'), role: g('su-role'),
    interests: Array.prototype.map.call(document.querySelectorAll('#su-form .su-checks input:checked'), function(c) { return c.value; }).join(', ') };
  var msg = document.getElementById('su-msg');
  if (SIGNUP_FORM.action) {
    var fd = new URLSearchParams();
    ['name','email','zip','role'].forEach(function(k) { if (SIGNUP_FORM[k] && d[k]) fd.append(SIGNUP_FORM[k], d[k]); });
    d.interests.split(', ').filter(Boolean).forEach(function(v) { fd.append(SIGNUP_FORM.interests, v); });
    fetch(SIGNUP_FORM.action, { method: 'POST', mode: 'no-cors', body: fd }).then(function() {
      msg.textContent = 'Welcome to the HDVA family, ' + d.name + '! Watch your inbox.';
      sparkle(e.submitter || document.querySelector('#su-form .btn-plum')); document.getElementById('su-form').reset();
    }).catch(function() { msg.textContent = 'Something went wrong. Please email ' + HDVA_EMAIL + '.'; });
    return;
  }
  var body = 'Please add me to the HDVA updates list.\n\nName: ' + d.name + '\nEmail: ' + d.email + '\nZIP: ' + d.zip + '\nI am: ' + d.role + '\nTell me about: ' + d.interests + '\n';
  location.href = 'mailto:' + HDVA_EMAIL + '?subject=' + encodeURIComponent('Sign me up for HDVA updates') + '&body=' + encodeURIComponent(body);
  msg.textContent = 'Your email app should open with your signup ready. Just press send.';
  sparkle(document.querySelector('#su-form .btn-plum'));
}

// ── PICKS THAT HELP ─────────────────────────────────────────────────────
var PK_CATS = [
  ['eat', 'Eating & drinking', '#FDEEE6', '#C2410C'],
  ['safe', 'Safety & falls', '#E6F4F1', '#0F766E'],
  ['move', 'Getting around', '#E8EEF8', '#1D4E89'],
  ['sleep', 'Comfort & sleep', '#F1EAFB', '#5B2D8E'],
  ['mind', 'Communication & memory', '#FEF6DA', '#92400E'],
  ['dress', 'Clothing & dressing', '#FCE7F3', '#9D174D'],
  ['care', 'For caregivers', '#ECFDF3', '#166534'],
  ['joy', 'Joy & fun', '#FFF1D6', '#B45309'],
  ['help', 'Services & support', '#E8EEF8', '#1D4E89']
];
var PK_COLORS = ['#5B2D8E', '#0F766E', '#C2410C', '#1D4E89', '#9D174D', '#B45309'];
function erLS(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
function erNorm(u) { try { var x = new URL(pkSafeUrl(u)); var path = x.pathname.replace(/\/$/, ''); var m = path.match(/\/(dp|gp\/product)\/([A-Z0-9]{10})/i); if (/amazon\./.test(x.host) && m) return 'amazon/' + m[2].toUpperCase(); return x.host.replace(/^www\./, '') + path; } catch (e) { return String(u || ''); } }
var PK_KEY = 'hdva_picks_v1';
var pkMine = null, pkFilter = '';
function pkCat(k) { for (var i = 0; i < PK_CATS.length; i++) if (PK_CATS[i][0] === k) return PK_CATS[i]; return PK_CATS[PK_CATS.length - 1]; }
function pkSafeUrl(u) { u = String(u || '').trim(); if (!u) return ''; if (!/^https?:\/\//i.test(u)) u = 'https://' + u; try { var x = new URL(u); return (x.protocol === 'https:' || x.protocol === 'http:') ? x.href : ''; } catch (e) { return ''; } }
function pkHost(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
function pkLoad() {
  if (pkMine) return pkMine;
  try { pkMine = JSON.parse(localStorage.getItem(PK_KEY) || 'null'); } catch (e) { pkMine = null; }
  if (!pkMine || !pkMine.p || !Array.isArray(pkMine.i)) pkMine = { p: { n: '', r: 'Living with HD', a: '', c: PK_COLORS[0] }, i: [] };
  return pkMine;
}
function pkStore() { try { localStorage.setItem(PK_KEY, JSON.stringify(pkMine)); } catch (e) {} try { plCloudQueue(); } catch (e) {} }
function pkEncode(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function pkDecode(str) {
  try {
    var b = String(str).replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '=';
    var o = JSON.parse(decodeURIComponent(escape(atob(b))));
    if (!o || !o.p || !Array.isArray(o.i)) return null;
    o.p = { n: String(o.p.n || '').slice(0, 40), r: String(o.p.r || '').slice(0, 40), a: String(o.p.a || '').slice(0, 240), c: /^#[0-9a-f]{6}$/i.test(o.p.c) ? o.p.c : PK_COLORS[0], ph: pkPhotoOk(o.p.ph) };
    o.i = o.i.slice(0, 60).map(function(x) { return { n: String(x.n || '').slice(0, 80), u: pkSafeUrl(x.u), k: String(x.k || 'joy'), w: String(x.w || '').slice(0, 240) }; }).filter(function(x) { return x.n; });
    return o;
  } catch (e) { return null; }
}
function pkProfileHtml(p) {
  var ini = (p.n || '?').trim().charAt(0).toUpperCase() || '?';
  var ph = pkPhotoOk(p.ph);
  return '<div class="pk-profile"><div class="pk-ava" style="--ava:' + escHtml(p.c) + '">' + (ph ? '<img src="' + escHtml(ph) + '" alt="" loading="lazy">' : escHtml(ini)) + '</div><div><b>' + escHtml(p.n || 'Your name') + (p.n ? '’s picks' : '') + '</b><small>' + escHtml(p.r) + '</small>' + (p.a ? '<p>' + escHtml(p.a) + '</p>' : '') + '</div></div>';
}
function pkItemsHtml(items, editable, filter, erin) {
  var list = items.map(function(x, idx) { return { x: x, idx: idx }; }).filter(function(o) { return !filter || o.x.k === filter; });
  if (!list.length) return '';
  return '<div class="pk-grid">' + list.map(function(o) {
    var x = o.x, c = pkCat(x.k), host = x.u ? pkHost(x.u) : '';
    var img = x.img ? String(x.img) : '', logo = /^i:/.test(img); img = img.replace(/^i:/, '');
    return '<div class="pk-item' + (x.pending ? ' pending' : '') + '">' +
      (img && /^https:\/\//.test(img) ? '<div class="pk-pic' + (logo ? ' logo' : '') + '" style="background-image:url(&quot;' + escHtml(img) + '&quot;)"></div>' : '') +
      '<span class="pk-cat" style="--cbg:' + c[2] + ';--cfg:' + c[3] + '">' + escHtml(c[1]) + '</span>' +
      (editable ? '<button class="rm" type="button" aria-label="Remove ' + escHtml(x.n) + '" onclick="' + 'pkRemove' + '(' + o.idx + ')">&times;</button>' : '') +
      (x.pending ? '<span class="pend">Saving. Live for everyone in a few minutes</span>' : '') +
      '<b>' + escHtml(x.n) + '</b>' + (x.w ? '<p class="why' + (erin ? ' erin' : '') + '">' + escHtml(x.w) + '</p>' : '') +
      '<div class="pk-meta"><span>' + escHtml(host) + '</span>' + (x.u ? '<a class="go" href="' + escHtml(x.u) + '" target="_blank" rel="noopener nofollow">View</a>' : '') + '</div></div>';
  }).join('') + '</div>';
}
function pkChipsHtml(items, target) {
  var used = {}; items.forEach(function(x) { used[x.k] = 1; });
  var cats = PK_CATS.filter(function(c) { return used[c[0]]; });
  if (cats.length < 2) return '';
  return '<div class="pk-chips" role="group" aria-label="Filter by category"><button type="button" class="' + (pkFilter ? '' : 'on') + '" onclick="pkSetFilter(\'\')">All</button>' +
    cats.map(function(c) { return '<button type="button" class="' + (pkFilter === c[0] ? 'on' : '') + '" onclick="pkSetFilter(\'' + c[0] + '\')">' + escHtml(c[1]) + '</button>'; }).join('') + '</div>';
}
function pkSetFilter(k) { pkFilter = k; renderPicks(); }
function renderPicks() {
  // shared list from a link
  var sh = document.getElementById('pk-shared');
  var q = new URLSearchParams(location.search).get('list');
  var shared = q ? pkDecode(q) : null;
  if (shared) {
    sh.hidden = false;
    sh.innerHTML = '<div class="pk-shared-banner"><span>Someone shared their picks with you</span><button class="btn-line" type="button" onclick="pkCopyShared()">Save a copy as my list</button></div>' +
      pkProfileHtml(shared.p) + (shared.i.length ? pkItemsHtml(shared.i, false, '') : '<div class="pk-empty">This list is empty.</div>');
    window._pkShared = shared;
  } else { sh.hidden = true; sh.innerHTML = ''; }
  // builder
  var m = pkLoad();
  var sel = document.getElementById('pk-i-cat');
  if (!sel.options.length) sel.innerHTML = PK_CATS.map(function(c) { return '<option value="' + c[0] + '">' + escHtml(c[1]) + '</option>'; }).join('');
  var nm = document.getElementById('pk-name'); if (document.activeElement !== nm) nm.value = m.p.n;
  document.getElementById('pk-role').value = m.p.r;
  var ab = document.getElementById('pk-about'); if (document.activeElement !== ab) ab.value = m.p.a;
  document.getElementById('pk-swatches').innerHTML = PK_COLORS.map(function(c) { return '<button type="button" aria-label="Color" class="' + (m.p.c === c ? 'on' : '') + '" style="background:' + c + '" onclick="pkSetColor(\'' + c + '\')"></button>'; }).join('');
  document.getElementById('pk-my-list').innerHTML = pkProfileHtml(m.p) + (m.i.length ? pkItemsHtml(m.i, true, '')
    : '<div class="pk-empty"><b>Your list is empty</b>Add the first thing that has made a day easier. Small things count.</div>');
}
function pkSaveProfile() {
  var m = pkLoad();
  m.p.n = document.getElementById('pk-name').value.slice(0, 40);
  m.p.r = document.getElementById('pk-role').value;
  m.p.a = document.getElementById('pk-about').value.slice(0, 240);
  pkStore(); document.getElementById('pk-my-list').firstElementChild.outerHTML = pkProfileHtml(m.p);
}
function pkPhotoOk(u) { u = String(u || ''); return /^https:\/\/res\.cloudinary\.com\/dmt9o7o91\/image\/upload\/[\w\/.,:-]+$/.test(u) ? u : ''; }
function pkPhotoSet(u) { var m = pkLoad(); m.p.ph = pkPhotoOk(u); pkStore(); renderPicks(); var rm = document.getElementById('pk-photo-rm'); if (rm) rm.hidden = !m.p.ph; }
function cldUpload(file, tag) {
  var fd = new FormData(); fd.append('file', file); fd.append('upload_preset', CLOUDINARY_PRESET); fd.append('tags', tag);
  return fetch('https://api.cloudinary.com/v1_1/' + CLOUDINARY_CLOUD + '/image/upload', { method: 'POST', body: fd }).then(function(r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
}
function pkPhotoUrl(src) {
  var msg = document.getElementById('pk-photo-msg'); msg.textContent = 'Adding your photo...';
  return cldUpload(src, 'hdva_picks_profile').then(function(j) {
    pkPhotoSet('https://res.cloudinary.com/' + CLOUDINARY_CLOUD + '/image/upload/w_200,h_200,c_fill,g_face,q_auto,f_auto/' + j.public_id);
    msg.textContent = 'Photo added. You can change it any time.';
  }).catch(function() { msg.textContent = 'That photo did not upload. Please try another.'; });
}
function pkPhotoFile(inp) { var f = inp.files && inp.files[0]; if (!f) return; shrinkPhoto(f).then(pkPhotoUrl); inp.value = ''; }
// Facebook photo: turns on when FB_APP_ID is set (a Meta developer app for hdvaguide.org).
// Meta app "HDVA Guide" (ID 1163770406464857). Set FB_LIVE = true once the app is published (needs Meta business verification).
var FB_LIVE = false, FB_APP_ID = FB_LIVE ? '1163770406464857' : '';
function fbFace(url) {
  facesQueue = [url];
  var c = document.getElementById('faces-preview-container');
  if (c) c.innerHTML = '<img src="' + escHtml(url) + '" alt="Your Facebook photo" style="width:80px;height:80px;object-fit:cover;border-radius:8px;border:2px solid #c4b5fd">';
  document.getElementById('faces-form').style.display = 'block';
}
function fbReady() {
  if (window.FB) return Promise.resolve(window.FB);
  return new Promise(function(res, rej) {
    window.fbAsyncInit = function() { FB.init({ appId: FB_APP_ID, version: 'v19.0', xfbml: false, cookie: false }); res(FB); };
    var s = document.createElement('script'); s.src = 'https://connect.facebook.net/en_US/sdk.js'; s.async = true; s.onerror = rej; document.head.appendChild(s);
  });
}
function fbPhoto(then) {
  if (!FB_APP_ID) return;
  fbReady().then(function(FB) {
    FB.login(function(r) {
      if (!r || !r.authResponse) return;
      FB.api('/me/picture', { type: 'large', width: 400, height: 400, redirect: false }, function(p) { if (p && p.data && p.data.url) then(p.data.url); FB.logout && FB.logout(); });
    }, { scope: 'public_profile' });
  }).catch(function() {});
}
if (FB_APP_ID) document.querySelectorAll('.fb-btn').forEach(function(b) { b.hidden = false; });
try { if (pkLoad().p.ph) document.getElementById('pk-photo-rm').hidden = false; } catch (e) {}
function pkSetColor(c) { pkLoad().p.c = c; pkStore(); renderPicks(); }
function pkAddItem() {
  var n = document.getElementById('pk-i-name'), u = document.getElementById('pk-i-url'), w = document.getElementById('pk-i-why'), k = document.getElementById('pk-i-cat');
  var msg = document.getElementById('pk-share-msg');
  if (!n.value.trim()) { n.focus(); msg.textContent = 'Give it a name first.'; return; }
  var url = u.value.trim() ? pkSafeUrl(u.value) : '';
  if (u.value.trim() && !url) { u.focus(); msg.textContent = 'That link does not look right. It should start with https://'; return; }
  var m = pkLoad(); m.i.push({ n: n.value.trim().slice(0, 80), u: url, k: k.value, w: w.value.trim().slice(0, 240) }); pkStore();
  n.value = ''; u.value = ''; w.value = '';
  renderPicks(); msg.textContent = 'Added! ' + m.i.length + (m.i.length === 1 ? ' pick' : ' picks') + ' on your list.';
  var items = document.querySelectorAll('#pk-my-list .pk-item'); if (items.length) sparkle(items[items.length - 1]);
}
function pkRemove(i) { var m = pkLoad(); m.i.splice(i, 1); pkStore(); renderPicks(); }
function pkLink(o) { return location.origin + location.pathname + '?list=' + pkEncode(o) + '#picks'; }
function pkCopyLink() {
  var m = pkLoad(), msg = document.getElementById('pk-share-msg');
  if (!m.i.length) { msg.textContent = 'Add at least one pick first.'; return; }
  var link = pkLink(m);
  var ok = function() { msg.textContent = 'Link copied! Anyone with it can see your list.'; sparkle(document.querySelector('.pk-actions .btn-plum')); };
  if (navigator.clipboard) navigator.clipboard.writeText(link).then(ok, function() { prompt('Copy this link:', link); });
  else prompt('Copy this link:', link);
}
function pkSendHDVA() {
  var m = pkLoad(), msg = document.getElementById('pk-share-msg');
  if (!m.i.length) { msg.textContent = 'Add at least one pick first.'; return; }
  var body = 'Please feature my list on hdvaguide.org.\n\nName: ' + m.p.n + '\nI am: ' + m.p.r + '\n\nMy list: ' + pkLink(m) + '\n';
  location.href = 'mailto:' + HDVA_EMAIL + '?subject=' + encodeURIComponent('Picks that help: ' + (m.p.n || 'my list')) + '&body=' + encodeURIComponent(body);
  msg.textContent = 'Your email app should open with the list ready. Just press send.';
}
function pkCopyShared() { if (!window._pkShared) return; pkMine = JSON.parse(JSON.stringify(window._pkShared)); pkStore(); renderPicks(); pkJump(null, 'pk-make'); document.getElementById('pk-share-msg').textContent = 'Saved as your list. Make it your own.'; }
function pkPrint() { pkJump(null, 'pk-make'); window.print(); }
function pkJump(e, id) { if (e) e.preventDefault(); var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
document.addEventListener('DOMContentLoaded', function() {
  if (new URLSearchParams(location.search).get('list') && !location.hash) { try { switchTabByHash('#picks'); } catch (e) {} }
});


// ── WRITE YOUR LAWMAKERS ─────────────────────────────────────────────────
// Virginia General Assembly members by district (from Open States, December 2026).
var VA_LEG = {"upper":{"10":[{"n":"Luther Cifers","p":"R","e":"senatorcifers@senate.virginia.gov","ph":"804-698-7510"}],"4":[{"n":"David Suetterlein","p":"R","e":"senatorsuetterlein@senate.virginia.gov","ph":"804-698-7504"}],"25":[{"n":"Richard Stuart","p":"R","e":"senatorstuart@senate.virginia.gov","ph":"804-698-7525"}],"5":[{"n":"Travis Hackworth","p":"R","e":"senatorhackworth@senate.virginia.gov","ph":"804-698-7505"}],"29":[{"n":"Jeremy McPike","p":"D","e":"senatormcpike@senate.virginia.gov","ph":"804-698-7529"}],"23":[{"n":"Mamie Locke","p":"D","e":"senatorlocke@senate.virginia.gov","ph":"804-698-7523"}],"15":[{"n":"Mike Jones","p":"D","e":"senatorjones@senate.virginia.gov","ph":"804-698-7515"}],"26":[{"n":"Ryan McDougle","p":"R","e":"senatormcdougle@senate.virginia.gov","ph":"804-698-7526"}],"12":[{"n":"Glen Sturtevant","p":"R","e":"senatorsturtevant@senate.virginia.gov","ph":"804-698-7512"}],"17":[{"n":"Emily Jordan","p":"R","e":"senatorjordan@senate.virginia.gov","ph":"804-698-7517"}],"33":[{"n":"Jennifer Carroll Foy","p":"D","e":"senatorcarrollfoy@senate.virginia.gov","ph":"804-698-7533"}],"36":[{"n":"Stella Pekarsky","p":"D","e":"senatorpekarsky@senate.virginia.gov","ph":"804-698-7536"}],"11":[{"n":"Creigh Deeds","p":"D","e":"senatordeeds@senate.virginia.gov","ph":"804-698-7511"}],"18":[{"n":"Louise Lucas","p":"D","e":"senatorlucas@senate.virginia.gov","ph":"804-698-7518"}],"16":[{"n":"Schuyler VanValkenburg","p":"D","e":"senatorvanvalkenburg@senate.virginia.gov","ph":"804-223-0669"}],"37":[{"n":"Saddam Salim","p":"D","e":"senatorsalim@senate.virginia.gov","ph":"804-698-7537"}],"39":[{"n":"Elizabeth Bennett-Parker","p":"D","e":"senatorbennett-parker@senate.virginia.gov","ph":"804-698-7539"}],"30":[{"n":"Danica Roem","p":"D","e":"senatorroem@senate.virginia.gov","ph":"804-698-7530"}],"21":[{"n":"Angelia Graves","p":"D","e":"senatorwilliamsgraves@senate.virginia.gov","ph":"804-698-7521"}],"31":[{"n":"Russet Perry","p":"D","e":"senatorperry@senate.virginia.gov","ph":"804-698-7531"}],"32":[{"n":"Kannan Srinivasan","p":"D","e":"senatorsrinivasan@senate.virginia.gov","ph":"804-698-7532"}],"28":[{"n":"Bryce Reeves","p":"R","e":"senatorreeves@senate.virginia.gov","ph":"804-698-7528"}],"38":[{"n":"Jennifer Boysko","p":"D","e":"senatorboysko@senate.virginia.gov","ph":"804-698-7538"}],"2":[{"n":"Mark Obenshain","p":"R","e":"senatorobenshain@senate.virginia.gov","ph":"804-698-7502"}],"6":[{"n":"Todd Pillion","p":"R","e":"senatorpillion@senate.virginia.gov","ph":"804-698-7506"}],"3":[{"n":"Chris Head","p":"R","e":"senatorhead@senate.virginia.gov","ph":"804-698-7503"}],"7":[{"n":"Bill Stanley","p":"R","e":"senatorstanley@senate.virginia.gov","ph":"804-698-7507"}],"13":[{"n":"Lashrecse Aird","p":"D","e":"senatoraird@senate.virginia.gov","ph":"804-698-7513"}],"40":[{"n":"Barbara Favola","p":"D","e":"senatorfavola@senate.virginia.gov","ph":"804-698-7540"}],"35":[{"n":"Dave Marsden","p":"D","e":"senatormarsden@senate.virginia.gov","ph":"804-698-7535"}],"27":[{"n":"Tara Durant","p":"R","e":"senatordurant@senate.virginia.gov","ph":"804-698-7527"}],"1":[{"n":"Timmy French","p":"R","e":"senatorfrench@senate.virginia.gov","ph":"804-698-7501"}],"19":[{"n":"Christie Craig","p":"R","e":"senatorcraig@senate.virginia.gov","ph":"804-698-7519"}],"34":[{"n":"Scott Surovell","p":"D","e":"senatorsurovell@senate.virginia.gov","ph":"804-698-7534"}],"9":[{"n":"Tammy Mulchi","p":"R","e":"senatormulchi@senate.virginia.gov","ph":"804-698-7509"}],"20":[{"n":"Bill DeSteph","p":"R","e":"senatordesteph@senate.virginia.gov","ph":"804-698-7520"}],"8":[{"n":"Mark Peake","p":"R","e":"senatorpeake@senate.virginia.gov","ph":"804-698-7508"}],"14":[{"n":"Lamont Bagby","p":"D","e":"lbagby@senate.virginia.gov","ph":"804-698-7514"}],"22":[{"n":"Aaron Rouse","p":"D","e":"district07@senate.virginia.gov","ph":"804-698-7522"}],"24":[{"n":"Danny Diggs","p":"R","e":"senatordiggs@senate.virginia.gov","ph":"804-698-7524"}]},"lower":{"20":[{"n":"Sonia V\u00e1squez Luna","p":"D","e":"delsvasquezluna@house.virginia.gov","ph":"804-698-1020"}],"43":[{"n":"Will Morefield","p":"R","e":"deljmorefield@house.virginia.gov","ph":"804-698-1043"}],"22":[{"n":"Liz Guzm\u00e1n","p":"D","e":"deleguzman@house.virginia.gov","ph":"804-698-1022"}],"50":[{"n":"Tommy Wright","p":"R","e":"deltwright@house.virginia.gov","ph":"804-698-1050"}],"83":[{"n":"Otto Wachsmann","p":"R","e":"delowachsmann@house.virginia.gov","ph":"804-698-1083"}],"14":[{"n":"Vivian Watts","p":"D","e":"delvwatts@house.virginia.gov","ph":"804-698-1014"}],"49":[{"n":"Madison Whittle","p":"R","e":"delmwhittle@house.virginia.gov","ph":"804-698-1049"}],"27":[{"n":"Atoosa Reaser","p":"D","e":"delareaser@house.virginia.gov","ph":"804-698-1027"}],"2":[{"n":"Adele McClure","p":"D","e":"delamcclure@house.virginia.gov","ph":"804-698-1002"}],"82":[{"n":"Kim Adams","p":"D","e":"delkpopeadams@house.virginia.gov","ph":"804-698-1082"}],"45":[{"n":"Terry Kilgore","p":"R","e":"deltkilgore@house.virginia.gov","ph":"804-698-1045"}],"86":[{"n":"Virgil Thornton","p":"D","e":"delvthornton@house.virginia.gov","ph":"804-698-1086"}],"17":[{"n":"Garrett McGuire","p":"D","e":"delgmcguire@house.virginia.gov","ph":"804-698-1017"}],"6":[{"n":"Rip Sullivan","p":"D","e":"delrsullivan@house.virginia.gov","ph":"804-698-1006"}],"52":[{"n":"Wendell Walker","p":"R","e":"delwwalker@house.virginia.gov","ph":"804-698-1052"}],"88":[{"n":"Don Scott","p":"D","e":"deldscott@house.virginia.gov","ph":"804-698-1088"}],"30":[{"n":"John McAuliff","p":"D","e":"deljmcauliff@house.virginia.gov","ph":"804-698-1030"}],"60":[{"n":"Scott Wyatt","p":"R","e":"delswyatt@house.virginia.gov","ph":"804-698-1060"}],"62":[{"n":"Karen Hamilton","p":"R","e":"delkhamilton@house.virginia.gov","ph":"804-698-1062"}],"54":[{"n":"Katrina Callsen","p":"D","e":"delkcallsen@house.virginia.gov","ph":"804-698-1054"}],"35":[{"n":"Chris Runion","p":"R","e":"delcrunion@house.virginia.gov","ph":"804-698-1035"}],"92":[{"n":"Bonita Anthony","p":"D","e":"delbanthony@house.virginia.gov","ph":"804-698-1092"}],"38":[{"n":"Sam Rasoul","p":"D","e":"delsrasoul@house.virginia.gov","ph":"804-698-1038"}],"73":[{"n":"Leslie Mehta","p":"D","e":"dellmehta@house.virginia.gov","ph":"804-698-1073"}],"94":[{"n":"Phil Hernandez","p":"D","e":"delphernandez@house.virginia.gov","ph":"804-698-1094"}],"23":[{"n":"Margaret Franklin","p":"D","e":"delmfranklin@house.virginia.gov","ph":"804-698-1023"}],"87":[{"n":"Jeion Ward","p":"D","e":"deljward@house.virginia.gov","ph":"804-698-1087"}],"46":[{"n":"Mitchell Cornett","p":"R","e":"delmcornett@house.virginia.gov","ph":"804-698-1046"}],"72":[{"n":"Lee Ware","p":"R","e":"dellware@house.virginia.gov","ph":"804-698-1072"}],"76":[{"n":"Debra Gardner","p":"D","e":"deldgardner@house.virginia.gov","ph":"804-698-1076"}],"24":[{"n":"Luke Torian","p":"D","e":"delltorian@house.virginia.gov","ph":"804-698-1024"}],"42":[{"n":"Jason Ballard","p":"R","e":"deljballard@house.virginia.gov","ph":"804-698-1042"}],"95":[{"n":"Alex Askew","p":"D","e":"delaaskew@house.virginia.gov","ph":"804-698-1095"}],"68":[{"n":"Keith Hodges","p":"R","e":"delkhodges@house.virginia.gov","ph":"804-698-1068"}],"89":[{"n":"Kacey Carnegie","p":"D","e":"delkcarnegie@house.virginia.gov","ph":"804-698-1089"}],"80":[{"n":"Destiny LeVere Bolling","p":"D","e":"deldleverebolling@house.virginia.gov","ph":"804-698-1080"}],"29":[{"n":"Marty Martinez","p":"D","e":"delmmartinez@house.virginia.gov","ph":"804-698-1029"}],"84":[{"n":"Nadarius Clark","p":"D","e":"delnclark@house.virginia.gov","ph":"804-698-1084"}],"47":[{"n":"Wren Williams","p":"R","e":"delwwilliams@house.virginia.gov","ph":"804-698-1047"}],"67":[{"n":"Hillary Pugh Kent","p":"R","e":"delhkent@house.virginia.gov","ph":"804-698-1067"}],"3":[{"n":"Alfonso Lopez","p":"D","e":"delalopez@house.virginia.gov","ph":"804-698-1003"}],"5":[{"n":"Kirk McPike","p":"D","e":"delkmcpike@house.virginia.gov","ph":"804-698-1005"}],"51":[{"n":"Eric Zehr","p":"R","e":"delezehr@house.virginia.gov","ph":"804-698-1051"}],"28":[{"n":"David Reid","p":"D","e":"deldreid@house.virginia.gov","ph":"804-698-1028"}],"85":[{"n":"Cia Price","p":"D","e":"delmprice@house.virginia.gov","ph":"804-698-1085"}],"55":[{"n":"Amy Laufer","p":"D","e":"delalaufer@house.virginia.gov","ph":"804-698-1055"}],"31":[{"n":"Delores Oates","p":"R","e":"deldoates@house.virginia.gov","ph":"804-698-1031"}],"34":[{"n":"Tony Wilt","p":"R","e":"deltwilt@house.virginia.gov","ph":"804-698-1034"}],"96":[{"n":"Kelly Fowler","p":"D","e":"delkconvirs-fowler@house.virginia.gov","ph":"804-698-1096"}],"33":[{"n":"Justin Pence","p":"R","e":"deljpence@house.virginia.gov","ph":"804-698-1033"}],"1":[{"n":"Patrick Hope","p":"D","e":"delphope@house.virginia.gov","ph":"804-698-1001"}],"12":[{"n":"Holly Seibold","p":"D","e":"delhseibold@house.virginia.gov","ph":"804-698-1012"}],"91":[{"n":"Cliff Hayes","p":"D","e":"delchayes@house.virginia.gov","ph":"804-698-1091"}],"15":[{"n":"Laura Jane Cohen","p":"D","e":"delljcohen@house.virginia.gov","ph":"804-698-1015"}],"90":[{"n":"Jay Leftwich","p":"R","e":"deljleftwich@house.virginia.gov","ph":"804-698-1090"}],"53":[{"n":"Tim Griffin","p":"R","e":"deltgriffin@house.virginia.gov","ph":"804-698-1053"}],"25":[{"n":"Briana Sewell","p":"D","e":"delbsewell@house.virginia.gov","ph":"804-698-1025"}],"78":[{"n":"Betsy Carr","p":"D","e":"delbcarr@house.virginia.gov","ph":"804-698-1078"}],"8":[{"n":"Irene Shin","p":"D","e":"delishin@house.virginia.gov","ph":"804-698-1008"}],"81":[{"n":"Delores McQuinn","p":"D","e":"deldmcquinn@house.virginia.gov","ph":"804-698-1081"}],"13":[{"n":"Marcus Simon","p":"D","e":"delmsimon@house.virginia.gov","ph":"804-698-1013"}],"97":[{"n":"Michael Feggans","p":"D","e":"delmfeggans@house.virginia.gov","ph":"804-698-1097"}],"19":[{"n":"J.R. Henson","p":"D","e":"delrhenson@house.virginia.gov","ph":"804-698-1019"}],"93":[{"n":"Jackie Glass","p":"D","e":"deljglass@house.virginia.gov","ph":"804-698-1093"}],"58":[{"n":"Rod Willett","p":"D","e":"delrwillett@house.virginia.gov","ph":"804-698-1058"}],"56":[{"n":"Tom Garrett","p":"R","e":"deltgarrett@house.virginia.gov","ph":"804-698-1056"}],"63":[{"n":"Phil Scott","p":"R","e":"delpscott@house.virginia.gov","ph":"804-698-1063"}],"61":[{"n":"Mike Webert","p":"R","e":"delmwebert@house.virginia.gov","ph":"804-698-1061"}],"98":[{"n":"Andrew Rice","p":"R","e":"delarice@house.virginia.gov","ph":"804-698-1098"}],"70":[{"n":"Shelly Simonds","p":"D","e":"delssimonds@house.virginia.gov","ph":"804-698-1070"}],"26":[{"n":"J.J. Singh","p":"D","e":"deljsingh@house.virginia.gov","ph":"804-698-1026"}],"66":[{"n":"Nicole Cole","p":"D","e":"delncole@house.virginia.gov","ph":"804-698-1066"}],"18":[{"n":"Kathy Tran","p":"D","e":"delktran@house.virginia.gov","ph":"804-698-1018"}],"79":[{"n":"Rae Cousins","p":"D","e":"delrcousins@house.virginia.gov","ph":"804-698-1079"}],"9":[{"n":"Karrie Delaney","p":"D","e":"delkdelaney@house.virginia.gov","ph":"804-698-1009"}],"21":[{"n":"Josh Thomas","p":"D","e":"deljthomas@house.virginia.gov","ph":"804-698-1021"}],"7":[{"n":"Karen Keys-Gamarra","p":"D","e":"delkkeys-gamarra@house.virginia.gov","ph":"804-698-1007"}],"64":[{"n":"Stacey Carroll","p":"D","e":"delscarroll@house.virginia.gov","ph":"804-698-1064"}],"4":[{"n":"Charniele Herring","p":"D","e":"delcherring@house.virginia.gov","ph":"804-698-1004"}],"59":[{"n":"Buddy Fowler","p":"R","e":"delbfowler@house.virginia.gov","ph":"804-698-1059"}],"39":[{"n":"Will Davis","p":"R","e":"delwdavis@house.virginia.gov","ph":"804-698-1039"}],"48":[{"n":"Eric Phillips","p":"R","e":"delephillips@house.virginia.gov","ph":"804-698-1048"}],"11":[{"n":"Gretchen Bulova","p":"D","e":"delgbulova@house.virginia.gov","ph":"804-698-1011"}],"69":[{"n":"Mark Downey","p":"D","e":"delmdowney@house.virginia.gov","ph":"804-698-1069"}],"75":[{"n":"Lindsey Dougherty","p":"D","e":"delldougherty@house.virginia.gov","ph":"804-698-1075"}],"71":[{"n":"Jessica Anderson","p":"D","e":"deljanderson@house.virginia.gov","ph":"804-698-1071"}],"74":[{"n":"Mike Cherry","p":"R","e":"delmcherry@house.virginia.gov","ph":"804-698-1074"}],"44":[{"n":"Israel O'Quinn","p":"R","e":"delioquinn@house.virginia.gov","ph":"804-698-1044"}],"57":[{"n":"May Nivar","p":"D","e":"delmnivar@house.virginia.gov","ph":"804-698-1057"}],"16":[{"n":"Paul Krizek","p":"D","e":"delpkrizek@house.virginia.gov","ph":"804-698-1016"}],"65":[{"n":"Josh Cole","p":"D","e":"deljcole@house.virginia.gov","ph":"804-698-1065"}],"10":[{"n":"Dan Helmer","p":"D","e":"deldhelmer@house.virginia.gov","ph":"804-698-1010"}],"36":[{"n":"Ellen McLaughlin","p":"R","e":"delemclaughlin@house.virginia.gov","ph":"804-698-1036"}],"100":[{"n":"Rob Bloxom","p":"R","e":"delrbloxom@house.virginia.gov","ph":"804-698-1000"}],"37":[{"n":"Terry Austin","p":"R","e":"deltaustin@house.virginia.gov","ph":"804-698-1037"}],"77":[{"n":"Charlie Schmidt","p":"D","e":"delcschmidt@house.virginia.gov","ph":"804-698-1077"}],"99":[{"n":"Anne Ferrell Tata","p":"R","e":"delaftata@house.virginia.gov","ph":"804-698-1099"}],"41":[{"n":"Lily Franklin","p":"D","e":"dellfranklin@house.virginia.gov","ph":"804-698-1041"}],"32":[{"n":"Bill Wiley","p":"R","e":"delbwiley@house.virginia.gov","ph":"804-698-1032"}],"40":[{"n":"Joe McNamara","p":"R","e":"deljmcnamara@house.virginia.gov","ph":"804-698-1040"}]}};
var VA_SENATORS = [
  { n: 'Tim Kaine', last: 'Kaine', ph: '(202) 224-4024', form: 'https://www.kaine.senate.gov/contact' },
  { n: 'Mark R. Warner', last: 'Warner', ph: '(202) 224-2023', form: 'https://www.warner.senate.gov/public/index.cfm?p=Contact' }
];
var RT_ISSUES = [
  { id: 'parity', lvl: 'fed', t: 'Pass the HD Parity Act', d: 'End the 29-month wait for Medicare',
    subj: "Please support the Huntington's Disease Parity Act",
    ask: "I am asking you to support and cosponsor the Huntington's Disease Parity Act. When someone with HD is approved for Social Security Disability, they wait five months for their first check and then two more years for Medicare. People with HD lose the ability to work, walk and speak during that wait, often without health coverage. Congress has already waived this wait for people with ALS. HD families deserve the same." },
  { id: 'act', lvl: 'fed', t: 'Expand access to experimental treatments', d: 'Add HD to the ACT for ALS model',
    subj: "Please expand early access to experimental treatments for Huntington's disease",
    ask: "I am asking you to support expanding the ACT for ALS model to other fatal neurodegenerative diseases, including Huntington's disease. That law funds expanded access to promising experimental treatments and the research behind them. For HD families, who have no treatment that slows the disease, early access can mean time that matters." },
  { id: 'research', lvl: 'fed', t: 'Protect HD research funding', d: 'NIH funding and FDA review',
    subj: "Please protect research funding for Huntington's disease",
    ask: "I am asking you to protect funding for the National Institutes of Health and to support a fair, timely FDA review of promising HD treatments. There has never been more happening in HD research, with gene therapies and new medicines in late-stage trials. Steady research funding is what turns that progress into treatment." },
  { id: 'va-care', lvl: 'st', t: 'Help Virginia families get care', d: 'Medicaid waivers, respite and specialty care',
    subj: "Please support Virginia families living with Huntington's disease",
    ask: "I am asking you to support Virginia families living with Huntington's disease by shortening waitlists for home and community-based Medicaid waiver services, funding respite care for family caregivers, and expanding access to HD specialty care in every region of Virginia. Many families drive hours to reach the state's few HD clinics." },
  { id: 'va-day', lvl: 'st', t: 'Recognize HD Awareness Day', d: 'Make May 15 an annual Virginia observance',
    subj: "Please help make Huntington's Disease Awareness Day an annual observance",
    ask: "In 2026, Virginia recognized May 15 as Huntington's Disease Awareness Day for the first time. I am asking you to help make it an annual observance, by resolution or by sponsoring a commending resolution each year, so that HD families across Virginia are seen and so more people learn about this disease." }
];
var rtIssue = 'parity', rtReps = null, rtEdited = false;
function rtVal(id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; }
function rtRenderIssues() {
  var box = document.getElementById('rt-issues'); if (!box) return;
  box.innerHTML = RT_ISSUES.map(function(i) {
    return '<button type="button" role="radio" aria-checked="' + (i.id === rtIssue) + '" class="rt-issue' + (i.id === rtIssue ? ' on' : '') + '" onclick="rtSetIssue(\'' + i.id + '\')"><span class="lvl' + (i.lvl === 'st' ? ' st' : '') + '">' + (i.lvl === 'st' ? 'Virginia' : 'Congress') + '</span><b>' + escHtml(i.t) + '</b><small>' + escHtml(i.d) + '</small></button>';
  }).join('');
}
function rtCur() { for (var i = 0; i < RT_ISSUES.length; i++) if (RT_ISSUES[i].id === rtIssue) return RT_ISSUES[i]; return RT_ISSUES[0]; }
function rtSetIssue(id) { rtIssue = id; rtEdited = false; rtRenderIssues(); rtWrite(); rtRenderPeople(); }
function rtPick(e, id) { if (e) e.preventDefault(); rtSetIssue(id); var el = document.getElementById('write-reps'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
function rtLetter(greeting) {
  var is = rtCur(), name = rtVal('rt-name') || '[Your name]', city = rtVal('rt-city') || '[Your city]', story = rtVal('rt-story');
  var role = document.getElementById('rt-role') ? document.getElementById('rt-role').value : '';
  return (greeting || 'Dear [Lawmaker],') + '\n\n' +
    'My name is ' + name + ', and I am a constituent in ' + city + ', Virginia. I am ' + role + '.\n\n' +
    (story ? story + '\n\n' : '') +
    "Huntington's disease is a fatal, inherited brain disease. Each child of a parent with HD has a 50 percent chance of inheriting it. It slowly takes away movement, thinking and mood, usually in the prime of life, and there is no treatment yet that slows it.\n\n" +
    is.ask + '\n\n' +
    "Thank you for standing with Virginia's HD families. I would welcome a reply letting me know where you stand.\n\n" +
    'Sincerely,\n' + name + '\n' + city + ', Virginia' + (rtVal('rt-zip') ? ' ' + rtVal('rt-zip') : '') + '\n';
}
function rtWrite() { if (rtEdited) return; var t = document.getElementById('rt-letter'); if (t) t.value = rtLetter(rtGreeting(null)); }
function rtGreeting(p) {
  if (!p) { var is = rtCur(); return is.lvl === 'st' ? 'Dear Delegate and Senator,' : 'Dear Senator or Representative,'; }
  return 'Dear ' + p.title + ' ' + p.last + ',';
}
function rtLast(n) { var parts = String(n).replace(/,? (Jr|Sr|II|III|IV)\.?$/, '').trim().split(/\s+/); return parts[parts.length - 1]; }
function rtFind() {
  var street = rtVal('rt-street'), city = rtVal('rt-city'), zip = rtVal('rt-zip'), msg = document.getElementById('rt-find-msg');
  msg.className = 'rt-msg';
  if (!street || !(city || zip)) { msg.className = 'rt-msg err'; msg.textContent = 'Please add your street address and city or ZIP code.'; return; }
  msg.textContent = 'Looking up your districts...';
  var addr = street + ', ' + city + ', VA ' + zip;
  var cb = 'rtGeo' + Date.now(), done = false, sc = document.createElement('script');
  var fail = function(t) { if (done) return; done = true; msg.className = 'rt-msg err'; msg.innerHTML = escHtml(t) + ' You can also look up your legislators at <a href="https://whosmy.virginiageneralassembly.gov" target="_blank" rel="noopener">Who\'s My Legislator</a>.'; cleanup(); };
  var cleanup = function() { try { delete window[cb]; } catch (e) { window[cb] = undefined; } if (sc.parentNode) sc.parentNode.removeChild(sc); };
  window[cb] = function(j) {
    if (done) return; done = true; cleanup();
    var m = j && j.result && j.result.addressMatches && j.result.addressMatches[0];
    if (!m) { done = false; return fail('We could not find that address. Check the spelling and try again.'); }
    var g = m.geographies || {}, pick = function(re) { for (var k in g) if (re.test(k) && g[k] && g[k][0]) return g[k][0]; return null; };
    var st = pick(/^States$/), cd = pick(/Congressional Districts/), up = pick(/Legislative Districts - Upper/), lo = pick(/Legislative Districts - Lower/);
    if (st && st.STUSAB && st.STUSAB !== 'VA') { done = false; return fail('That address is outside Virginia.'); }
    var ud = up ? String(parseInt(up.BASENAME || up.SLDU, 10)) : '', ld = lo ? String(parseInt(lo.BASENAME || lo.SLDL, 10)) : '';
    rtReps = {
      house: cd ? String(parseInt(cd.BASENAME, 10)) : '',
      zip: (m.addressComponents && m.addressComponents.zip) || zip,
      sen: (VA_LEG.upper[ud] || []).map(function(x) { return { n: x.n, e: x.e, ph: x.ph, p: x.p, title: 'Senator', last: rtLast(x.n), who: 'Virginia Senate, District ' + ud }; }),
      del: (VA_LEG.lower[ld] || []).map(function(x) { return { n: x.n, e: x.e, ph: x.ph, p: x.p, title: 'Delegate', last: rtLast(x.n), who: 'Virginia House of Delegates, District ' + ld }; }),
      ud: ud, ld: ld
    };
    msg.textContent = 'Found you: Congressional District ' + (rtReps.house || '?') + ', State Senate District ' + (ud || '?') + ', House District ' + (ld || '?') + '.';
    rtRenderPeople(); sparkle(document.querySelector('#write-reps .btn-plum'));
    var s3 = document.getElementById('rt-step3'); if (s3) s3.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  sc.src = 'https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress?address=' + encodeURIComponent(addr) + '&benchmark=Public_AR_Current&vintage=Current_Current&layers=all&format=jsonp&callback=' + cb;
  sc.onerror = function() { fail('The address lookup is not responding right now.'); };
  setTimeout(function() { fail('The address lookup is taking too long.'); }, 15000);
  document.body.appendChild(sc);
}
function rtRenderPeople() {
  var box = document.getElementById('rt-people'); if (!box || !rtReps) return;
  var is = rtCur(), cards = [];
  if (is.lvl === 'fed') {
    VA_SENATORS.forEach(function(x, i) {
      cards.push('<div class="rt-p"><span class="who">U.S. Senate</span><b>Sen. ' + escHtml(x.n) + '</b><span class="ph">' + escHtml(x.ph) + '</span><div class="acts"><button type="button" onclick="rtFed(' + i + ')">Copy letter and open form</button><a class="ghost" href="tel:' + x.ph.replace(/\D/g, '') + '">Call</a></div></div>');
    });
    var hz = rtReps.zip ? 'https://ziplook.house.gov/htbin/findrep_house?ZIP=' + encodeURIComponent(rtReps.zip) : 'https://www.house.gov/representatives/find-your-representative';
    cards.push('<div class="rt-p"><span class="who">U.S. House, District ' + escHtml(rtReps.house || '?') + '</span><b>Your Representative</b><span class="ph">House switchboard (202) 224-3121</span><div class="acts"><button type="button" onclick="rtHouse(\'' + escHtml(hz) + '\')">Copy letter and find their form</button></div></div>');
  } else {
    rtReps.del.concat(rtReps.sen).forEach(function(x, i) {
      cards.push('<div class="rt-p"><span class="who">' + escHtml(x.who) + '</span><b>' + escHtml(x.title === 'Senator' ? 'Sen. ' : 'Del. ') + escHtml(x.n) + (x.p ? ' (' + escHtml(x.p) + ')' : '') + '</b><span class="ph">' + escHtml(x.ph || '') + '</span><div class="acts">' +
        (x.e ? '<button type="button" onclick="rtEmail(' + i + ')">Send email</button>' : '') + (x.ph ? '<a class="ghost" href="tel:' + x.ph.replace(/\D/g, '') + '">Call</a>' : '') + '</div></div>');
    });
    if (!cards.length) cards.push('<p class="rt-note" style="margin:0">We could not match your state legislators. Find them at <a href="https://whosmy.virginiageneralassembly.gov" target="_blank" rel="noopener">Who\'s My Legislator</a>.</p>');
  }
  box.innerHTML = cards.join('');
}
function rtNeedName() { if (!rtVal('rt-name')) { var m = document.getElementById('rt-send-msg'); m.className = 'rt-msg err'; m.textContent = 'Add your name in step 1 first, so they know you are a real constituent.'; document.getElementById('rt-name').focus(); return true; } return false; }
function rtBody(p) {
  var t = document.getElementById('rt-letter').value;
  return p ? t.replace(/^Dear [^\n]*,/, rtGreeting(p)) : t;
}
function rtCopy(text, then) {
  var ok = function() { then(true); };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, function() { then(false); }); else then(false);
}
function rtFed(i) {
  if (rtNeedName()) return;
  var x = VA_SENATORS[i], p = { title: 'Senator', last: x.last }, m = document.getElementById('rt-send-msg');
  var w = window.open(x.form, '_blank', 'noopener');
  rtCopy(rtBody(p), function(ok) { m.className = 'rt-msg'; m.textContent = ok ? 'Letter copied. Paste it into Senator ' + x.last + "'s form." : 'Select the letter above and copy it, then paste it into the form.'; sparkle(document.getElementById('rt-letter')); });
}
function rtHouse(url) {
  if (rtNeedName()) return;
  var m = document.getElementById('rt-send-msg');
  window.open(url, '_blank', 'noopener');
  rtCopy(rtBody({ title: 'Representative', last: '' }).replace('Dear Representative ,', 'Dear Representative,'), function(ok) { m.className = 'rt-msg'; m.textContent = ok ? "Letter copied. Pick your Representative on the House page, open their contact form, and paste it in." : 'Select the letter above and copy it, then paste it into the form.'; });
}
function rtEmail(i) {
  if (rtNeedName()) return;
  var x = rtReps.del.concat(rtReps.sen)[i], is = rtCur();
  location.href = 'mailto:' + x.e + '?subject=' + encodeURIComponent(is.subj) + '&body=' + encodeURIComponent(rtBody(x));
  var m = document.getElementById('rt-send-msg'); m.className = 'rt-msg'; m.textContent = 'Your email app should open with the letter ready. Read it over and press send.';
  sparkle(document.getElementById('rt-letter'));
}
document.addEventListener('DOMContentLoaded', function() { rtRenderIssues(); rtWrite(); });

// ── INIT ──────────────────────────────────────────────────────────────────
populateFilters();
renderResources();
populateVetFilters();
renderVeterans();
renderTrials();
renderPills();
renderClinicCard();
renderSupportingProviders(activeClinic);
renderNational();

if (window.location.hash && window.location.hash !== '#') {
  switchTabByHash(window.location.hash);
} else if (window.START_TAB && document.getElementById('pane-' + window.START_TAB)) {
  _origSwitchTab(window.START_TAB, null);
} else {
  switchTabByHash('#home');
}
// Home shows trials too, so load them right away.
setTimeout(function() { try { if (!trialsLoaded) { trialsLoaded = true; loadLiveTrials(); } } catch (e) {} }, 400);
// Home shows headlines, so load the news right away.
if (!newsLoaded) { newsLoaded = true; loadNews(); }
// Preload the #FacesofHD mural quietly so it is ready when the tab opens.
setTimeout(function() { try { renderMural(); } catch (e) {} }, 300);
