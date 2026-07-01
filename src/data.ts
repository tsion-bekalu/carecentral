import { 
  CoreModule, 
  SpecialtyModule, 
  FeatureItem, 
  IntegrationItem, 
  PricingPlan, 
  TestimonialItem, 
  FaqItem,
  LeadSubmission
} from './types';

export const STATISTICS = [
  { value: "No. 1", label: "Healthcare ERP in Ethiopia", desc: "Tailored for local healthcare requirements" },
  { value: "100%", label: "Modular Architecture", desc: "Enable what you need, expand when you grow" },
  { value: "Multi-Branch", label: "Ready to Scale", desc: "Centralized controls for unlimited branches" },
  { value: "Secure Cloud", label: "SaaS & Hybrid Hosting", desc: "Hosted locally or on premium global clouds" },
  { value: "Odoo Built", label: "Solid Foundation", desc: "Leveraging the world's best business framework" },
  { value: "IoT Ready", label: "Machine Integration", desc: "Direct feeds from laboratory & radiology devices" }
];

export const CORE_MODULES: CoreModule[] = [
  {
    id: "patient-mgmt",
    title: "Patient Management",
    description: "Streamline patient registration, insurance verification, and comprehensive patient history records.",
    features: [
      "Patient Registration & Demographics",
      "Unified Electronic Medical Records (EMR)",
      "Continuous Medical History Tracker",
      "Dynamic Patient Journey Timeline",
      "Secure Digital Document Uploads",
      "Multi-Provider Insurance Verification"
    ],
    details: [
      "Create a single source of truth for every patient with a unique national or internal health ID.",
      "Track patient timelines chronologically across multiple visits, diagnoses, treatments, and prescriptions.",
      "Upload and encrypt consent forms, old physical records, and insurance card scans directly inside patient profiles.",
      "Automate insurance co-pay calculations and eligibility checks with support for leading local and private insurance providers."
    ],
    icon: "UserCheck"
  },
  {
    id: "appointment-scheduling",
    title: "Appointment & Queue",
    description: "Intelligent scheduling, Doctor calendars, and reception queue flow management to reduce patient wait times.",
    features: [
      "Dynamic Doctor Calendar Scheduling",
      "Real-time Patient Queue Management",
      "Walk-in Registration Handling",
      "Automated SMS Appointment Reminders",
      "Interactive Reception & Triage Dashboard",
      "Multi-Department Booking Routing"
    ],
    details: [
      "Give receptionists a centralized overview of all doctor schedules, specialties, and real-time availability.",
      "Manage waiting room crowds with a virtual token system displayed on public TVs, routing patients smoothly from reception to vitals to doctors.",
      "Send automatic SMS alerts in Amharic and English to patients when their appointment is scheduled, updated, or when their turn is near.",
      "Seamlessly blend pre-booked appointments and walk-in patients into a single, optimized queue."
    ],
    icon: "CalendarRange"
  },
  {
    id: "opd-consultations",
    title: "OPD & Consultations",
    description: "Empower doctors with SOAP clinical notes, diagnosis coding, electronic prescriptions, and referrals.",
    features: [
      "Structured SOAP Clinical Notes",
      "Vital Sign Tracking & Trend Charts",
      "ICD-10/ICD-11 Diagnosis Coding",
      "E-Prescribing & Medical Procedures",
      "Follow-up Scheduling & Recalls",
      "Secure Inter-Departmental Referrals"
    ],
    details: [
      "Let doctors capture Subjective, Objective, Assessment, and Plan (SOAP) clinical workflows within 3 clicks.",
      "Track blood pressure, heart rate, temperature, and BMI visually over time to identify patient trends.",
      "Select standardized diagnoses quickly using built-in ICD-10 medical dictionaries with local search adaptations.",
      "Generate e-prescriptions that route instantly to the in-hospital pharmacy, reducing transcription errors and fraud."
    ],
    icon: "Stethoscope"
  },
  {
    id: "laboratory-workflow",
    title: "Laboratory Workflow",
    description: "Manage lab orders, sample tracking, standardized result entries, and direct machine integrations.",
    features: [
      "Digital Laboratory Requests",
      "Standard Test Profile Catalog",
      "Barcoded Sample & Specimen Tracking",
      "Result Management & Verifications",
      "Auto-generated PDF Lab Reports",
      "Machine Integration Ready"
    ],
    details: [
      "Receive lab requests instantly from consulting doctors, eliminating lost paper slips and manual transcription.",
      "Print barcode labels for blood vials and specimens, tracking them throughout processing phases.",
      "Compare results automatically against standard reference ranges, flagging critical panic values for urgent clinical review.",
      "Configure direct serial/TCP integrations with Mindray, Sysmex, and Roche lab analyzers to pull results automatically."
    ],
    icon: "FlaskConical"
  },
  {
    id: "icu-critical-care",
    title: "ICU & Critical Care",
    description: "Specialized inpatient bed tracking, continuous patient monitoring, ventilator settings, and nursing notes.",
    features: [
      "ICU Admission & Triage Scoring",
      "Real-time ICU Bed & Ward Management",
      "Continuous High-Frequency Vitals Logging",
      "Ventilator & Oxygen Therapy Tracking",
      "Hourly Critical Nursing Checklists",
      "Interactive Critical Care Dashboard"
    ],
    details: [
      "Manage critical ICU beds and nurse-to-patient allocation with visual heatmaps of bed occupancies.",
      "Log intensive vital metrics (SPO2, MAP, ICP) at customizable intervals with critical notification alerts.",
      "Document arterial blood gas (ABG) panels, active ventilator settings, fluid intake/output ratios, and active drug infusions.",
      "Support standard scoring tools (APACHE II, SOFA) to evaluate patient progress and discharge readiness."
    ],
    icon: "Activity"
  }
];

export const SPECIALTY_MODULES: SpecialtyModule[] = [
  { title: "Dental", category: "Clinical", description: "Interactive odontogram charting, treatment planning, and procedure tracking.", icon: "Activity" },
  { title: "Radiology", category: "Clinical", description: "PACS/DICOM integrations, imaging orders, and radiologist reporting templates.", icon: "Layers" },
  { title: "Pharmacy", category: "Operations", description: "Drug stock control, e-prescription fulfillment, batch/expiry tracking, and billing.", icon: "Pills" },
  { title: "Physiotherapy", category: "Clinical", description: "Session plans, rehabilitation tracking, and physical assessment metrics.", icon: "Accessibility" },
  { title: "ENT", category: "Clinical", description: "Specialized clinical intake templates for Ear, Nose, and Throat cases.", icon: "Sparkles" },
  { title: "Ophthalmology", category: "Clinical", description: "Visual acuity charts, refraction records, and slit-lamp exam templates.", icon: "Eye" },
  { title: "Gynecology", category: "Clinical", description: "Antenatal templates, pregnancy timelines, ultrasound tracking, and delivery logs.", icon: "Heart" },
  { title: "Emergency", category: "Clinical", description: "Fast-track triage (ESI), trauma records, and rapid ER bed assignment.", icon: "Flame" },
  { title: "IPD (Inpatient)", category: "Clinical", description: "Admission, discharge, ward allocation, ward rounds, and hospital billing.", icon: "Bed" },
  { title: "Surgery", category: "Clinical", description: "Pre-op checklists, anesthesia records, operation notes, and surgeon scheduling.", icon: "Scissors" },
  { title: "Inventory", category: "Operations", description: "Odoo-powered pharmaceutical store control, automated re-ordering, and shelf logs.", icon: "Package" },
  { title: "Finance", category: "Financial", description: "Hospital accounting, cash desks, invoice generation, and cost-center reporting.", icon: "DollarSign" },
  { title: "HR", category: "Administrative", description: "Doctor credentialing, nurse scheduling, contract records, and performance metrics.", icon: "Users" },
  { title: "Payroll", category: "Financial", description: "Ethiopian tax-compliant payroll calculations, allowances, and direct bank exports.", icon: "Coins" },
  { title: "Attendance", category: "Administrative", description: "Biometric clock-in integrations, shifts management, and leaves tracking.", icon: "Clock" }
];

export const WHY_CHOOSE_CARECENTRAL = [
  { title: "Built on Odoo", description: "Combines specialized healthcare workflows with the robust, globally proven enterprise core of Odoo ERP." },
  { title: "Enterprise Grade", description: "Designed to handle high transaction volumes across multiple branches with sub-millisecond database queries." },
  { title: "Scalable Structure", description: "Perfect for single clinics scaling up to multi-city, multi-facility national hospital networks." },
  { title: "Double Security", description: "Advanced data encryption at rest and in transit, complete with detailed audit trails and role-based access rights." },
  { title: "Fully Modular", description: "Implement only what you need today (e.g. EMR & Pharmacy) and turn on additional modules with one click." },
  { title: "Unbeatable Affordability", description: "High-end enterprise features localized with flexible ETB pricing models tailored for Ethiopia's economy." },
  { title: "Easy to Expand", description: "Quickly integrate third-party web apps, patient portals, and custom reporting templates via standard Odoo APIs." },
  { title: "Healthcare Focused", description: "Built with direct guidance from medical practitioners, doctors, and healthcare administrators." },
  { title: "Dedicated Local Support", description: "Our engineering and customer success teams are located in Addis Ababa, ready to assist with rapid response." },
  { title: "Professional Implementation", description: "We manage the full cycle: server setup, staff training, custom integrations, and physical go-live support." }
];

export const FEATURES: FeatureItem[] = [
  { title: "Electronic Medical Records", description: "Highly detailed digital charts with comprehensive history, lab reports, and vitals history.", icon: "ClipboardList" },
  { title: "Patient Timeline", description: "An interactive, chronological view of a patient's historical interactions across departments.", icon: "Milestone" },
  { title: "Appointment Scheduling", description: "Easy-to-use booking matrices with doctor availability lookups and SMS appointment confirmations.", icon: "Calendar" },
  { title: "Queue Management", description: "Triage token board displaying waitlists dynamically to keep hallways calm and organized.", icon: "Tv" },
  { title: "Clinical Documentation", description: "Rich diagnosis coding, prescription builders, and medical templates tailored by clinical specialty.", icon: "FileText" },
  { title: "Laboratory Workflow", description: "Barcode specimen tracking, laboratory result entering, validation loops, and report building.", icon: "TestTube" },
  { title: "ICU Management", description: "Continuous physiological logging, active bed allocation maps, and intensive care flow charts.", icon: "HeartPulse" },
  { title: "Role-Based Access", description: "Granular permission layers ensuring doctors, nurses, cashiers, and admins see only what is relevant.", icon: "ShieldAlert" },
  { title: "Audit Logs", description: "Tamper-proof chronological records capturing every record creation, view, edit, and deletion.", icon: "History" },
  { title: "Multi-Branch Support", description: "Centralized medical, financial, and inventory data synchronization for clinic chains.", icon: "Network" },
  { title: "Reporting & Analytics", description: "In-depth insights covering patient demographics, clinic utilization, revenue metrics, and module KPIs.", icon: "BarChart3" },
  { title: "Responsive Design", description: "Access critical features seamlessly on desktops, tablets, and medical team mobile devices.", icon: "Smartphone" },
  { title: "Cloud Deployment", description: "Host on secure, fast-loading private cloud instances with automatic, daily offsite backups.", icon: "Cloud" },
  { title: "On-Premise Deployment", description: "Deploy onto your hospital's physical servers with offline local synchronization for maximum latency stability.", icon: "Server" },
  { title: "Machine Integration Ready", description: "Interface directly with laboratory devices, PACS servers, and electronic vitals monitors.", icon: "Cpu" },
  { title: "Barcode Support", description: "Instantly scan patient cards, laboratory specimen vials, and pharmaceutical package boxes.", icon: "ScanBarcode" },
  { title: "Future AI Ready", description: "Architected to embed AI diagnostic suggestions, voice-to-text dictation, and medical code predictions.", icon: "Sparkles" }
];

export const INTEGRATIONS: IntegrationItem[] = [
  { title: "Odoo Accounting", category: "Odoo Native", description: "Sync billing data to general ledger, taxes, cost-centers, and balance sheets.", icon: "Calculator" },
  { title: "Odoo Inventory", category: "Odoo Native", description: "Automated warehouse stocks, re-order thresholds, and expiration tracking.", icon: "Boxes" },
  { title: "Odoo Purchase", category: "Odoo Native", description: "Supplier databases, purchase requests, quotation bidding, and automated intake.", icon: "ShoppingCart" },
  { title: "Odoo HR", category: "Odoo Native", description: "Centralized staff files, credential auditing, custom role tags, and shift planning.", icon: "UserCog" },
  { title: "Odoo Payroll", category: "Odoo Native", description: "Local tax forms, base salary calculators, automatic overtime, and bank lists.", icon: "FileSpreadsheet" },
  { title: "Odoo Attendance", category: "Odoo Native", description: "Biometric terminal integration, automatic clock-in sync, and leave records.", icon: "Fingerprint" },
  { title: "Odoo CRM", category: "Odoo Native", description: "Patient follow-ups, outreach workflows, feedback surveys, and campaign tracking.", icon: "MessageSquare" },
  { title: "Odoo Reporting", category: "Odoo Native", description: "Customizable visual report widgets, live data pivots, and scheduled email reports.", icon: "PieChart" },
  { title: "Medical Devices", category: "Hardware", description: "Direct serial and Bluetooth connections to blood pressure and vital monitors.", icon: "Zap" },
  { title: "Laboratory Machines", category: "Hardware", description: "Integrations for Sysmex, Mindray, and Roche chemistry and hematology systems.", icon: "Layers3" },
  { title: "Radiology PACS", category: "Hardware", description: "DICOM-compliant connections to view radiology images alongside EMR.", icon: "Dribbble" },
  { title: "Future HL7/FHIR Support", category: "Standards", description: "Underlying compatibility with global healthcare data exchange protocols.", icon: "Compass" }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    title: "SaaS Starter",
    price: "15,000",
    period: "ETB/month",
    badge: "Most Popular",
    description: "Ideal for growing clinics looking for a robust, worry-free cloud hospital management platform.",
    includes: [
      "Patient Management & EMR",
      "Appointment & Queue Management",
      "OPD Clinical Consultation SOAP Notes",
      "Laboratory Management Module",
      "ICU Bed & Ward Monitoring",
      "Secure Cloud Hosting (AWS/Belcloud)",
      "Daily Automatic Backups",
      "Standard Remote Customer Support"
    ],
    cta: "Request Demo"
  },
  {
    title: "Enterprise Implementation",
    price: "300,000",
    period: "ETB one-time setup",
    badge: "Full Customization",
    description: "Designed for larger hospitals requiring full database ownership, hardware integrations, and on-premise installation.",
    includes: [
      "All CareCentral & Odoo Modules Activated",
      "On-Premise Server Installation & Deployment",
      "Custom Database Configuration & Optimization",
      "Hands-On Medical & Admin Staff Training",
      "Active Go-Live Physical On-Site Support",
      "3 Months Premium Priority Post-Launch Support",
      "PACS/DICOM & Lab Device Integrations",
      "Custom Ethiopian Tax-Compliant Payroll setup"
    ],
    cta: "Contact Sales"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: "CareCentral completely transformed our outpatient department. Waiting times dropped from 2 hours to under 20 minutes, and our doctors can now retrieve patient histories with a single click. The Odoo integration makes our billing flawless.",
    author: "Dr. Selamawit Hailu",
    role: "Medical Director",
    facility: "Selam General Hospital",
    location: "Addis Ababa, Ethiopia"
  },
  {
    quote: "We were looking for an enterprise system that could work offline when local connections flicker. CareCentral installed an on-premise server that syncs beautifully with our central registry. The inventory controls saved us millions in expired medicines.",
    author: "Ato Dawit Kebede",
    role: "Chief Operations Officer",
    facility: "Zewditu Memorial Hospital Affiliate",
    location: "Addis Ababa, Ethiopia"
  },
  {
    quote: "Managing three pediatric and dental clinics from separate offices used to be a financial nightmare. With CareCentral's multi-branch support, I can audit cash reconciliations, monitor drug inventory, and verify doctor timetables from my phone.",
    author: "Dr. Brook Assefa",
    role: "Founder & Senior Dentist",
    facility: "Apex Dental Specialties Network",
    location: "Hawassa, Ethiopia"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "What is CareCentral?",
    answer: "CareCentral is Ethiopia's premier healthcare ERP platform. It is built on top of the world's leading business management suite, Odoo, custom-tailored with specialized clinical, laboratory, ICU, patient, and queue management modules. It provides a fully unified solution running EMR alongside accounting, stock, purchase, and payroll."
  },
  {
    question: "Can it work for multiple branches?",
    answer: "Yes, CareCentral is native multi-branch software. It can connect several hospitals or clinics together. Administrators can view consolidated patient files, aggregate stock registers, and run company-wide financial balance sheets, while staff see local department views."
  },
  {
    question: "Can we add modules later?",
    answer: "Absolutely. CareCentral's modular nature is its biggest benefit. You can start with basic Patient Registration and Appointments today, and seamlessly activate Pharmacy, Laboratory, ICU, Biometric Attendance, or Odoo Accounting as your facility scales."
  },
  {
    question: "Is cloud deployment available?",
    answer: "Yes. We offer both secure, high-speed cloud hosting (hosted on localized African nodes or global infrastructure like AWS with 99.9% uptime guarantees) as well as offline-capable on-premise configurations running on your physical local servers."
  },
  {
    question: "Can it integrate with existing systems and medical devices?",
    answer: "Yes. CareCentral includes a hardware integration engine that interfaces directly with laboratory analyzers (Roche, Sysmex, Mindray), radiology PACS systems using DICOM, and barcode scanners for streamlined pharmaceutical fulfillment."
  },
  {
    question: "Do you provide staff training and implementation?",
    answer: "Yes. For our implementation clients, Beltech Solutions manages the complete lifecycle: technical installation, user profiling, custom template creation, intensive doctor and nurse training, admin-level Odoo training, and real-time physical support on your first launch day."
  },
  {
    question: "Do you provide continuous support?",
    answer: "Yes. We offer localized, dedicated remote support plans (SaaS) and priority SLAs with physical on-site maintenance dispatching for enterprise clients, managed directly by our technical office in Addis Ababa."
  }
];

export const INITIAL_LEADS: LeadSubmission[] = [
  {
    id: "lead-1",
    type: "demo",
    organization: "Adis Specialized Eye Clinic",
    contactPerson: "Dr. Yohannes Tsegaye",
    email: "yohannes@adiseclinic.com",
    phone: "+251 911 234 567",
    facilityType: "Specialized Clinic",
    branches: "2 Branches",
    message: "We want to streamline ophthalmology consultations and link them directly to optical store stock control.",
    status: "Demo Scheduled",
    createdAt: "2026-06-28T14:30:00Z"
  },
  {
    id: "lead-2",
    type: "sales",
    organization: "St. Mary General Hospital",
    contactPerson: "Sister Almaz Tekle",
    email: "almaz.t@stmaryhospital.et",
    phone: "+251 912 876 543",
    requirements: "Requires complete on-premise deployment, laboratory Mindray integration, biometric attendance, and Odoo financial ledger synchronization for 120 staff members.",
    status: "New",
    createdAt: "2026-06-29T09:15:00Z"
  },
  {
    id: "lead-3",
    type: "demo",
    organization: "Bole Family Care Center",
    contactPerson: "Ato Solomon Bekele",
    email: "solomon@bolefamily.com",
    phone: "+251 910 432 109",
    facilityType: "Primary Clinic",
    branches: "Single Location",
    message: "Interested in the SaaS starter plan. We need Patient registration, Queue tokens, and OPD consultations.",
    status: "Contacted",
    createdAt: "2026-06-29T16:45:00Z"
  }
];
