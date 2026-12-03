import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Cpu,
  Crown,
  Database,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Globe2,
  GraduationCap,
  Headphones,
  Layers,
  LayoutDashboard,
  Lock,
  Mail,
  MonitorCheck,
  Network,
  Package,
  Play,
  Rocket,
  Search,
  Settings2,
  Shield,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Target,
  TrendingUp,
  Truck,
  UploadCloud,
  UserCheck,
  Users,
  Workflow,
  Wrench,
  X,
} from "lucide-react";

import logoImage from "../../../../assets/logo.png";
import aiAgentImage from "../../../../assets/igbndivision/aiagent.png";
import internationalImage from "../../../../assets/igbndivision/international.png";
import founderOfficeImage from "../../../../assets/founder-office.png";

import clientNehaImage from "../../../../assets/marketing-pr/client-neha-sharma.jpg";

// ai images 
import ai1 from "../../../../assets/homebg/aiimg/ai1.png";
import ai2 from "../../../../assets/homebg/aiimg/ai2.png";
import ai3 from "../../../../assets/homebg/aiimg/ai3.png";
import ai4 from "../../../../assets/homebg/aiimg/ai4.png";
import ai5 from "../../../../assets/homebg/aiimg/ai5.png";
import ai6 from "../../../../assets/homebg/aiimg/ai6.png";
import ai7 from "../../../../assets/homebg/aiimg/ai7.jpeg";
import ai8 from "../../../../assets/homebg/aiimg/ai8.jpeg";
import ai9 from "../../../../assets/homebg/aiimg/ai9.jpeg";
import ai10 from "../../../../assets/homebg/aiimg/ai10.jpeg";
import ai11 from "../../../../assets/homebg/aiimg/ai11.jpeg";
import ai12 from "../../../../assets/homebg/aiimg/ai12.jpeg";
import ai13 from "../../../../assets/homebg/aiimg/ai13.jpeg";
import ai14 from "../../../../assets/homebg/aiimg/ai14.jpeg";
import ai15 from "../../../../assets/homebg/aiimg/ai15.jpeg";
import ai16 from "../../../../assets/homebg/aiimg/ai16.jpeg";
import ai17 from "../../../../assets/homebg/aiimg/ai17.png";
import ai18 from "../../../../assets/homebg/aiimg/ai18.png";
import ai19 from "../../../../assets/homebg/aiimg/ai19.png";
import ai20 from "../../../../assets/homebg/aiimg/ai20.png";
import ai21 from "../../../../assets/homebg/aiimg/ai21.png";
import ai22 from "../../../../assets/homebg/aiimg/ai22.png";


const heroStripFeatures = [
  { icon: MonitorCheck, label: "Your Workspace Your Control" },
  { icon: Users, label: "Dedicated AI Employees" },
  { icon: Database, label: "Works with Your Business Data" },
  { icon: ShieldCheck, label: "Permissions & Approval Rules" },
  { icon: BarChart3, label: "Track Work & Get Results" },
  { icon: Rocket, label: "Scale Your Business Faster" },
];

const approachPillars = [
  { icon: Target, label: "Defined Role" },
  { icon: Layers, label: "Business Context" },
  { icon: Settings2, label: "Connected Systems & Data" },
  { icon: Lock, label: "Permissions & Access Control" },
  { icon: Clock, label: "Works Continuously (24/7)" },
  { icon: TrendingUp, label: "Measurable Business Results" },
];

const workspaceSources = [
  { icon: Mail, label: "Email" },
  { icon: FileText, label: "Documents" },
  { icon: Database, label: "Company Data" },
  { icon: UploadCloud, label: "File Uploads" },
  { icon: Users, label: "Team Access (Optional)" },
];

const howItWorksSteps = [
  {
    step: "01",
    icon: Bot,
    text: "Tell the AI COO about your business",
  },
  {
    step: "02",
    icon: Users,
    text: "Get personalized AI employee recommendations",
  },
  {
    step: "03",
    icon: CheckCircle2,
    text: "Choose & activate the AI employees you need",
  },
  {
    step: "04",
    icon: BarChart3,
    text: "Assign tasks, set access & start getting results",
  },
];

const aiEmployees = [
  {
    id: "email-agent",
    name: "AI Email Agent",
    description: "Manages your business emails, drafts & replies.",
    extendedDescription:
      "Automatically reads incoming buyer & vendor inquiries, prepares context-aware replies using your product catalog, and schedules timely follow-ups so no opportunity is ever missed.",
    image: ai17,
    icon: Mail,
    department: "Communication & Outreach",
    capabilities: [
      "Drafts professional replies to buyer & client inquiries",
      "Categorizes inbox messages by urgency & intent",
      "Schedules automated follow-ups with approval rules",
      "Attaches approved product catalogs, brochures & specs",
      "Summarizes long email threads for quick leadership review",
    ],
    workflows: [
      "Scans incoming RFQs & buyer emails in real time",
      "Matches inquiry details against your Company Brain",
      "Prepares personalized reply drafts for your approval",
      "Logs conversation history & follow-up reminders in CRM",
    ],
    tools: ["Gmail", "Outlook", "HubSpot CRM", "Google Drive"],
    kpis: [
      { label: "Response Speed", value: "< 2 mins" },
      { label: "Follow-up Consistency", value: "100%" },
      { label: "Time Saved / Week", value: "14+ hrs" },
    ],
    approvalRule: "Drafts are queued for one-click approval before external sending.",
  },
  {
    id: "contract-agent",
    name: "AI Contract Agent",
    description: "Creates, reviews and manages contracts.",
    extendedDescription:
      "Reviews commercial terms, NDAs, and export agreements against your company rules, highlighting risky clauses and tracking renewal deadlines across all active partnerships.",
    image: ai21,
    icon: FileCheck2,
    department: "Legal & Compliance",
    capabilities: [
      "Reviews commercial terms and flags risky clauses",
      "Drafts vendor, NDA, and export agreements",
      "Tracks renewal dates and compliance milestones",
      "Compares redlined versions and summarizes changes",
      "Maintains a searchable repository of signed contracts",
    ],
    workflows: [
      "Ingests incoming draft contracts & PDFs",
      "Cross-checks payment, liability & delivery clauses",
      "Highlights deviations from standard company templates",
      "Sends automated renewal & expiry alerts 30 days early",
    ],
    tools: ["Google Drive", "Microsoft 365", "DocuSign", "Company Vault"],
    kpis: [
      { label: "Review Turnaround", value: "85% faster" },
      { label: "Clause Accuracy", value: "99.2%" },
      { label: "Missed Renewals", value: "Zero" },
    ],
    approvalRule: "All final contract executions require founder/legal sign-off.",
  },
  {
    id: "customer-service",
    name: "AI Customer Service Manager",
    description: "Handles customer enquiries, tickets and support.",
    extendedDescription:
      "Delivers 24/7 responsive support across email and portal inquiries, resolves common order or product questions instantly, and escalates priority issues with complete context.",
    image: ai2,
    icon: Headphones,
    department: "Customer Support",
    capabilities: [
      "Resolves tier-1 customer questions 24/7",
      "Logs, prioritizes, and routes support tickets",
      "Tracks SLA adherence and customer satisfaction",
      "Provides instant order, shipping & spec updates",
      "Generates weekly customer feedback & issue trends",
    ],
    workflows: [
      "Receives customer ticket & identifies account history",
      "Drafts accurate resolution using approved knowledge base",
      "Escalates urgent complaints immediately to human team",
      "Follows up post-resolution to confirm satisfaction",
    ],
    tools: ["Gmail", "WhatsApp Business", "Zendesk / Freshdesk", "CRM"],
    kpis: [
      { label: "First Response Time", value: "Instant" },
      { label: "Ticket Resolution", value: "94% Auto" },
      { label: "CSAT Target", value: "4.9 / 5" },
    ],
    approvalRule: "Refunds, credits, and SLA exceptions always require approval.",
  },
  {
    id: "data-analyst",
    name: "AI Data Analyst",
    description: "Analyses your data and creates insights and reports.",
    extendedDescription:
      "Transforms raw sales, inventory, and market spreadsheets into clean executive insights, uncovering margin opportunities, demand patterns, and actionable growth trends.",
    image: ai3,
    icon: BarChart3,
    department: "Business Intelligence",
    capabilities: [
      "Identifies sales trends and margin opportunities",
      "Cleans and consolidates multi-source spreadsheets",
      "Generates executive-ready charts and summaries",
      "Detects anomalies in pricing, costs, or regional demand",
      "Prepares custom data cuts for investor & board reviews",
    ],
    workflows: [
      "Connects to sales, finance & operational datasets",
      "Normalizes & validates records for missing entries",
      "Runs trend, cohort & variance analysis automatically",
      "Delivers visual summary reports to your AI COO",
    ],
    tools: ["Excel / Sheets", "ERP Exports", "Power BI", "Company Brain"],
    kpis: [
      { label: "Report Generation", value: "10x faster" },
      { label: "Data Accuracy", value: "99.8%" },
      { label: "Insights / Week", value: "30+" },
    ],
    approvalRule: "Read-only analytics access with encrypted vault protection.",
  },
  {
    id: "knowledge-base",
    name: "AI Knowledge Base Agent",
    description: "Searches and understands your documents.",
    extendedDescription:
      "Acts as your company's central memory—indexing SOPs, product catalogs, technical sheets, and policies so any team member or AI employee gets instant, verified answers.",
    image: ai4,
    icon: BookOpen,
    department: "Knowledge Management",
    capabilities: [
      "Answers internal questions from SOPs & company docs",
      "Indexes product specs, catalogs, and policies",
      "Keeps institutional knowledge structured & searchable",
      "Extracts key clauses & figures from large PDF manuals",
      "Helps onboard new staff with guided policy Q&A",
    ],
    workflows: [
      "Indexes uploaded PDFs, docs, catalogs & manuals",
      "Tags documents by department, product & security level",
      "Provides cited answers in seconds with page references",
      "Flags outdated documents needing periodic review",
    ],
    tools: ["Google Drive", "SharePoint", "Notion", "Company Vault"],
    kpis: [
      { label: "Search Speed", value: "< 1 sec" },
      { label: "Docs Indexed", value: "Unlimited" },
      { label: "Team Time Saved", value: "10+ hrs/wk" },
    ],
    approvalRule: "Strictly respects role-based folder & confidential permissions.",
  },
  {
    id: "executive-assistant",
    name: "AI Executive Assistant",
    description: "Helps with day-to-day administrative work.",
    extendedDescription:
      "Keeps leadership organized by preparing daily meeting briefs, summarizing lengthy email threads, tracking action items, and coordinating schedules across time zones.",
    image: ai22,
    icon: Briefcase,
    department: "Leadership Support",
    capabilities: [
      "Prepares meeting briefs and daily action checklists",
      "Coordinates schedules and follow-up reminders",
      "Summarizes long email threads and reports",
      "Drafts internal memos, agendas & meeting minutes",
      "Prioritizes daily founder tasks with the AI COO",
    ],
    workflows: [
      "Reviews daily calendar & pending priority emails",
      "Compiles morning executive briefing by 8:30 AM",
      "Tracks delegated tasks across teams & sends nudges",
      "Logs meeting notes & next steps automatically",
    ],
    tools: ["Google Calendar", "Outlook", "Gmail", "Slack / Teams"],
    kpis: [
      { label: "Admin Overhead", value: "-70%" },
      { label: "Briefing Readiness", value: "Daily 8 AM" },
      { label: "Action Follow-through", value: "98%" },
    ],
    approvalRule: "External calendar invites & travel bookings need confirmation.",
  },
  {
    id: "finance-manager",
    name: "AI Finance Manager",
    description: "Manages financial data and reporting.",
    extendedDescription:
      "Compiles sales, purchase, and expense records into structured monthly reports, tracks receivables and payables, and alerts leadership on overdue invoices or budget variances.",
    image: ai6,
    icon: FileSpreadsheet,
    department: "Finance & Accounting",
    capabilities: [
      "Compiles sales, purchase, and expense records",
      "Prepares monthly P&L and cashflow summaries",
      "Flags overdue invoices and budget variances",
      "Reconciles vendor bills against purchase orders",
      "Tracks GST / export documentation & tax readiness",
    ],
    workflows: [
      "Collects invoice, ledger & expense entries daily",
      "Categorizes transactions by cost center & department",
      "Generates weekly cashflow & receivables aging alerts",
      "Prepares monthly financial pack for CA / CFO review",
    ],
    tools: ["Tally / Zoho Books", "Excel", "SAP / ERP", "Banking Reports"],
    kpis: [
      { label: "Closing Speed", value: "3x faster" },
      { label: "Reconciliation", value: "99.5%" },
      { label: "Overdue Tracking", value: "Real-time" },
    ],
    approvalRule: "Zero payment execution rights; reporting & alerts only.",
  },
  {
    id: "hr-recruitment",
    name: "AI HR & Recruitment Manager",
    description: "Recruitment, attendance, leave management and employee records.",
    extendedDescription:
      "Streamlines hiring by screening resumes against role criteria, coordinates interview schedules, and maintains organized attendance, leave, and employee onboarding records.",
    image: ai7,
    icon: UserCheck,
    department: "Human Resources",
    capabilities: [
      "Screens candidate resumes against role criteria",
      "Tracks attendance, leave requests, and rosters",
      "Maintains organized onboarding & employee files",
      "Drafts job descriptions & interview scorecards",
      "Sends policy reminders & training schedules to staff",
    ],
    workflows: [
      "Parses incoming CVs & ranks top-matching candidates",
      "Schedules screening calls with hiring managers",
      "Logs daily attendance & tracks leave balances",
      "Prepares onboarding checklists for new hires",
    ],
    tools: ["HRMS", "Google Calendar", "Gmail", "Document Vault"],
    kpis: [
      { label: "Screening Speed", value: "90% faster" },
      { label: "Record Accuracy", value: "100%" },
      { label: "Onboarding Time", value: "-50%" },
    ],
    approvalRule: "Offer letters, salary terms & terminations require HR approval.",
  },
  {
    id: "inventory-manager",
    name: "AI Inventory Manager",
    description: "Tracks and manages your inventory.",
    extendedDescription:
      "Monitors real-time stock levels across warehouses and SKUs, sends proactive low-stock and reorder alerts, and prepares inventory aging and movement reports.",
    image: ai8,
    icon: Package,
    department: "Warehouse & Stock",
    capabilities: [
      "Monitors real-time stock levels across SKUs",
      "Sends automated low-stock & reorder alerts",
      "Generates inventory aging and movement reports",
      "Identifies slow-moving or excess stock items",
      "Coordinates stock availability with Sales & Production",
    ],
    workflows: [
      "Syncs daily inward & outward stock movements",
      "Compares stock balances against safety thresholds",
      "Triggers reorder recommendations to Purchase Manager",
      "Compiles weekly warehouse valuation & aging sheets",
    ],
    tools: ["ERP / WMS", "Excel / Sheets", "Barcode Logs", "Slack"],
    kpis: [
      { label: "Stockouts Reduced", value: "80%" },
      { label: "Inventory Visibility", value: "Real-time" },
      { label: "Dead Stock Alerts", value: "Weekly" },
    ],
    approvalRule: "Stock write-offs and purchase orders require manager approval.",
  },
  {
    id: "it-support",
    name: "AI IT & Internal Support Manager",
    description: "Handles internal IT and support tasks.",
    extendedDescription:
      "Resolves everyday software, email, and access issues for your team, tracks IT assets and tool subscriptions, and monitors system integrations for uninterrupted operations.",
    image: ai9,
    icon: Wrench,
    department: "IT & Systems",
    capabilities: [
      "Troubleshoots common software & access issues",
      "Tracks internal IT tickets and asset allocations",
      "Monitors tool integrations and uptime alerts",
      "Manages software license renewals & seat counts",
      "Guides employees on security & password best practices",
    ],
    workflows: [
      "Logs internal IT requests via chat or email",
      "Provides step-by-step self-service fixes instantly",
      "Tracks laptop/device inventory & warranty dates",
      "Alerts admin on suspicious access or integration errors",
    ],
    tools: ["Microsoft 365", "Google Workspace", "Slack", "Ticketing System"],
    kpis: [
      { label: "Ticket Resolution", value: "< 15 mins" },
      { label: "System Uptime", value: "99.9%" },
      { label: "License Waste Saved", value: "25%" },
    ],
    approvalRule: "Admin privilege grants & hardware purchases require approval.",
  },
  {
    id: "logistics-manager",
    name: "AI Logistics Manager",
    description: "Tracks trucks, cargo and shipments.",
    extendedDescription:
      "Monitors domestic dispatches and international export containers end-to-end, coordinates carrier updates, and alerts your team early on transit delays or customs holds.",
    image: ai10,
    icon: Truck,
    department: "Logistics & Dispatch",
    capabilities: [
      "Monitors domestic & export shipment milestones",
      "Coordinates dispatch schedules and carrier updates",
      "Alerts teams on transit delays or customs holds",
      "Verifies shipping docs (BL, Packing List, Invoice)",
      "Compares freight quotes across logistics partners",
    ],
    workflows: [
      "Tracks active shipments from factory gate to port",
      "Updates delivery ETAs in order records & CRM",
      "Flags customs clearance or detention risks early",
      "Shares automated dispatch updates with buyers",
    ],
    tools: ["Carrier Portals", "ERP", "Gmail", "WhatsApp Updates"],
    kpis: [
      { label: "On-Time Tracking", value: "100%" },
      { label: "Delay Alerts", value: "Real-time" },
      { label: "Doc Accuracy", value: "99.4%" },
    ],
    approvalRule: "Freight booking confirmations & claims require approval.",
  },
  {
    id: "mis-reporting",
    name: "AI MIS Reporting Manager",
    description: "Creates business reports and dashboards.",
    extendedDescription:
      "Consolidates daily, weekly, and monthly KPIs across sales, finance, production, and operations into clean management dashboards for fast executive decisions.",
    image: ai11,
    icon: LayoutDashboard,
    department: "Management Reporting",
    capabilities: [
      "Builds daily, weekly, and monthly MIS dashboards",
      "Consolidates departmental KPIs for leadership",
      "Highlights performance bottlenecks automatically",
      "Tracks target vs. actual achievement by region/team",
      "Exports clean PDF & Excel executive summary packs",
    ],
    workflows: [
      "Pulls verified metrics from connected departments",
      "Validates KPI formulas & compares historical periods",
      "Flags underperforming targets for AI COO review",
      "Delivers scheduled MIS packs every Monday morning",
    ],
    tools: ["Excel / Sheets", "CRM", "ERP", "AI COO Dashboard"],
    kpis: [
      { label: "Reporting Time", value: "-90%" },
      { label: "KPI Coverage", value: "All Depts" },
      { label: "Delivery", value: "Automated" },
    ],
    approvalRule: "External investor/stakeholder reports require final sign-off.",
  },
  {
    id: "operations-manager",
    name: "AI Operations Manager",
    description: "Supports day-to-day operations and workflows.",
    extendedDescription:
      "Coordinates daily cross-department workflows, ensures SOP compliance across recurring tasks, and escalates operational bottlenecks directly to your AI COO.",
    image: ai12,
    icon: Workflow,
    department: "Operations",
    capabilities: [
      "Tracks daily operational tasks across teams",
      "Ensures SOP compliance on recurring workflows",
      "Escalates blockers to the AI COO and leadership",
      "Monitors turnaround times across key processes",
      "Prepares daily operational health scorecards",
    ],
    workflows: [
      "Checks morning task queues across departments",
      "Follows up on overdue internal handoffs",
      "Verifies checklist completion before stage sign-off",
      "Reports daily operational summary to founder",
    ],
    tools: ["Asana / Trello", "ERP", "Slack / Teams", "Company SOPs"],
    kpis: [
      { label: "SOP Compliance", value: "98%" },
      { label: "Bottleneck Detection", value: "Real-time" },
      { label: "Cycle Efficiency", value: "+35%" },
    ],
    approvalRule: "Process overrides & resource reallocations need approval.",
  },
  {
    id: "order-manager",
    name: "AI Order Manager",
    description: "Manages order-related tasks and workflows.",
    extendedDescription:
      "Processes incoming domestic and export orders, verifies commercial terms and stock availability, tracks fulfillment from confirmation to dispatch, and updates CRM records.",
    image: ai13,
    icon: ShoppingCart,
    department: "Order Fulfillment",
    capabilities: [
      "Processes incoming orders and verifies details",
      "Tracks order status from confirmation to dispatch",
      "Updates customers and CRM records automatically",
      "Coordinates order readiness with Warehouse & Logistics",
      "Flags discrepancies in PO quantities or pricing",
    ],
    workflows: [
      "Validates incoming PO against approved price list",
      "Checks SKU availability with Inventory Manager",
      "Creates internal order tracking sheet & milestones",
      "Sends order confirmation & dispatch updates",
    ],
    tools: ["ERP", "HubSpot CRM", "Gmail", "Google Sheets"],
    kpis: [
      { label: "Order Entry Speed", value: "5x faster" },
      { label: "PO Accuracy", value: "99.7%" },
      { label: "Customer Updates", value: "100% Auto" },
    ],
    approvalRule: "Discount exceptions & credit limit overrides need approval.",
  },
  {
    id: "process-manager",
    name: "AI Process Manager",
    description: "Helps manage and streamline processes.",
    extendedDescription:
      "Maps repetitive business workflows, identifies delays and manual handoff gaps, maintains standardized SOP documentation, and tracks cycle-time improvements.",
    image: ai14,
    icon: SlidersHorizontal,
    department: "Process Excellence",
    capabilities: [
      "Maps repetitive workflows and spots inefficiencies",
      "Maintains standardized process documentation",
      "Tracks cycle times across business functions",
      "Recommends automation opportunities to AI COO",
      "Audits process adherence across teams",
    ],
    workflows: [
      "Analyzes task logs & turnaround bottlenecks",
      "Updates SOP playbooks when workflows evolve",
      "Benchmarks department cycle times month-over-month",
      "Generates quarterly efficiency improvement plans",
    ],
    tools: ["Notion", "Google Docs", "Workflow Logs", "AI COO"],
    kpis: [
      { label: "Process Standardization", value: "100%" },
      { label: "Manual Handoffs", value: "-45%" },
      { label: "SOP Up-to-date", value: "Always" },
    ],
    approvalRule: "Changes to core company SOPs require management approval.",
  },
  {
    id: "production-manager",
    name: "AI Production Manager",
    description: "Supports production planning and operations.",
    extendedDescription:
      "Assists with batch scheduling, capacity planning, and daily production output tracking while flagging raw material shortages early to prevent costly line downtime.",
    image: ai15,
    icon: Cpu,
    department: "Manufacturing & Production",
    capabilities: [
      "Assists with batch scheduling and capacity planning",
      "Tracks daily production output against targets",
      "Flags raw material shortages before downtime",
      "Monitors shift logs, scrap rates & quality checks",
      "Coordinates production timelines with Order Manager",
    ],
    workflows: [
      "Reviews confirmed order backlog & delivery dates",
      "Checks raw material stock with Inventory Manager",
      "Prepares daily shift production target sheets",
      "Logs output vs. plan and flags variance reasons",
    ],
    tools: ["ERP / MES", "Excel", "Inventory Logs", "Quality Sheets"],
    kpis: [
      { label: "Line Utilization", value: "+18%" },
      { label: "Material Alerts", value: "Proactive" },
      { label: "Output Visibility", value: "Shift-wise" },
    ],
    approvalRule: "Schedule changes & overtime approvals stay with Plant Head.",
  },
  {
    id: "project-manager",
    name: "AI Project Manager",
    description: "Helps plan, track and manage projects.",
    extendedDescription:
      "Breaks complex initiatives into structured milestones and tasks, follows up automatically on pending deliverables, and prepares clear weekly project status reports.",
    image: ai16,
    icon: ClipboardCheck,
    department: "Project Delivery",
    capabilities: [
      "Breaks down milestones into assignable tasks",
      "Follows up on deadlines and pending deliverables",
      "Prepares weekly project status summaries",
      "Identifies critical-path risks & resource delays",
      "Coordinates cross-functional project check-ins",
    ],
    workflows: [
      "Creates project timeline & milestone dependencies",
      "Sends polite deadline reminders to task owners",
      "Updates completion % & flags at-risk milestones",
      "Delivers Friday project health report to leadership",
    ],
    tools: ["Asana", "Trello", "Slack / Teams", "Google Calendar"],
    kpis: [
      { label: "On-Time Delivery", value: "+40%" },
      { label: "Status Tracking", value: "Real-time" },
      { label: "Meeting Time Saved", value: "6 hrs/wk" },
    ],
    approvalRule: "Scope changes & budget extensions require sponsor approval.",
  },
  {
    id: "purchase-manager",
    name: "AI Purchase Manager",
    description: "Supports procurement and purchasing.",
    extendedDescription:
      "Compares supplier quotations side-by-side, tracks active purchase orders and vendor delivery timelines, and maintains your approved supplier and rate database.",
    image: ai18,
    icon: ShoppingCart,
    department: "Procurement",
    capabilities: [
      "Compares supplier quotes and tracks purchase orders",
      "Monitors vendor delivery timelines and quality",
      "Maintains approved supplier & rate lists",
      "Sends RFQs to multiple vendors for price discovery",
      "Flags price increases or delayed vendor shipments",
    ],
    workflows: [
      "Receives reorder alert from Inventory Manager",
      "Requests & compares quotes from approved suppliers",
      "Prepares PO draft with best price & lead-time option",
      "Tracks vendor dispatch until goods receipt (GRN)",
    ],
    tools: ["ERP", "Gmail", "Excel Comparison", "Vendor Portal"],
    kpis: [
      { label: "Cost Savings", value: "8–12%" },
      { label: "Quote Turnaround", value: "3x faster" },
      { label: "Vendor On-Time", value: "95%+" },
    ],
    approvalRule: "All PO releases & new vendor onboarding require approval.",
  },
  {
    id: "resolution-manager",
    name: "AI Resolution Manager",
    description: "Helps track and resolve business issues.",
    extendedDescription:
      "Logs operational escalations and quality complaints, coordinates root-cause analysis and corrective actions across departments, and tracks every issue through to closure.",
    image: ai19,
    icon: Shield,
    department: "Quality & Escalations",
    capabilities: [
      "Logs operational escalations and root causes",
      "Coordinates corrective actions across departments",
      "Tracks resolution timelines until closure",
      "Prevents repeat issues via CAPA documentation",
      "Prepares monthly quality & resolution scorecards",
    ],
    workflows: [
      "Captures customer or internal escalation details",
      "Assigns investigation steps to relevant owners",
      "Tracks SLA countdown & sends escalation nudges",
      "Verifies corrective action before closing ticket",
    ],
    tools: ["Ticketing", "Gmail", "Quality Logs", "AI COO"],
    kpis: [
      { label: "Resolution Speed", value: "2x faster" },
      { label: "Repeat Issues", value: "-60%" },
      { label: "Audit Trail", value: "100%" },
    ],
    approvalRule: "Compensation, replacements & policy exceptions need sign-off.",
  },
  {
    id: "student-agent",
    name: "AI Student Agent",
    description: "Supports learning, study support and education-related tasks.",
    extendedDescription:
      "Creates structured study guides, training modules, and clear research summaries while assisting learners with practice Q&A, concept breakdowns, and skill development.",
    image: ai20,
    icon: GraduationCap,
    department: "Learning & Training",
    capabilities: [
      "Creates structured study guides and training modules",
      "Assists with research summaries and practice Q&A",
      "Supports skill development and onboarding learning",
      "Breaks complex topics into easy step-by-step lessons",
      "Tracks learning progress & quiz readiness",
    ],
    workflows: [
      "Reviews syllabus, notes, or training manuals",
      "Generates concise summaries & flashcards",
      "Creates interactive practice quizzes with explanations",
      "Adapts study plan based on weak areas",
    ],
    tools: ["PDFs & Notes", "Knowledge Base", "Quiz Builder", "Docs"],
    kpis: [
      { label: "Study Efficiency", value: "3x faster" },
      { label: "Concept Clarity", value: "Step-by-step" },
      { label: "Availability", value: "24/7 Tutor" },
    ],
    approvalRule: "Operates within safe educational & company training scope.",
  },
];

const businessExamples = [
  {
    title: "Example 1: Export Inquiry & Follow-up",
    agent: "AI Email Agent",
    image: internationalImage,
    points: [
      "Drafts professional replies to international buyers",
      "Sends product details & documents",
      "Schedules follow-ups automatically",
    ],
  },
  {
    title: "Example 2: Financial Reporting",
    agent: "AI Finance Manager",
    image: ai13,
    points: [
      "Compiles sales, purchase and expense data",
      "Creates monthly financial reports",
      "Provides key insights for decision-making",
    ],
  },
  {
    title: "Example 3: Inventory Management",
    agent: "AI Inventory Manager",
    image: aiAgentImage,
    points: [
      "Tracks stock levels in real time",
      "Alerts for low stock / re-order",
      "Maintains inventory and movement reports",
    ],
  },
];

const principles = [
  {
    icon: UserCheck,
    title: "You Hire the Employee",
    description: "Choose the AI employees that fit your business function and goals.",
  },
  {
    icon: Settings2,
    title: "Your Control",
    description: "Set what the AI can do and what requires your approval.",
  },
  {
    icon: ShieldCheck,
    title: "AI Works. You Decide.",
    description: "Automate routine work and keep important decisions in your control.",
  },
];

const keyBenefits = [
  "A complete digital workforce under one platform",
  "Saves time and reduces operational cost",
  "Works on your company's data and process",
  "Consistent, accurate and scalable execution",
  "Helps you focus on business growth",
];

export default function IGBNAIWorkforceLanding() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showAllUseCases, setShowAllUseCases] = useState(false);

  const filteredEmployees = aiEmployees.filter((emp) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      emp.name.toLowerCase().includes(q) ||
      emp.description.toLowerCase().includes(q) ||
      emp.department.toLowerCase().includes(q)
    );
  });

  const scrollToHowItWorks = () => {
    const el = document.getElementById("how-it-works");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#020B16] text-[#F4F5F6]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#D69A2B]/30 bg-gradient-to-b from-[#041428] via-[#031020] to-[#020B16] px-4 pb-10 pt-8 sm:px-6 lg:px-10">
        {/* Ambient golden glow */}
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[780px] -translate-x-1/2 rounded-full bg-[#D69A2B]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1440px]">
          {/* Top Brand + Pill Row */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={logoImage}
                  alt="IGBN"
                  className="h-12 w-12 rounded-full border border-[#D69A2B]/60 bg-[#041428] object-contain p-1"
                />
                <div>
                  <div className="font-serif text-[20px] font-bold tracking-wide text-[#F0C168]">
                    IGBN
                  </div>
                  <div className="text-[16px] text-[#CBD5E1]">
                    Make in India Sell to the World
                  </div>
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-3 rounded-xl border border-[#D69A2B]/50 bg-[#06182C]/90 px-4 py-2.5 shadow-[0_0_24px_rgba(214,154,43,0.12)]">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D69A2B]/15 text-[#F0C168]">
                <Users size={20} />
              </span>
              <span className="text-[16px] font-medium text-[#F4F5F6]">
                Your Complete Digital Workforce in One Platform
              </span>
            </div>
          </div>

          {/* Main 3-Column Hero Grid */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.9fr_0.95fr]">
            {/* Left Copy & CTAs */}
            <div>
              <p className="font-serif text-[22px] font-bold uppercase tracking-wider text-[#F0C168] sm:text-[26px]">
                IGBN AI WORKFORCE
              </p>
              <h1 className="mt-2 font-serif text-[34px] font-bold leading-[1.12] text-white sm:text-[44px]">
                Hire AI Employees.
                <br />
                <span className="text-[#F0C168]">Build Your Digital Workforce.</span>
              </h1>
              <p className="mt-4 max-w-[580px] text-[16px] leading-relaxed text-[#CBD5E1]">
                Specialized AI employees that work inside your company workspace, use your data,
                follow your rules, and deliver real business results — from day one. No training.
                No delays. Just results.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/ai-coo"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#F0C168] bg-gradient-to-r from-[#F0C168] via-[#D69A2B] to-[#C28520] px-6 py-3.5 text-[16px] font-bold text-[#07111B] shadow-[0_8px_28px_rgba(214,154,43,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(214,154,43,0.45)]"
                >
                  Explore AI Employees
                  <ArrowRight size={18} />
                </Link>

                <button
                  type="button"
                  onClick={scrollToHowItWorks}
                  className="inline-flex items-center gap-2.5 rounded-lg border border-[#D69A2B]/60 bg-[#071A2F]/90 px-5 py-3.5 text-[16px] font-semibold text-[#F4F5F6] transition hover:border-[#F0C168] hover:bg-[#0B233D]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F0C168] text-[#07111B]">
                    <Play size={13} fill="currentColor" />
                  </span>
                  See How It Works
                </button>
              </div>
            </div>

            {/* Center Visual */}
            <div className="relative mx-auto w-full max-w-[400px]">
              <div className="relative overflow-hidden rounded-2xl border border-[#D69A2B]/40 bg-[#051526] shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
                <img
                  src={aiAgentImage}
                  alt="IGBN AI Workforce Professional"
                  className="h-[340px] w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020B16] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-[#D69A2B]/50 bg-[#041428]/90 px-4 py-2.5 backdrop-blur">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="text-[16px] font-semibold text-white">IGBN Workspace Ready</span>
                  </div>
                  <span className="text-[16px] font-bold text-[#F0C168]">24/7 Active</span>
                </div>
              </div>
            </div>

            {/* Right Card: AI COO (Free for You) */}
            <div className="rounded-2xl border border-[#D69A2B]/60 bg-gradient-to-b from-[#08203A] to-[#041324] p-5 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
              <div className="flex items-center gap-3.5 border-b border-[#D69A2B]/25 pb-4">
                <img
                  src={clientNehaImage}
                  alt="AI COO"
                  className="h-14 w-14 rounded-xl border border-[#F0C168]/70 object-cover object-top"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-serif text-[22px] font-bold text-white">AI COO</h2>
                    <Crown size={20} className="text-[#F0C168]" />
                  </div>
                  <p className="text-[16px] font-semibold text-[#F0C168]">(Free for You)</p>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {[
                  "Understands your business",
                  "Recommends the right AI employees",
                  "Coordinates tasks & workflows",
                  "Tracks progress & outputs",
                  "Provides business reports & insights",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[16px] text-[#E2E8F0]">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-sky-500/20 text-sky-400">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/ai-coo"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-[#F0C168] bg-gradient-to-r from-[#F0C168] to-[#D69A2B] px-4 py-3 text-[16px] font-bold text-[#07111B] shadow-[0_6px_20px_rgba(214,154,43,0.28)] transition hover:brightness-105"
              >
                Chat with Your AI COO
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* 6 Feature Strip */}
          <div className="mt-9 grid grid-cols-1 gap-3 rounded-xl border border-[#D69A2B]/35 bg-[#051629]/90 p-3 sm:grid-cols-2 lg:grid-cols-6">
            {heroStripFeatures.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-lg border border-white/5 bg-[#071D35]/70 px-3.5 py-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D69A2B]/40 bg-[#D69A2B]/10 text-[#F0C168]">
                  <Icon size={20} />
                </span>
                <span className="text-[16px] font-medium leading-snug text-[#E2E8F0]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE IGBN APPROACH */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
        <div className="rounded-2xl border border-[#D69A2B]/40 bg-gradient-to-r from-[#06182C] to-[#041120] p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.45fr]">
            <div>
              <p className="text-[16px] font-bold uppercase tracking-widest text-[#F0C168]">
                THE IGBN APPROACH
              </p>
              <h2 className="mt-1.5 font-serif text-[28px] font-bold leading-tight text-white sm:text-[32px]">
                AI Employees, Not Just AI Tools.
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#CBD5E1]">
                IGBN AI Workforce gives you a team of specialized AI employees designed for real
                business roles. Each AI employee works with a defined role, business context and
                your company&apos;s data to deliver tangible results.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
              {approachPillars.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center justify-center rounded-xl border border-[#D69A2B]/30 bg-[#081E36]/80 p-4 text-center transition hover:border-[#F0C168]/70"
                >
                  <span className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D69A2B]/40 bg-[#D69A2B]/15 text-[#F0C168]">
                    <Icon size={22} />
                  </span>
                  <span className="text-[16px] font-medium leading-snug text-[#F4F5F6]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TWO-COLUMN: YOUR AI WORKS FOR YOUR COMPANY & HOW IT WORKS */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left: Workspace Control */}
          <div className="rounded-2xl border border-[#D69A2B]/40 bg-[#051629] p-6">
            <p className="text-[16px] font-bold uppercase tracking-wider text-[#F0C168]">
              YOUR AI WORKS FOR YOUR COMPANY
            </p>
            <h2 className="mt-1 font-serif text-[24px] font-bold text-white sm:text-[26px]">
              Your Workspace. Your Data. Your Control.
            </h2>
            <p className="mt-2 text-[16px] text-[#CBD5E1]">
              Set up your AI workforce inside a secure company workspace. Connect the systems and
              information you choose.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {workspaceSources.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#071E36] px-2.5 py-4 text-center"
                >
                  <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-[#D69A2B]/15 text-[#F0C168]">
                    <Icon size={20} />
                  </span>
                  <span className="text-[16px] font-medium leading-snug text-[#E2E8F0]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: How It Works */}
          <div
            id="how-it-works"
            className="rounded-2xl border border-[#D69A2B]/40 bg-[#051629] p-6"
          >
            <p className="text-[16px] font-bold uppercase tracking-wider text-[#F0C168]">
              HOW IT WORKS
            </p>
            <h2 className="mt-1 font-serif text-[24px] font-bold text-white sm:text-[26px]">
              Build Your AI Workforce in 4 Simple Steps
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {howItWorksSteps.map(({ step, icon: Icon, text }) => (
                <div
                  key={step}
                  className="flex flex-col items-center rounded-xl border border-[#D69A2B]/30 bg-[#071E36] p-4 text-center"
                >
                  <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#F0C168]/60 bg-[#D69A2B]/20 text-[#F0C168]">
                    <Icon size={19} />
                  </span>
                  <span className="text-[16px] font-bold text-[#F0C168]">{step}</span>
                  <p className="mt-1 text-[16px] leading-snug text-[#E2E8F0]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MEET YOUR AI EMPLOYEES (20 EMPLOYEES) */}
      <section className="mx-auto max-w-[1440px] px-4 pb-12 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D69A2B]/25 pb-5 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-[28px] font-bold uppercase tracking-wide text-white sm:text-[32px]">
              MEET YOUR <span className="text-[#F0C168]">AI EMPLOYEES</span>
            </h2>
            <p className="mt-1 text-[16px] text-[#CBD5E1]">
              Choose from 20 specialized AI employees. Each one is designed for real business work.
            </p>
          </div>

          <div className="relative w-full md:w-[340px]">
            <Search
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#F0C168]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for an AI employee..."
              aria-label="Search for an AI employee"
              className="w-full rounded-lg border border-[#D69A2B]/40 bg-[#06182C] py-2.5 pl-10 pr-4 text-[16px] text-white placeholder-[#94A3B8] outline-none transition focus:border-[#F0C168]"
            />
          </div>
        </div>

        {filteredEmployees.length === 0 ? (
          <div className="mt-6 rounded-xl border border-white/10 bg-[#051629] p-8 text-center text-[16px] text-[#CBD5E1]">
            No AI employee matched &ldquo;{searchQuery}&rdquo;. Try another keyword.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredEmployees.map((emp) => {
              const Icon = emp.icon;
              return (
                <article
                  key={emp.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D69A2B]/40 bg-gradient-to-b from-[#071D34] to-[#041222] shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F0C168] hover:shadow-[0_16px_38px_rgba(214,154,43,0.18)]"
                >
                  <div>
                    {/* Top Half Image Area */}
                    <div className="relative h-[220px] w-full overflow-hidden border-b border-[#D69A2B]/35 bg-[#031020]">
                      <img
                        src={emp.image}
                        alt={emp.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041222] via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="rounded-md border border-[#D69A2B]/50 bg-[#041428]/90 px-2.5 py-1 text-[16px] font-medium text-[#F0C168] backdrop-blur">
                          {emp.department}
                        </span>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D69A2B]/50 bg-[#041428]/90 text-[#F0C168] backdrop-blur">
                          <Icon size={18} />
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5">
                      <h3 className="font-serif text-[20px] font-bold leading-snug text-white group-hover:text-[#F0C168] transition-colors">
                        {emp.name}
                      </h3>

                      <p className="mt-2.5 text-[16px] font-medium leading-snug text-[#F4F5F6]">
                        {emp.description}
                      </p>

                      <p className="mt-2 line-clamp-3 text-[16px] leading-relaxed text-[#CBD5E1]">
                        {emp.extendedDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedEmployee(emp)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F0C168] to-[#D69A2B] px-4 py-3 text-[16px] font-bold text-[#07111B] shadow-[0_6px_18px_rgba(214,154,43,0.25)] transition hover:brightness-105"
                    >
                      View Details
                      <ArrowRight size={17} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* REAL BUSINESS EXAMPLES */}
      <section className="mx-auto max-w-[1440px] px-4 pb-12 sm:px-6 lg:px-10">
        <div className="rounded-2xl border border-[#D69A2B]/40 bg-[#051629] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <h2 className="font-serif text-[24px] font-bold uppercase text-white sm:text-[26px]">
              REAL BUSINESS EXAMPLES{" "}
              <span className="font-sans text-[16px] font-normal normal-case text-[#CBD5E1]">
                (Using IGBN AI Employees)
              </span>
            </h2>

            <button
              type="button"
              onClick={() => setShowAllUseCases(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D69A2B]/50 bg-[#071E36] px-4 py-2 text-[16px] font-semibold text-[#F0C168] transition hover:border-[#F0C168]"
            >
              View All Use Cases
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {businessExamples.map((example) => (
              <div
                key={example.title}
                className="overflow-hidden rounded-xl border border-[#D69A2B]/30 bg-[#071D34]"
              >
                <div className="relative h-36 w-full overflow-hidden border-b border-[#D69A2B]/25">
                  <img
                    src={example.image}
                    alt={example.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071D34] via-[#071D34]/20 to-transparent" />
                </div>

                <div className="p-4">
                  <h3 className="text-[16px] font-bold text-[#F0C168]">
                    {example.title} ({example.agent})
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {example.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-[16px] text-[#E2E8F0]">
                        <Check size={17} className="mt-1 shrink-0 text-emerald-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM 3-COLUMN: COMPLEMENTARY AI COO / PRINCIPLES / KEY BENEFITS */}
      <section className="mx-auto max-w-[1440px] px-4 pb-12 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Complementary AI COO */}
          <div className="rounded-2xl border border-[#D69A2B]/40 bg-gradient-to-b from-[#071D35] to-[#041120] p-6">
            <div className="flex items-center gap-2 text-[16px] font-bold uppercase tracking-wider text-[#F0C168]">
              <Bot size={20} />
              THE COMPLEMENTARY AI COO
            </div>
            <h2 className="mt-2 font-serif text-[22px] font-bold leading-snug text-white">
              Your AI Employees Do the Work. Your COO Manages the Workforce.
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#CBD5E1]">
              The AI COO understands your company, recommends the right AI employees, coordinates
              their work, tracks progress and keeps you updated with clear reports.
            </p>
          </div>

          {/* Your Principles */}
          <div className="rounded-2xl border border-[#D69A2B]/40 bg-[#051629] p-6">
            <p className="text-[16px] font-bold uppercase tracking-wider text-[#F0C168]">
              YOUR PRINCIPLES
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {principles.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-xl border border-white/10 bg-[#071E36] p-3.5 text-center"
                >
                  <span className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-[#D69A2B]/15 text-[#F0C168]">
                    <Icon size={18} />
                  </span>
                  <h3 className="text-[16px] font-bold leading-snug text-white">{title}</h3>
                  <p className="mt-1.5 text-[16px] leading-snug text-[#CBD5E1]">{description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Benefits */}
          <div className="rounded-2xl border border-[#D69A2B]/40 bg-[#051629] p-6">
            <p className="text-[16px] font-bold uppercase tracking-wider text-[#F0C168]">
              KEY BENEFITS FOR YOUR BUSINESS
            </p>
            <ul className="mt-4 space-y-2.5">
              {keyBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-[16px] text-[#E2E8F0]">
                  <CheckCircle2 size={18} className="mt-1 shrink-0 text-[#F0C168]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* BOTTOM CTA STRIP */}
        <div className="mt-7 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#D69A2B]/50 bg-gradient-to-r from-[#061A2F] via-[#08223D] to-[#061A2F] p-6 lg:flex-row">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-8">
            <div className="flex items-center gap-3">
              <Globe2 size={24} className="shrink-0 text-[#F0C168]" />
              <div className="text-[16px] font-semibold text-white">
                Your Company. <span className="text-[#CBD5E1]">Your Data.</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Lock size={24} className="shrink-0 text-[#F0C168]" />
              <div className="text-[16px] font-semibold text-white">
                Your Rules. <span className="text-[#CBD5E1]">Your Permissions.</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users size={24} className="shrink-0 text-[#F0C168]" />
              <div className="text-[16px] font-semibold text-white">
                Your AI Employees. <span className="text-[#CBD5E1]">Your Growth.</span>
              </div>
            </div>
          </div>

          <Link
            to="/ai-coo"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#F0C168] bg-gradient-to-r from-[#F0C168] via-[#D69A2B] to-[#C28520] px-7 py-3.5 text-[16px] font-bold text-[#07111B] shadow-[0_8px_24px_rgba(214,154,43,0.3)] transition hover:-translate-y-0.5"
          >
            Build Your AI Workforce Today
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* AI EMPLOYEE DETAIL MODAL (LARGE NEAR-FULLSCREEN VIEW) */}
      {selectedEmployee && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="emp-modal-title"
        >
          <div className="flex max-h-[92vh] w-full max-w-[1280px] flex-col overflow-hidden rounded-2xl border border-[#D69A2B]/60 bg-[#051629] shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
            {/* Modal Top Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D69A2B]/30 bg-gradient-to-r from-[#071E36] to-[#041324] px-6 py-5">
              <div className="flex items-center gap-4">
                <img
                  src={selectedEmployee.image}
                  alt={selectedEmployee.name}
                  className="h-20 w-20 rounded-xl border-2 border-[#F0C168]/80 object-cover object-top shadow-lg"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-md border border-[#D69A2B]/50 bg-[#D69A2B]/15 px-3 py-1 text-[16px] font-semibold text-[#F0C168]">
                      {selectedEmployee.department}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-[16px] font-semibold text-emerald-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      Available 24/7 under AI COO
                    </span>
                  </div>
                  <h3
                    id="emp-modal-title"
                    className="mt-1.5 font-serif text-[26px] font-bold text-white sm:text-[30px]"
                  >
                    {selectedEmployee.name}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedEmployee(null)}
                aria-label="Close modal"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#08223D] px-4 py-2.5 text-[16px] font-semibold text-[#E2E8F0] transition hover:border-[#F0C168] hover:text-white"
              >
                <X size={20} />
                Close
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Role Overview + KPI Highlights */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]">
                <div className="rounded-2xl border border-[#D69A2B]/35 bg-[#071D34]/80 p-5">
                  <p className="text-[16px] font-bold uppercase tracking-wider text-[#F0C168]">
                    Role Overview
                  </p>
                  <p className="mt-2 text-[16px] font-semibold text-white">
                    {selectedEmployee.description}
                  </p>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-[#CBD5E1]">
                    {selectedEmployee.extendedDescription}
                  </p>
                </div>

                {/* Expected Business Impact / KPIs */}
                <div className="rounded-2xl border border-[#D69A2B]/35 bg-[#041120] p-5">
                  <p className="text-[16px] font-bold uppercase tracking-wider text-[#F0C168]">
                    Expected Business Impact
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                    {selectedEmployee.kpis.map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-xl border border-white/10 bg-[#071D34] p-3.5 text-center"
                      >
                        <div className="font-serif text-[20px] font-bold text-[#F0C168]">
                          {kpi.value}
                        </div>
                        <div className="mt-1 text-[16px] text-[#CBD5E1]">{kpi.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Responsibilities & How It Works Day-to-Day */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#041120] p-5">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <CheckCircle2 size={20} className="text-[#F0C168]" />
                    <h4 className="font-serif text-[20px] font-bold text-white">
                      Key Responsibilities & Capabilities
                    </h4>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {selectedEmployee.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-3 text-[16px] text-[#E2E8F0]">
                        <Check size={18} className="mt-1 shrink-0 text-emerald-400" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#041120] p-5">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <Workflow size={20} className="text-[#F0C168]" />
                    <h4 className="font-serif text-[20px] font-bold text-white">
                      Automated Daily Workflow
                    </h4>
                  </div>
                  <ol className="mt-4 space-y-3">
                    {selectedEmployee.workflows.map((step, idx) => (
                      <li key={step} className="flex items-start gap-3 text-[16px] text-[#E2E8F0]">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D69A2B]/60 bg-[#D69A2B]/15 text-[16px] font-bold text-[#F0C168]">
                          {idx + 1}
                        </span>
                        <span className="pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Connected Tools + Governance & Approval Control */}
              {/* <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#071D34]/60 p-5">
                  <div className="flex items-center gap-2">
                    <Settings2 size={20} className="text-[#F0C168]" />
                    <h4 className="font-serif text-[20px] font-bold text-white">
                      Connected Business Tools
                    </h4>
                  </div>
                  <p className="mt-1.5 text-[16px] text-[#CBD5E1]">
                    Works seamlessly with your existing systems using secure authorization:
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2.5">
                    {selectedEmployee.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-[#D69A2B]/40 bg-[#041428] px-3.5 py-2 text-[16px] font-semibold text-white"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#D69A2B]/40 bg-[#071D34]/60 p-5">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={20} className="text-[#F0C168]" />
                    <h4 className="font-serif text-[20px] font-bold text-white">
                      Permissions & Approval Control
                    </h4>
                  </div>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-[#E2E8F0]">
                    {selectedEmployee.approvalRule}
                  </p>
                  <p className="mt-2 text-[16px] text-[#CBD5E1]">
                    Managed directly under your <strong className="text-[#F0C168]">AI COO</strong>{" "}
                    with full audit logs and pause/edit control anytime.
                  </p>
                </div>
              </div> */}
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D69A2B]/30 bg-[#041324] px-6 py-4">
              <p className="text-[16px] text-[#CBD5E1]">
                Ready to add <strong className="text-white">{selectedEmployee.name}</strong> to your
                digital workforce?
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedEmployee(null)}
                  className="rounded-xl border border-white/20 px-5 py-2.5 text-[16px] font-semibold text-white transition hover:bg-white/10"
                >
                  Close
                </button>
                <Link
                  to="/ai-coo"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#F0C168] bg-gradient-to-r from-[#F0C168] to-[#D69A2B] px-6 py-2.5 text-[16px] font-bold text-[#07111B] shadow-[0_8px_24px_rgba(214,154,43,0.3)] transition hover:brightness-105"
                >
                  Explore & Hire in AI COO
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ALL USE CASES MODAL */}
      {showAllUseCases && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="use-cases-modal-title"
        >
          <div className="max-h-[85vh] w-full max-w-[760px] overflow-y-auto rounded-2xl border border-[#D69A2B]/60 bg-[#06182C] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles size={22} className="text-[#F0C168]" />
                <h3 id="use-cases-modal-title" className="font-serif text-[24px] font-bold text-white">
                  IGBN AI Workforce Use Cases
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAllUseCases(false)}
                aria-label="Close modal"
                className="rounded-lg border border-white/15 p-2 text-[#CBD5E1] hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                ...businessExamples,
                {
                  title: "Example 4: Order & Dispatch Tracking",
                  agent: "AI Order & Logistics Manager",
                  points: [
                    "Monitors confirmed orders and dispatch readiness",
                    "Tracks cargo movement and flags delays early",
                    "Sends automated status updates to buyers",
                  ],
                },
                {
                  title: "Example 5: Contract & Compliance Review",
                  agent: "AI Contract Agent",
                  points: [
                    "Checks payment & delivery clauses before signing",
                    "Prepares standardized NDA and buyer agreements",
                    "Tracks renewal alerts across active contracts",
                  ],
                },
                {
                  title: "Example 6: Daily MIS & KPI Dashboards",
                  agent: "AI MIS Reporting Manager",
                  points: [
                    "Consolidates sales, operations, and stock reports",
                    "Delivers executive daily summaries via AI COO",
                    "Highlights departmental performance trends",
                  ],
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#D69A2B]/35 bg-[#041120] p-4"
                >
                  <h4 className="text-[16px] font-bold text-[#F0C168]">{item.title}</h4>
                  <p className="mt-0.5 text-[16px] text-[#94A3B8]">{item.agent}</p>
                  <ul className="mt-3 space-y-1.5">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-[16px] text-[#E2E8F0]">
                        <Check size={16} className="mt-1 shrink-0 text-emerald-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAllUseCases(false)}
                className="rounded-lg border border-white/20 px-4 py-2.5 text-[16px] font-semibold text-white hover:bg-white/10"
              >
                Close
              </button>
              <Link
                to="/ai-coo"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#F0C168] to-[#D69A2B] px-5 py-2.5 text-[16px] font-bold text-[#07111B]"
              >
                Start With Your AI COO
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
