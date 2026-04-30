// Comprehensive threat catalogue (like SimpleRisk)
const threatCatalogue = [
  { id: "T001", name: "AI-Enhanced Phishing", category: "Social Engineering", description: "Sophisticated phishing using AI-generated content" },
  { id: "T002", name: "Ransomware Attack", category: "Malware", description: "Encryption of systems and data for ransom" },
  { id: "T003", name: "Supply Chain Compromise", category: "Third Party", description: "Malicious code in software/hardware supply chain" },
  { id: "T004", name: "Cloud Misconfiguration", category: "Configuration", description: "Insecure cloud resource settings" },
  { id: "T005", name: "Insider Threat - Malicious", category: "Insider", description: "Intentional harm by authorized users" },
  { id: "T006", name: "Insider Threat - Negligent", category: "Insider", description: "Unintentional security incidents by staff" },
  { id: "T007", name: "Credential Compromise", category: "Access", description: "Stolen or compromised user credentials" },
  { id: "T008", name: "DDoS Attack", category: "Availability", description: "Distributed denial of service attack" },
  { id: "T009", name: "SQL Injection", category: "Application", description: "Database exploitation via malicious SQL" },
  { id: "T010", name: "Cross-Site Scripting (XSS)", category: "Application", description: "Injection of malicious scripts in web pages" },
  { id: "T011", name: "Zero-Day Exploit", category: "Vulnerability", description: "Attack on unknown vulnerability" },
  { id: "T012", name: "Data Exfiltration", category: "Data Loss", description: "Unauthorized data theft or leakage" },
  { id: "T013", name: "Business Email Compromise", category: "Social Engineering", description: "CEO fraud or invoice manipulation" },
  { id: "T014", name: "API Abuse", category: "Application", description: "Exploitation of API vulnerabilities" },
  { id: "T015", name: "Cryptojacking", category: "Malware", description: "Unauthorized cryptocurrency mining" },
  { id: "T016", name: "Man-in-the-Middle Attack", category: "Network", description: "Interception of communications" },
  { id: "T017", name: "Physical Security Breach", category: "Physical", description: "Unauthorized physical access" },
  { id: "T018", name: "IoT Device Compromise", category: "IoT", description: "Exploitation of insecure IoT devices" },
  { id: "T019", name: "Regulatory Non-Compliance", category: "Compliance", description: "Failure to meet regulatory requirements" },
  { id: "T020", name: "Data Center Outage", category: "Infrastructure", description: "Critical infrastructure failure" },
  { id: "T021", name: "Third-Party Vendor Breach", category: "Third Party", description: "Security incident via vendor" },
  { id: "T022", name: "Privilege Escalation", category: "Access", description: "Unauthorized elevation of privileges" },
  { id: "T023", name: "Shadow IT", category: "Governance", description: "Unapproved technology usage" },
  { id: "T024", name: "Data Privacy Violation", category: "Privacy", description: "Breach of privacy regulations (GDPR, etc.)" },
  { id: "T025", name: "Watering Hole Attack", category: "Social Engineering", description: "Compromise of frequently visited websites" },
  { id: "T026", name: "DNS Hijacking", category: "Network", description: "Redirection of DNS queries" },
  { id: "T027", name: "Firmware Backdoor", category: "Malware", description: "Malicious code in device firmware" },
  { id: "T028", name: "Password Spraying", category: "Access", description: "Credential attack using common passwords" },
  { id: "T029", name: "Session Hijacking", category: "Application", description: "Theft of user session tokens" },
  { id: "T030", name: "Deepfake Social Engineering", category: "Social Engineering", description: "AI-generated impersonation attacks" }
];

// Comprehensive control library (like SimpleRisk)
const controlLibrary = {
  "None": {
    name: "No Specific Control",
    csf: [],
    iso27001: [],
    cisControls: [],
    effectiveness: 0,
    description: "Inherent risk only - no mitigating controls"
  },
  "MFA": {
    name: "Multi-Factor Authentication",
    csf: ["PR.AC-06", "PR.AC-01", "GV.RR-03"],
    iso27001: ["5.15", "5.16", "8.5"],
    cisControls: ["CIS 6.3", "CIS 6.5"],
    effectiveness: 0.65,
    description: "Require multiple authentication factors"
  },
  "PatchMgmt": {
    name: "Vulnerability & Patch Management",
    csf: ["PR.IP-12", "ID.RA-05", "PR.IP-01"],
    iso27001: ["8.8", "8.9", "5.23"],
    cisControls: ["CIS 7.1", "CIS 7.2", "CIS 7.3"],
    effectiveness: 0.60,
    description: "Regular patching and vulnerability scanning"
  },
  "Awareness": {
    name: "Security Awareness & Training",
    csf: ["PR.AT-01", "GV.OV-03", "PR.AT-02"],
    iso27001: ["6.3", "5.7"],
    cisControls: ["CIS 14.1", "CIS 14.2"],
    effectiveness: 0.45,
    description: "Regular security training for all staff"
  },
  "AccessControl": {
    name: "Access Control & Least Privilege",
    csf: ["PR.AC-01", "PR.AC-04", "PR.AC-05"],
    iso27001: ["5.15", "5.18", "8.2", "8.3"],
    cisControls: ["CIS 5.1", "CIS 5.2", "CIS 5.4"],
    effectiveness: 0.55,
    description: "Role-based access and principle of least privilege"
  },
  "Encryption": {
    name: "Data Encryption (At Rest & In Transit)",
    csf: ["PR.DS-01", "PR.DS-05", "PR.DS-10"],
    iso27001: ["8.24", "8.26"],
    cisControls: ["CIS 3.11", "CIS 3.10"],
    effectiveness: 0.70,
    description: "Encrypt sensitive data at rest and in transit"
  },
  "DLP": {
    name: "Data Loss Prevention",
    csf: ["PR.DS-04", "DE.AE-03", "PR.DS-02"],
    iso27001: ["8.12", "8.13"],
    cisControls: ["CIS 3.3", "CIS 13.6"],
    effectiveness: 0.50,
    description: "Monitor and prevent unauthorized data transfers"
  },
  "Monitoring": {
    name: "Continuous Monitoring & SIEM",
    csf: ["DE.CM-01", "DE.CM-07", "DE.AE-01"],
    iso27001: ["8.15", "8.16"],
    cisControls: ["CIS 8.1", "CIS 8.2", "CIS 13.1"],
    effectiveness: 0.55,
    description: "24/7 security monitoring and logging"
  },
  "Backup": {
    name: "Secure Backups & Disaster Recovery",
    csf: ["RC.RP-01", "RC.IM-01", "PR.IP-04"],
    iso27001: ["8.13", "5.29", "8.14"],
    cisControls: ["CIS 11.1", "CIS 11.3"],
    effectiveness: 0.40,
    description: "Regular backups with tested recovery procedures"
  },
  "WAF": {
    name: "Web Application Firewall",
    csf: ["PR.PT-04", "DE.CM-04"],
    iso27001: ["8.20", "8.22"],
    cisControls: ["CIS 13.5"],
    effectiveness: 0.60,
    description: "Filter and monitor HTTP/HTTPS traffic"
  },
  "IDS_IPS": {
    name: "Intrusion Detection/Prevention System",
    csf: ["DE.CM-01", "DE.AE-02", "RS.AN-01"],
    iso27001: ["8.20", "8.21"],
    cisControls: ["CIS 13.2"],
    effectiveness: 0.55,
    description: "Detect and prevent malicious network activity"
  },
  "EDR": {
    name: "Endpoint Detection & Response",
    csf: ["DE.CM-04", "DE.AE-02", "RS.AN-02"],
    iso27001: ["8.7", "8.8"],
    cisControls: ["CIS 10.1", "CIS 10.7"],
    effectiveness: 0.65,
    description: "Advanced endpoint threat detection and response"
  },
  "NGFW": {
    name: "Next-Gen Firewall",
    csf: ["PR.AC-05", "PR.PT-04"],
    iso27001: ["8.20", "8.22"],
    cisControls: ["CIS 13.3"],
    effectiveness: 0.55,
    description: "Advanced firewall with deep packet inspection"
  },
  "IAM": {
    name: "Identity & Access Management",
    csf: ["PR.AC-01", "PR.AC-06", "PR.AC-07"],
    iso27001: ["5.15", "5.16", "5.17", "8.2"],
    cisControls: ["CIS 5.1", "CIS 6.1", "CIS 6.2"],
    effectiveness: 0.60,
    description: "Centralized identity and access management"
  },
  "NetworkSeg": {
    name: "Network Segmentation",
    csf: ["PR.AC-05", "PR.PT-04"],
    iso27001: ["8.20", "8.21"],
    cisControls: ["CIS 12.1", "CIS 12.2"],
    effectiveness: 0.50,
    description: "Isolate network segments to contain threats"
  },
  "CASB": {
    name: "Cloud Access Security Broker",
    csf: ["PR.AC-05", "PR.DS-02"],
    iso27001: ["8.26"],
    cisControls: ["CIS 13.7"],
    effectiveness: 0.55,
    description: "Monitor and control cloud application usage"
  },
  "VulnScan": {
    name: "Regular Vulnerability Scanning",
    csf: ["ID.RA-01", "ID.RA-05", "DE.CM-08"],
    iso27001: ["8.8", "5.23"],
    cisControls: ["CIS 7.4", "CIS 7.5"],
    effectiveness: 0.45,
    description: "Automated vulnerability assessment"
  },
  "PenTest": {
    name: "Penetration Testing",
    csf: ["ID.RA-05", "DE.DP-03"],
    iso27001: ["5.23", "8.8"],
    cisControls: ["CIS 18.1"],
    effectiveness: 0.50,
    description: "Regular penetration testing by security experts"
  },
  "IncidentResp": {
    name: "Incident Response Plan",
    csf: ["RS.RP-01", "RS.CO-01", "RS.AN-01"],
    iso27001: ["5.24", "5.25", "5.26"],
    cisControls: ["CIS 17.1", "CIS 17.2"],
    effectiveness: 0.35,
    description: "Documented incident response procedures"
  },
  "SecDev": {
    name: "Secure Development Lifecycle",
    csf: ["PR.IP-02", "ID.SC-02"],
    iso27001: ["8.25", "8.27", "8.28"],
    cisControls: ["CIS 16.1", "CIS 16.2"],
    effectiveness: 0.60,
    description: "Security integrated into SDLC"
  },
  "ThirdParty": {
    name: "Third-Party Risk Management",
    csf: ["ID.SC-03", "ID.SC-04", "GV.SC-01"],
    iso27001: ["5.19", "5.20", "5.21"],
    cisControls: ["CIS 15.1", "CIS 15.2"],
    effectiveness: 0.45,
    description: "Vendor security assessment and monitoring"
  },
  "PhysSec": {
    name: "Physical Security Controls",
    csf: ["PR.PT-02"],
    iso27001: ["7.1", "7.2", "7.3", "7.4"],
    cisControls: ["CIS 2.7"],
    effectiveness: 0.50,
    description: "Physical access controls and monitoring"
  },
  "EmailSec": {
    name: "Email Security Gateway",
    csf: ["PR.PT-04", "DE.CM-04"],
    iso27001: ["5.7", "8.5"],
    cisControls: ["CIS 9.5", "CIS 9.6"],
    effectiveness: 0.55,
    description: "Advanced email filtering and sandboxing"
  }
};

// Risk categories for classification
const riskCategories = [
  "Cybersecurity",
  "Operational",
  "Financial",
  "Compliance",
  "Strategic",
  "Reputational",
  "Third Party",
  "Privacy"
];

// Risk status options (like SimpleRisk)
const riskStatuses = [
  "Open",
  "In Progress",
  "Closed",
  "Risk Accepted"
];

// Impact types (like SimpleRisk's impact categories)
const impactTypes = {
  financial: "Financial Loss ($)",
  operational: "Operational Disruption",
  reputational: "Reputational Damage",
  legal: "Legal/Regulatory",
  safety: "Health & Safety"
};

function getControlMapping(key) {
  return controlLibrary[key] || controlLibrary["None"];
}

function getThreatById(id) {
  return threatCatalogue.find(t => t.id === id);
}

function getThreatsByCategory(category) {
  return threatCatalogue.filter(t => t.category === category);
}

function getUniqueThreatCategories() {
  return [...new Set(threatCatalogue.map(t => t.category))].sort();
}