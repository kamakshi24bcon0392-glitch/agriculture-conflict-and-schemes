export const quickAccessItems = [
  {
    id: 'schemes',
    title: 'Agriculture Schemes',
    description: 'Check latest schemes',
    to: '/schemes',
    cardBg: 'bg-[#EAF6E5] border-[#D8ECCF]',
    iconBg: 'bg-[#D4EBC9] text-[#14532D]',
    arrowBg: 'bg-white/80 text-[#14532D]',
  },
  {
    id: 'conflicts',
    title: 'Agriculture Conflicts',
    description: 'Know about conflicts',
    to: '/conflicts',
    cardBg: 'bg-[#FDF0E1] border-[#F6DFC3]',
    iconBg: 'bg-[#F8DFC1] text-[#B45309]',
    arrowBg: 'bg-white/80 text-[#B45309]',
  },
  {
    id: 'faqs',
    title: 'FAQs',
    description: 'Common questions',
    to: '/ask-ai',
    cardBg: 'bg-[#E7F1FC] border-[#D0E3FA]',
    iconBg: 'bg-[#D3E5FA] text-[#1D4ED8]',
    arrowBg: 'bg-white/80 text-[#1D4ED8]',
  },
  {
    id: 'tips',
    title: 'Farmer Tips',
    description: 'Useful farming tips',
    to: '/sources',
    cardBg: 'bg-[#F1EBFB] border-[#E3D8F7]',
    iconBg: 'bg-[#E4D7F8] text-[#6D28D9]',
    arrowBg: 'bg-white/80 text-[#6D28D9]',
  },
]

export const demoSchemes = [
  {
    id: 'pm-kisan',
    title: 'PM-KISAN Samman Nidhi Yojana',
    category: 'Income Support',
    shortDescription:
      'Demo summary: Income support framework overview for eligible landholding farmer families.',
    eligibility: 'Illustrative eligibility: Small and marginal landholding farming families per local land records.',
    benefitScope: 'Periodic direct benefit transfer (demo preview)',
    status: 'Demo Entry',
  },
  {
    id: 'pmfby',
    title: 'Pradhan Mantri Fasal Bima Yojana',
    category: 'Crop Insurance',
    shortDescription:
      'Demo summary: Crop risk coverage overview for natural calamities, pests, and weather events.',
    eligibility: 'Illustrative eligibility: Loanee and non-loanee farmers cultivating notified crops.',
    benefitScope: 'Seasonal crop insurance support (demo preview)',
    status: 'Demo Entry',
  },
  {
    id: 'soil-health-card',
    title: 'Soil Health Card Initiative',
    category: 'Soil Health',
    shortDescription:
      'Demo summary: Soil nutrient testing and balanced fertilizer guidance for sustainable yield.',
    eligibility: 'Illustrative eligibility: All agricultural landholders through state testing labs.',
    benefitScope: 'Crop-wise nutrient recommendations (demo preview)',
    status: 'Demo Entry',
  },
  {
    id: 'kcc',
    title: 'Kisan Credit Card (KCC)',
    category: 'Farm Credit',
    shortDescription:
      'Demo summary: Short-term working capital credit access for seeds, fertilizers, and allied needs.',
    eligibility: 'Illustrative eligibility: Individual farmers, tenant cultivators, and SHGs.',
    benefitScope: 'Revolving farm credit facility (demo preview)',
    status: 'Demo Entry',
  },
  {
    id: 'pmksy',
    title: 'PM Krishi Sinchai Yojana',
    category: 'Irrigation',
    shortDescription:
      'Demo summary: Micro-irrigation and watershed conservation support for water-use efficiency.',
    eligibility: 'Illustrative eligibility: Farmers adopting drip or sprinkler irrigation systems.',
    benefitScope: 'Water conservation infrastructure (demo preview)',
    status: 'Demo Entry',
  },
]

export const demoConflicts = [
  {
    id: 'water-mp-rj',
    title: 'Water Sharing Dispute (MP vs Rajasthan)',
    region: 'Madhya Pradesh • Rajasthan',
    category: 'Water Allocation',
    severity: 'High',
    status: 'Illustrative • Active Review',
    shortDescription:
      'Illustrative conflict record highlighting inter-state canal release timing and rabi irrigation demand.',
    summary:
      'Sample conflict entry showing potential overlap between upstream reservoir retention and downstream winter sowing schedules. Illustrative only until verified by backend sources.',
  },
  {
    id: 'msp-procurement-overlap',
    title: 'Procurement Window & Storage Overlap',
    region: 'Punjab • Haryana',
    category: 'Market & Procurement',
    severity: 'Moderate',
    status: 'Illustrative • Monitoring',
    shortDescription:
      'Illustrative conflict record examining mandi arrival timelines vs moisture-standard advisories.',
    summary:
      'Sample policy conflict comparing early harvest procurement guidelines against regional moisture threshold circulars. Illustrative only until verified by backend sources.',
  },
  {
    id: 'subsidy-eligibility-conflict',
    title: 'Drip Subsidy vs Power Tariff Rule Gap',
    region: 'Maharashtra • Gujarat',
    category: 'Subsidy Rules',
    severity: 'Low',
    status: 'Illustrative • Clarified',
    shortDescription:
      'Illustrative conflict record comparing micro-irrigation grant rules with state feeder separation norms.',
    summary:
      'Sample advisory illustrating how state energy rules and central micro-irrigation guidelines can require harmonized documentation. Illustrative only until verified by backend sources.',
  },
  {
    id: 'fertilizer-quota-timing',
    title: 'Kharif Input Quota Allocation Conflict',
    region: 'Uttar Pradesh • Bihar',
    category: 'Input Supply',
    severity: 'Moderate',
    status: 'Illustrative • Active Review',
    shortDescription:
      'Illustrative conflict record tracking cooperative dispatch schedules against peak sowing windows.',
    summary:
      'Sample operational conflict record highlighting synchronization gaps between district supply quotas and regional monsoon onset. Illustrative only until verified by backend sources.',
  },
]

export const recentSearches = [
  'PM-KISAN',
  'Crop Insurance',
  'Water Conflict Rajasthan',
  'Soil Health Card',
]

export const dashboardSummaryCards = [
  {
    id: 'total-schemes',
    label: 'Total Schemes (Demo)',
    value: String(demoSchemes.length),
    note: 'Sample scheme records loaded',
    tone: 'primary',
  },
  {
    id: 'verified-sources',
    label: 'Source References (Demo)',
    value: '6',
    note: 'Illustrative policy sources',
    tone: 'success',
  },
  {
    id: 'detected-conflicts',
    label: 'Detected Conflicts (Demo)',
    value: String(demoConflicts.length),
    note: 'Illustrative conflict entries',
    tone: 'warning',
  },
  {
    id: 'active-advisories',
    label: 'Active Advisories (Demo)',
    value: '3',
    note: 'Pending live backend sync',
    tone: 'secondary',
  },
]

export const schemeDistributionData = [
  { category: 'Income Support', count: 1 },
  { category: 'Crop Insurance', count: 1 },
  { category: 'Soil Health', count: 1 },
  { category: 'Farm Credit', count: 1 },
  { category: 'Irrigation', count: 1 },
]

export const conflictSeverityData = [
  { name: 'High', value: 1, color: '#DC2626' },
  { name: 'Moderate', value: 2, color: '#D97706' },
  { name: 'Low', value: 1, color: '#16A34A' },
]

export const recentUpdates = [
  {
    id: 'upd-1',
    title: 'Water Sharing Dispute (MP vs Rajasthan)',
    type: 'Conflict Review',
    severity: 'High',
    date: 'Demo Update',
  },
  {
    id: 'upd-2',
    title: 'PM-KISAN Samman Nidhi Yojana Summary Added',
    type: 'Scheme Catalog',
    severity: 'Low',
    date: 'Demo Update',
  },
  {
    id: 'upd-3',
    title: 'Procurement Window & Storage Overlap Flagged',
    type: 'Conflict Review',
    severity: 'Moderate',
    date: 'Demo Update',
  },
  {
    id: 'upd-4',
    title: 'Soil Health Card Reference Linked',
    type: 'Source Index',
    severity: 'Low',
    date: 'Demo Update',
  },
]

export const demoFaqs = [
  {
    id: 'faq-1',
    question: 'What is Agriculture Policy Intelligence & Conflict Resolver?',
    answer:
      'It is a unified platform designed to help farmers, researchers, and policymakers explore agricultural schemes, review potential policy or resource conflicts, and trace verified source documents.',
  },
  {
    id: 'faq-2',
    question: 'Are the schemes and conflicts currently live from the government backend?',
    answer:
      'Not yet. In the current frontend milestone, all schemes, conflict cards, and dashboard charts use illustrative demo data pending backend API integration.',
  },
  {
    id: 'faq-3',
    question: 'How does the Conflict Detector classify severity?',
    answer:
      'Conflicts are grouped by illustrative severity indicators (High, Moderate, Low) to highlight urgent inter-state, timing, or eligibility overlaps for review.',
  },
  {
    id: 'faq-4',
    question: 'How will Ask AI work once connected to the backend?',
    answer:
      'Once integrated with the FastAPI backend, Ask AI will answer natural-language agriculture policy questions grounded in indexed official circulars and scheme guidelines.',
  },
]

export const demoSources = [
  {
    id: 'src-1',
    title: 'Central Farmer Welfare Guidelines (Demo Reference)',
    category: 'Central Policy',
    format: 'Policy Circular',
    status: 'Sample Source',
    summary:
      'Illustrative reference document outlining direct benefit transfer scheme eligibility structures.',
  },
  {
    id: 'src-2',
    title: 'Crop Insurance Operational Manual (Demo Reference)',
    category: 'Insurance & Risk',
    format: 'Operational Guide',
    status: 'Sample Source',
    summary:
      'Illustrative guidelines covering seasonal crop notification, claim triggers, and risk windows.',
  },
  {
    id: 'src-3',
    title: 'Inter-State River & Canal Advisory (Demo Reference)',
    category: 'Water & Irrigation',
    format: 'Advisory Note',
    status: 'Sample Source',
    summary:
      'Illustrative water release schedule notes used to demonstrate cross-state conflict detection.',
  },
  {
    id: 'src-4',
    title: 'Soil Nutrient Management Handbook (Demo Reference)',
    category: 'Farmer Tips',
    format: 'Field Advisory',
    status: 'Sample Source',
    summary:
      'Practical soil testing intervals and balanced NPK application tips for seasonal crop planning.',
  },
  {
    id: 'src-5',
    title: 'Micro-Irrigation & Feeder Rules Note (Demo Reference)',
    category: 'Subsidy & Energy',
    format: 'State Circular',
    status: 'Sample Source',
    summary:
      'Illustrative state-level implementation guidelines for drip irrigation and agricultural power.',
  },
  {
    id: 'src-6',
    title: 'Kharif Sowing & Input Readiness Checklist (Demo Reference)',
    category: 'Farmer Tips',
    format: 'Seasonal Guide',
    status: 'Sample Source',
    summary:
      'Farmer-friendly checklist covering seed treatment, moisture conservation, and timely credit renewal.',
  },
]
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'View agriculture intelligence',
    to: '/dashboard',
    cardBg: 'bg-[#E8F3EB] border-[#CFE5D4]',
    iconBg: 'bg-[#D1E8D7] text-[#14532D]',
    arrowBg: 'bg-white/80 text-[#14532D]',
  },
    {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'View agriculture intelligence',
    to: '/dashboard',
    cardBg: 'bg-[#E8F3EB] border-[#CFE5D4]',
    iconBg: 'bg-[#D1E8D7] text-[#14532D]',
    arrowBg: 'bg-white/80 text-[#14532D]',
  },