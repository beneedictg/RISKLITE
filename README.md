# RiskLite™ - Professional Cyber Risk Assessment Tool

**A SimpleRisk-inspired web-based risk assessment platform** built for cybersecurity risk management, compliance, and governance.

---

## 🎯 Overview

RiskLite is a comprehensive risk management application that enables organizations to identify, assess, and mitigate cyber risks using industry-standard frameworks. Inspired by SimpleRisk's professional features, this tool provides an intuitive workflow for creating risk assessments with framework mappings to ISO 27001, NIST CSF 2.0, and CIS Controls.

---

## ✨ Key Features

### 📊 **Risk Management Workflow**
- Create and manage multiple assessment scopes (assets, systems, processes, projects)
- Add, edit, and delete risks with comprehensive details
- Four-step wizard for guided risk assessment
- Risk status tracking (Open, In Progress, Closed, Risk Accepted)
- Treatment planning (Mitigate, Accept, Transfer, Avoid)

### 🎨 **Dashboard & Visualization**
- Real-time dashboard statistics (Total Risks, Open Risks, Critical/High/Medium/Low counts)
- Interactive 5×5 risk heat map showing inherent risk scores
- Visual residual risk plotting on matrix
- Risk categorization (Cybersecurity, Operational, Financial, Compliance, etc.)

### 📚 **Comprehensive Catalogues**
- **30 predefined threats** organized by category:
  - Social Engineering, Malware, Third Party, Configuration
  - Access, Availability, Application, Vulnerability, etc.
- **23 security controls** with effectiveness ratings:
  - MFA, Patch Management, Encryption, DLP, EDR, WAF, IDS/IPS, etc.
  - Each control includes effectiveness percentage and description

### 🗺️ **Framework Mappings**
All controls mapped to:
- **NIST CSF 2.0** subcategories (PR.AC-06, PR.DS-01, DE.CM-01, etc.)
- **ISO 27001:2022** controls (5.15, 8.5, 8.24, etc.)
- **CIS Controls** v8 (CIS 6.3, CIS 7.1, CIS 14.1, etc.)

### 📈 **Risk Scoring & Calculation**
- **Likelihood × Impact methodology** (1-5 scale each)
- **Inherent Risk** calculation (before controls)
- **Residual Risk** calculation using control effectiveness
- Automatic risk reduction percentage
- Four risk levels: Critical (17+), High (10-16), Medium (5-9), Low (1-4)

### 📄 **Export Capabilities**
- **CSV Export**: Full risk register with all fields
- **PDF Report**: Executive summary + detailed risk register
  - Dashboard statistics
  - Risk breakdown by severity
  - Average inherent/residual risk scores
  - Professional formatting with headers/footers

### 💾 **Data Persistence**
- Browser localStorage for offline capability
- Multiple assessment support
- Risk history tracking with submission dates
- Auto-save on all changes

---

## 🚀 Quick Start

### Running the Application
1. **Option A - Live Server (Recommended)**:
   ```bash
   # Using VS Code Live Server extension
   # Right-click index.html → "Open with Live Server"
   ```

2. **Option B - Python HTTP Server**:
   ```bash
   python3 -m http.server 8000
   # Open http://localhost:8000
   ```

3. **Option C - Any Static File Server**

### Login Credentials

The application now includes **basic authentication** with three predefined user accounts:

| Username | Password | Role | Permissions |
|----------|----------|------|-------------|
| **admin** | admin123 | Admin | Full access - Create, Edit, Delete, Export, View |
| **assessor** | assessor123 | Assessor | View and Export only |
| **viewer** | viewer123 | Viewer | View only (read-only access) |

### Role-Based Access Control (RBAC)

**Admin Role:**
- ✅ Create new assessments and risks
- ✅ Edit existing risks
- ✅ Delete assessments and risks
- ✅ Export to CSV and PDF
- ✅ View all data

**Assessor Role:**
- ❌ Cannot create or edit
- ❌ Cannot delete
- ✅ Export to CSV and PDF
- ✅ View all data

**Viewer Role:**
- ❌ Cannot create, edit, or delete
- ❌ Cannot export
- ✅ View all data only

**Note:** All data is stored locally in browser localStorage and shared between users on the same browser.

---

## 📖 User Guide

### Creating an Assessment
1. Click **"New Assessment"** button
2. Enter scope (e.g., "Cloud Banking Application", "HR System")
3. Assessment appears in sidebar

### Adding a Risk
1. Select an assessment from sidebar
2. Click **"+ Add Risk"** button
3. Complete 4-step wizard:
   - **Step 1**: Select threat, category, and mitigating control
   - **Step 2**: Rate likelihood (1-5) and impact (1-5)
   - **Step 3**: Set status, treatment, owner, due date, notes
   - **Step 4**: Review summary and save

### Editing & Deleting Risks
- Click **"Edit"** button on any risk to modify
- Click **"Delete"** button to remove (with confirmation)
- All changes auto-save to localStorage

### Exporting Reports
- **CSV**: Click "📊 Export CSV" for spreadsheet-compatible data
- **PDF**: Click "📄 Export PDF Report" for executive presentation

---

## 🏗️ Architecture

### Technology Stack
- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **Styling**: Custom CSS with CSS Variables, Inter font family
- **Libraries**:
  - jsPDF 2.5.1 + AutoTable 3.8.2 (PDF generation)
  - SheetJS xlsx 0.20.3 (CSV/Excel export)
- **Storage**: Browser localStorage

### File Structure
```
RiskLite/
├── index.html          # Main application structure
├── styles.css          # Complete styling (dashboard, cards, matrix, modals)
├── main.js             # Core app logic, data loading, matrix rendering
├── assessments.js      # Assessment CRUD operations
├── risks.js            # Risk table rendering and operations
├── wizard.js           # 4-step risk creation/editing wizard
├── mappings.js         # Threat catalogue + control library
├── export.js           # CSV and PDF export functions
└── README.md           # This file
```

### Data Model
```javascript
{
  assessments: [
    {
      id: "ass-001",
      scope: "Cloud Banking Application",
      risks: [
        {
          id: "R-001",
          threat: "Ransomware Attack",
          threatId: "T002",
          category: "Cybersecurity",
          control: "Backup",
          likelihood: 4,
          impact: 5,
          inherent: 20,
          residual: 12,
          status: "Open",
          treatment: "Mitigate",
          owner: "IT Security Team",
          dueDate: "2025-03-15",
          notes: "Implement 3-2-1 backup strategy",
          csfMappings: ["RC.RP-01", "RC.IM-01"],
          iso27001: ["8.13", "5.29"],
          cisControls: ["CIS 11.1", "CIS 11.3"],
          submissionDate: "2025-02-15"
        }
      ]
    }
  ],
  currentId: "ass-001"
}
```

---

## 🔐 Security Considerations

### Current Implementation
- **Basic authentication**: Three predefined user accounts (admin, assessor, viewer)
- **Role-Based Access Control (RBAC)**: Three permission levels
- **Session management**: Uses browser sessionStorage
- **Client-side only**: No backend, all data stays in browser
- **localStorage**: Data persists locally, shared between all users on same browser
- **No encryption**: Passwords and data stored in plain text in code
- **No password reset**: Demo accounts only

### Security Limitations
⚠️ **This is a demo/educational implementation. NOT production-ready:**
- Passwords are hardcoded in JavaScript (visible to anyone)
- No password hashing (bcrypt/Argon2)
- No protection against XSS or CSRF attacks
- localStorage data is accessible via browser DevTools
- No audit logging of user actions
- Session doesn't expire (persists until logout)

### Production Recommendations
1. **Backend Integration**:
   - RESTful API with Express.js/Django/FastAPI
   - PostgreSQL/MySQL database
   - JWT authentication
   
2. **Security Enhancements**:
   - Role-based access control (RBAC)
   - User authentication with bcrypt/Argon2
   - HTTPS enforcement
   - CSRF protection
   - Input sanitization
   - Audit logging
   
3. **Data Protection**:
   - Encrypt sensitive data at rest
   - Implement backup strategy
   - Add data retention policies

---

## 🆚 Comparison with Similar Tools

### vs. **SimpleRisk** (Primary Inspiration)
**Similarities:**
- Risk likelihood × impact methodology
- 5×5 risk matrix visualization
- Framework mappings (ISO 27001, NIST CSF)
- Treatment planning workflow
- CSV/PDF export functionality
- Dashboard statistics

**Differences:**
- SimpleRisk: Enterprise features (workflow, approvals, integrations)
- RiskLite: Lightweight, browser-based, no server required
- SimpleRisk: Database-backed with user management
- RiskLite: localStorage-based, single-user prototype

### vs. **Eramba**
- Eramba focuses on full GRC suite (compliance, policies, incidents)
- RiskLite focuses specifically on risk assessment workflow
- Both support ISO 27001 and SOC2 frameworks

### vs. **Secureframe**
- Secureframe is AI-powered SaaS platform
- RiskLite is self-contained educational tool
- Both provide risk libraries and framework mappings

---

## 🎓 Educational Value

### Learning Objectives
- Understanding **Likelihood × Impact** risk scoring
- Framework mapping (ISO 27001, NIST CSF, CIS)
- Risk treatment strategies
- Residual risk calculation
- Risk matrix interpretation

### Use Cases
- **Students**: Learn cyber risk management concepts
- **SMEs**: Conduct basic risk assessments without enterprise tools
- **Prototyping**: Demonstrate risk management workflows
- **Training**: Teach risk assessment methodology

---

## 🚧 Known Limitations

1. **Single-user only**: No multi-user collaboration
2. **Browser-dependent**: Data lost if cache cleared
3. **Limited scale**: Not optimized for 100+ risks
4. **No search/filter**: Table lacks sorting/filtering capabilities
5. **Basic export**: No Excel formatting or chart embedding in PDFs
6. **Static controls**: Cannot add custom threats/controls without code changes
7. **No workflow**: No risk review/approval process

---

## 🔮 Future Enhancements

### Phase 2 (v2.0)
- [ ] Backend API with Express.js + PostgreSQL
- [ ] User authentication and role-based access
- [ ] Multi-user collaboration with real-time updates
- [ ] Risk review workflow with approvals
- [ ] Advanced filtering and search
- [ ] Custom threat/control creation
- [ ] Risk trending over time
- [ ] Email notifications for due dates

### Phase 3 (v3.0)
- [ ] AI risk scoring suggestions
- [ ] Threat intelligence feeds integration
- [ ] Monte Carlo simulation for risk quantification
- [ ] NIST RMF integration
- [ ] FAIR analysis support
- [ ] Mobile app (iOS/Android)
- [ ] API for third-party integrations

---

## 🤝 Contributing

This is an educational project. Contributions welcome:
- Bug fixes and improvements
- Additional threat/control mappings
- Framework support (e.g., PCI-DSS, HIPAA)
- UI/UX enhancements
- Documentation improvements

---

## 📜 License

MIT License - Free for educational and commercial use.

---

## 🙏 Acknowledgments

Inspired by:
- **SimpleRisk** - Open-source GRC platform
- **NIST Cybersecurity Framework 2.0**
- **ISO/IEC 27001:2022**
- **CIS Controls v8**
- **ComplianceForge** risk catalogues

---

## 📞 Support

For questions or issues:
1. Check this README
2. Review code comments
3. Open a GitHub issue (if applicable)

---

**Built with ❤️ for the cybersecurity community**

*RiskLite™ - Making risk management accessible to everyone*
