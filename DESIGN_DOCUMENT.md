# RiskLite™ - System Design Documentation

## 📐 Design Overview

RiskLite is a client-side web application designed for lightweight cyber risk assessment following industry-standard methodologies (ISO 31000, NIST, SimpleRisk).

**Design Philosophy:**
- **Simplicity First** - Minimal learning curve
- **Standards-Based** - Industry frameworks (ISO 27001, NIST CSF, CIS)
- **User-Centric** - Intuitive workflow with guided wizards
- **Lightweight** - No server required, browser-based storage
- **Professional** - Enterprise-grade UI/UX

---

## 🏗️ System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    BROWSER (Client-Side)                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Presentation │  │   Business   │  │     Data     │     │
│  │    Layer     │  │    Logic     │  │    Layer     │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│         │                  │                  │            │
│         │                  │                  │            │
│  ┌──────▼──────┐  ┌────────▼────────┐  ┌─────▼──────┐     │
│  │   HTML/CSS  │  │   JavaScript    │  │ localStorage│     │
│  │   (Views)   │  │   (Controllers) │  │  (Storage)  │     │
│  └─────────────┘  └─────────────────┘  └────────────┘     │
│                                                             │
└─────────────────────────────────────────────────────────────┘

External Libraries:
├─ jsPDF + AutoTable (PDF Generation)
├─ SheetJS/xlsx (CSV/Excel Export)
└─ Google Fonts (Inter Typography)
```

---

### Component Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    RiskLite Application                 │
└─────────────────────────────────────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌──────────────┐  ┌───────────────┐  ┌──────────────┐
│Authentication│  │  Assessment   │  │     Risk     │
│   Module     │  │   Management  │  │  Management  │
│  (main.js)   │  │(assessments.js)│  │  (risks.js)  │
└──────────────┘  └───────────────┘  └──────────────┘
        │                  │                  │
        │                  │                  │
        ▼                  ▼                  ▼
┌──────────────┐  ┌───────────────┐  ┌──────────────┐
│     RBAC     │  │  Risk Wizard  │  │   Export     │
│   System     │  │  (wizard.js)  │  │ (export.js)  │
└──────────────┘  └───────────────┘  └──────────────┘
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
                           ▼
                  ┌───────────────┐
                  │   Mappings    │
                  │ (mappings.js) │
                  │  - Threats    │
                  │  - Controls   │
                  │  - Frameworks │
                  └───────────────┘
```

---

## 📂 File Structure & Responsibilities

```
RiskLite/
│
├── index.html                    # Main application shell
│   ├── Login screen structure
│   ├── Header with user info
│   ├── Sidebar for assessments
│   ├── Main content area
│   ├── Risk table structure
│   └── Wizard modal container
│
├── styles.css                    # Complete styling
│   ├── CSS Variables (colors, spacing)
│   ├── Layout (grid, flex)
│   ├── Components (buttons, cards, tables)
│   ├── Typography
│   ├── Status badges
│   └── Responsive design
│
├── main.js                       # Core application logic
│   ├── Authentication system
│   ├── User management (RBAC)
│   ├── Data loading/saving
│   ├── Dashboard statistics
│   ├── Risk matrix rendering
│   └── Session management
│
├── assessments.js                # Assessment CRUD
│   ├── Create assessment
│   ├── List assessments
│   ├── Delete assessment
│   ├── Load current assessment
│   └── Risk count display
│
├── risks.js                      # Risk management
│   ├── Render risk table
│   ├── Edit risk
│   ├── Delete risk
│   └── Permission checks
│
├── wizard.js                     # 4-step risk wizard
│   ├── Step 1: Threat & Control
│   ├── Step 2: Scoring (L × I)
│   ├── Step 3: Treatment & Details
│   ├── Step 4: Summary & Save
│   └── Risk calculations
│
├── mappings.js                   # Data catalogues
│   ├── Threat catalogue (30 threats)
│   ├── Control library (23 controls)
│   ├── Framework mappings (NIST, ISO, CIS)
│   ├── Risk categories
│   └── Helper functions
│
├── export.js                     # Export functionality
│   ├── CSV export
│   ├── PDF export (landscape)
│   └── Permission checks
│
└── README.md                     # Documentation
```

---

## 🗄️ Data Model

### Primary Data Structure

```javascript
{
  assessments: [
    {
      id: "ass-XXXXXXXX",           // Unique ID (timestamp-based)
      scope: "String",               // Assessment name/description
      risks: [
        {
          id: "R-001",               // Sequential risk ID
          threat: "String",          // Threat name
          threatId: "T001",          // Threat catalogue ID
          category: "String",        // Risk category
          control: "String",         // Control key (e.g., "MFA")
          likelihood: 1-5,           // User-selected
          impact: 1-5,               // User-selected
          inherent: 1-25,            // Calculated: L × I
          residual: 1-25,            // Calculated: Inherent × (1 - Effectiveness)
          status: "String",          // Open | In Progress | Closed | Risk Accepted
          treatment: "String",       // Mitigate | Accept | Transfer | Avoid
          owner: "String",           // Responsible person/team
          dueDate: "YYYY-MM-DD",     // ISO date string
          notes: "String",           // Long text
          csfMappings: ["Array"],    // NIST CSF subcategories
          iso27001: ["Array"],       // ISO 27001 controls
          cisControls: ["Array"],    // CIS Controls
          submissionDate: "YYYY-MM-DD" // Creation date
        }
      ]
    }
  ],
  currentId: "ass-XXXXXXXX"        // Active assessment ID
}
```

### Storage Strategy

**Location:** Browser `localStorage`
**Key:** `risklite_data_v3`
**Format:** JSON string

```javascript
// Save operation
localStorage.setItem('risklite_data_v3', JSON.stringify(data));

// Load operation
const data = JSON.parse(localStorage.getItem('risklite_data_v3'));
```

**Session Data:**
```javascript
// Stored in sessionStorage (cleared on tab close)
sessionStorage.setItem('currentUser', JSON.stringify(userObject));
```

---

## 🔐 Authentication & Authorization

### User Model

```javascript
const USERS = {
  'admin': {
    username: 'admin',
    password: 'admin123',        // Plain text (demo only!)
    role: 'Admin',
    fullName: 'Administrator'
  },
  'assessor': {
    username: 'assessor',
    password: 'assessor123',
    role: 'Assessor',
    fullName: 'Risk Assessor'
  },
  'viewer': {
    username: 'viewer',
    password: 'viewer123',
    role: 'Viewer',
    fullName: 'Risk Viewer'
  }
};
```

### Permission Model

```javascript
const PERMISSIONS = {
  'Admin': {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canExport: true,
    canView: true
  },
  'Assessor': {
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canExport: true,   // Only export
    canView: true
  },
  'Viewer': {
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canExport: false,
    canView: true      // Read-only
  }
};
```

### Authentication Flow

```
┌─────────────┐
│ User visits │
│  index.html │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│ Check session   │
│ storage for     │
│ currentUser     │
└──────┬──────────┘
       │
       ├─ Found ──────► Load app with user context
       │
       └─ Not Found ─► Show login screen
                       │
                       ▼
              ┌────────────────┐
              │ User enters    │
              │ credentials    │
              └────────┬───────┘
                       │
                       ▼
              ┌────────────────┐
              │ Validate in    │
              │ USERS object   │
              └────────┬───────┘
                       │
          ┌────────────┴────────────┐
          │                         │
          ▼                         ▼
    ✅ Valid                   ❌ Invalid
    │                         │
    ├─ Store in session       └─ Show error
    ├─ Load permissions
    ├─ Hide login screen
    ├─ Show app
    └─ Apply RBAC
```

---

## 🎨 UI/UX Design

### Design System

#### Color Palette
```css
:root {
  /* Primary Colors */
  --primary: #0052cc;        /* Main blue */
  --primary-dark: #003d99;   /* Hover state */
  
  /* Neutral Colors */
  --gray-100: #f7f9fc;       /* Backgrounds */
  --gray-200: #ebedf2;       /* Borders */
  --gray-300: #d1d5db;       /* Dividers */
  --gray-600: #4b5563;       /* Secondary text */
  --gray-800: #1f2937;       /* Primary text */
  
  /* Status Colors */
  --green: #10b981;          /* Low risk */
  --yellow: #f59e0b;         /* Medium risk */
  --red: #ef4444;            /* High risk */
  --critical: #991b1b;       /* Critical risk */
}
```

#### Typography
```css
Font Family: 'Inter', system-ui, sans-serif
Font Weights: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

Headings:
  H1: 2rem (32px)
  H2: 1.5rem (24px)
  H3: 1.25rem (20px)

Body:
  Default: 1rem (16px)
  Small: 0.875rem (14px)
  Tiny: 0.75rem (12px)
```

#### Spacing System
```css
Base unit: 0.25rem (4px)

Spacing Scale:
  xs:  0.25rem (4px)
  sm:  0.5rem  (8px)
  md:  1rem    (16px)
  lg:  1.5rem  (24px)
  xl:  2rem    (32px)
  2xl: 3rem    (48px)
```

#### Component Library

**Buttons:**
```css
.btn {
  padding: 0.75rem 1.25rem;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.2s;
}

Variants:
  .btn (primary)
  .btn-outline (secondary)
  .btn-danger (destructive)
  .btn-logout (utility)
  .btn.small (compact)
```

**Status Badges:**
```css
.status {
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  font-size: 0.875rem;
  font-weight: 500;
}

Types:
  .status-low (green)
  .status-medium (yellow)
  .status-high (orange)
  .status-critical (red)
  
  .status-open (red)
  .status-progress (yellow)
  .status-closed (green)
  .status-accepted (blue)
```

**Cards:**
```css
.card {
  background: white;
  border: 1px solid var(--gray-300);
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}
```

### Layout Design

#### Grid System
```
┌────────────────────────────────────────────────┐
│ Header (Sticky)                                │
│ ├─ Logo                                        │
│ ├─ User Info                                   │
│ └─ Logout Button                               │
├────────────────────────────────────────────────┤
│        │                                       │
│ Side   │  Main Content Area                    │
│ bar    │  ├─ Dashboard Stats (Grid)            │
│ (260px)│  ├─ Risk Matrix (Card)                │
│        │  └─ Risk Table (Card)                 │
│ ├─ New │                                       │
│ ├─ Ass │                                       │
│ └─ ... │                                       │
│        │                                       │
└────────────────────────────────────────────────┘

Grid Template:
  grid-template-columns: 260px 1fr;
```

#### Responsive Strategy
```css
Desktop (>1400px):  Full layout with all features
Laptop (1024-1399): Horizontal scroll for table
Tablet (768-1023):  Sidebar collapsible
Mobile (<768px):    Vertical stack, hamburger menu
```

---

## 🔄 User Workflows

### 1. Login Workflow
```
┌─────────────┐
│ Open app    │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│Show login   │
│screen       │
└──────┬──────┘
       │
       ▼
┌─────────────┐     ┌──────────────┐
│Enter creds  │────►│Validate user │
└─────────────┘     └──────┬───────┘
                           │
                    ┌──────┴──────┐
                    │             │
              Valid │             │ Invalid
                    ▼             ▼
           ┌─────────────┐  ┌──────────┐
           │Store session│  │Show error│
           │Apply RBAC   │  └──────────┘
           │Show app     │
           └─────────────┘
```

### 2. Create Risk Workflow
```
┌──────────────┐
│Click "Add    │
│Risk" button  │
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│ STEP 1: Threat   │
│ ├─ Select threat │
│ ├─ Select cat.   │
│ └─ Select control│
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ STEP 2: Scoring  │
│ ├─ Likelihood    │
│ ├─ Impact        │
│ ├─ Calc inherent │
│ └─ Calc residual │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ STEP 3: Details  │
│ ├─ Status        │
│ ├─ Treatment     │
│ ├─ Owner         │
│ ├─ Due date      │
│ └─ Notes         │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ STEP 4: Summary  │
│ ├─ Review all    │
│ └─ Confirm       │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Save to storage  │
│ Update UI        │
│ Close wizard     │
└──────────────────┘
```

### 3. Export Workflow
```
┌──────────────┐
│Click Export  │
│(CSV or PDF)  │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│Check         │
│permission    │
└──────┬───────┘
       │
  ┌────┴────┐
  │         │
Denied      Allowed
  │         │
  ▼         ▼
Alert   ┌──────────┐
        │Get current│
        │assessment │
        └─────┬─────┘
              │
              ▼
        ┌──────────┐
        │Format    │
        │data      │
        └─────┬────┘
              │
         ┌────┴────┐
         │         │
       CSV         PDF
         │         │
         ▼         ▼
    ┌────────┐ ┌────────┐
    │SheetJS │ │jsPDF   │
    │convert │ │generate│
    └───┬────┘ └───┬────┘
        │          │
        └────┬─────┘
             │
             ▼
      ┌──────────┐
      │Download  │
      │file      │
      └──────────┘
```

---

## 🧮 Calculation Engine

### Risk Scoring Algorithm

```javascript
// Inherent Risk Calculation
function calculateInherent(likelihood, impact) {
  return likelihood * impact;
}

// Residual Risk Calculation
function calculateResidual(inherent, controlKey) {
  const control = getControlMapping(controlKey);
  const effectiveness = control.effectiveness || 0;
  
  // Formula: Inherent × (1 - Effectiveness)
  const residual = inherent * (1 - effectiveness);
  
  // Round and ensure minimum of 1
  return Math.max(1, Math.round(residual));
}

// Risk Level Classification
function getRiskLevel(score) {
  if (score >= 17) return 'Critical';
  if (score >= 10) return 'High';
  if (score >= 5)  return 'Medium';
  return 'Low';
}
```

### Control Effectiveness Database

```javascript
// Stored in mappings.js
const controlLibrary = {
  "ControlKey": {
    name: "Full Control Name",
    effectiveness: 0.65,  // 65% reduction
    csf: ["PR.AC-01"],
    iso27001: ["5.15"],
    cisControls: ["CIS 6.1"],
    description: "..."
  }
}

Effectiveness Scale:
  0.70 = 70% (Very Effective)
  0.60 = 60% (Effective)
  0.50 = 50% (Moderately Effective)
  0.40 = 40% (Limited Effectiveness)
  0.35 = 35% (Minimal Effectiveness)
  0.00 = 0%  (No Control)
```

---

## 📊 Risk Matrix Visualization

### Matrix Structure (5×5)

```
        Impact →
        1    2    3    4    5
    5  [5] [10] [15] [20] [25]
L   4  [4]  [8] [12] [16] [20]
i   3  [3]  [6]  [9] [12] [15]
k   2  [2]  [4]  [6]  [8] [10]
e   1  [1]  [2]  [3]  [4]  [5]
    ↑

Color Mapping:
  1-4:   #10b981 (Green)
  5-9:   #fbbf24 (Yellow)
  10-14: #f59e0b (Orange)
  15-19: #dc2626 (Red)
  20-25: #991b1b (Dark Red)
```

### Matrix Rendering Logic

```javascript
function renderGlobalMatrix() {
  // Create 25 cells (5×5 grid)
  for (let likelihood = 5; likelihood >= 1; likelihood--) {
    for (let impact = 1; impact <= 5; impact++) {
      
      const inherentScore = likelihood * impact;
      const cell = createCell(inherentScore);
      
      // Find risks with residual in this cell
      const matchingRisks = findRisksInCell(likelihood, impact);
      
      if (matchingRisks.length > 0) {
        addRiskDot(cell, matchingRisks.length);
      }
      
      container.appendChild(cell);
    }
  }
}
```

---

## 📈 Dashboard Statistics

### Metrics Calculated

```javascript
function updateDashboardStats() {
  const allRisks = getAllRisksFromAllAssessments();
  
  // Count totals
  const totalRisks = allRisks.length;
  const openRisks = allRisks.filter(r => r.status === 'Open').length;
  
  // Count by severity
  const critical = allRisks.filter(r => r.residual >= 17).length;
  const high     = allRisks.filter(r => r.residual >= 10 && r.residual < 17).length;
  const medium   = allRisks.filter(r => r.residual >= 5 && r.residual < 10).length;
  const low      = allRisks.filter(r => r.residual < 5).length;
  
  // Calculate averages
  const avgInherent = calculateAverage(allRisks.map(r => r.inherent));
  const avgResidual = calculateAverage(allRisks.map(r => r.residual));
  
  // Render stats cards
  renderStatsCards({
    totalRisks,
    openRisks,
    critical,
    high,
    medium,
    low,
    avgResidual
  });
}
```

---

## 🎯 Performance Considerations

### Optimization Strategies

**1. Minimal DOM Manipulation**
```javascript
// Build HTML string first, insert once
let html = '';
risks.forEach(r => {
  html += `<tr>...</tr>`;
});
tbody.innerHTML = html;  // Single DOM write
```

**2. Event Delegation**
```javascript
// Instead of adding listeners to every button
tbody.addEventListener('click', (e) => {
  if (e.target.matches('.btn.small')) {
    handleEdit(e.target.dataset.riskId);
  }
});
```

**3. Lazy Rendering**
```javascript
// Only render visible data
function renderVisibleRisks() {
  const visible = risks.slice(startIndex, endIndex);
  render(visible);
}
```

**4. Debounced Saves**
```javascript
// Don't save on every keystroke
const debouncedSave = debounce(saveData, 500);
```

### Current Limitations

| Metric | Current Limit | Reason |
|--------|---------------|--------|
| Assessments | ~50 | localStorage size (5-10MB) |
| Risks per assessment | ~100 | Table rendering performance |
| Total risks | ~500 | Matrix calculation overhead |
| Export size | ~1000 rows | Browser memory for PDF |

---

## 🔧 Technology Decisions

### Why Vanilla JavaScript?

**Pros:**
- ✅ No build step required
- ✅ Fast initial load
- ✅ Easy to understand for students
- ✅ No framework lock-in
- ✅ Minimal dependencies

**Cons:**
- ❌ More verbose than React/Vue
- ❌ Manual DOM manipulation
- ❌ No component reusability
- ❌ Harder to scale to large apps

### Why localStorage?

**Pros:**
- ✅ No server required
- ✅ Instant persistence
- ✅ Works offline
- ✅ Simple API
- ✅ Free hosting (static site)

**Cons:**
- ❌ 5-10MB storage limit
- ❌ No multi-user support
- ❌ Data lost if cache cleared
- ❌ No backup/restore
- ❌ Security concerns (plain text)

### Why Client-Side Only?

**Pros:**
- ✅ Zero hosting costs
- ✅ Deploy anywhere (GitHub Pages, Netlify, etc.)
- ✅ No server maintenance
- ✅ Privacy (data never leaves browser)
- ✅ Educational simplicity

**Cons:**
- ❌ Limited to single user
- ❌ No collaboration features
- ❌ Can't share assessments
- ❌ No audit trail
- ❌ Limited to browser storage

---

## 🚀 Future Architecture (v2.0)

### Proposed Full-Stack Design

```
┌─────────────────────────────────────────────────┐
│              Frontend (React/Vue)               │
├─────────────────────────────────────────────────┤
│ - Modern component framework                    │
│ - State management (Redux/Vuex)                 │
│ - Real-time updates (WebSocket)                 │
│ - Advanced charting (D3.js)                     │
└────────────────────┬────────────────────────────┘
                     │ REST API / GraphQL
                     ▼
┌─────────────────────────────────────────────────┐
│           Backend (Node.js/Express)             │
├─────────────────────────────────────────────────┤
│ - JWT authentication                            │
│ - RBAC middleware                               │
│ - Business logic layer                          │
│ - File upload handling                          │
│ - Email notifications                           │
└────────────────────┬────────────────────────────┘
                     │ SQL/ORM
                     ▼
┌─────────────────────────────────────────────────┐
│           Database (PostgreSQL)                 │
├─────────────────────────────────────────────────┤
│ - Users, Roles, Permissions                     │
│ - Assessments, Risks, Controls                  │
│ - Audit logs, Change history                    │
│ - Encrypted sensitive fields                    │
└─────────────────────────────────────────────────┘
```

---

## 📋 Design Patterns Used

### 1. Module Pattern
```javascript
// Each file is a self-contained module
// wizard.js
let wizardData = {};
function openWizard() { ... }
function closeWizard() { ... }
```

### 2. Observer Pattern
```javascript
// Changes trigger UI updates
function saveData() {
  localStorage.setItem(...);
  renderAssessmentsList();  // Observer
  updateDashboardStats();   // Observer
  renderGlobalMatrix();     // Observer
}
```

### 3. Strategy Pattern
```javascript
// Different export strategies
function exportCurrentToCSV() { ... }
function exportCurrentToPDF() { ... }
```

### 4. Factory Pattern
```javascript
// Create objects with consistent structure
function createNewAssessment(scope) {
  return {
    id: generateId(),
    scope: scope,
    risks: []
  };
}
```

### 5. Singleton Pattern
```javascript
// Single global state
let assessments = [];
let currentAssessmentId = null;
let currentUser = null;
```

---

## 🎨 Visual Design Principles

### 1. Consistency
- Uniform spacing (8px grid)
- Consistent button styles
- Predictable color usage
- Standard icon placement

### 2. Hierarchy
- Clear heading levels (H1 > H2 > H3)
- Visual weight (bold for important)
- Size variations (large → small)
- Color contrast (primary vs secondary)

### 3. Feedback
- Hover states on interactive elements
- Loading indicators (if added)
- Success/error messages
- Visual confirmation of actions

### 4. Accessibility
- Semantic HTML elements
- ARIA labels (could be improved)
- Keyboard navigation support
- Color contrast ratios (WCAG AA)
- Focus indicators

### 5. Progressive Disclosure
- 4-step wizard (not all at once)
- Expandable details
- Modal dialogs
- Tooltips on hover

---

## 📱 Responsive Design Strategy

### Breakpoints

```css
/* Mobile First Approach */

/* Base: Mobile (< 768px) */
body { font-size: 14px; }

/* Tablet (≥ 768px) */
@media (min-width: 768px) {
  body { font-size: 16px; }
}

/* Desktop (≥ 1024px) */
@media (min-width: 1024px) {
  .main-layout {
    grid-template-columns: 260px 1fr;
  }
}

/* Large Desktop (≥ 1400px) */
@media (min-width: 1400px) {
  .header-inner {
    max-width: 1400px;
  }
}
```

---

## 🔒 Security Design

### Current Security Measures

1. **Client-Side Validation**
   - Input sanitization
   - Type checking
   - Required field validation

2. **RBAC Enforcement**
   - UI element hiding
   - Function-level permission checks
   - Double verification (UI + code)

3. **Data Isolation**
   - Session-based user context
   - Permission-based data access
   - localStorage per-browser isolation

### Security Gaps (Educational Tool)

⚠️ **Not Production-Ready:**
- Passwords in plain text
- No HTTPS enforcement
- No XSS/CSRF protection
- No rate limiting
- No encryption at rest
- No audit logging
- No password hashing
- localStorage accessible via DevTools

---

## 📊 Data Flow Diagram

```
┌──────────┐
│   User   │
└────┬─────┘
     │
     ▼
┌──────────────────┐
│  UI Interaction  │
│  (HTML/Events)   │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  Event Handler   │
│  (JavaScript)    │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐     ┌──────────────┐
│ Business Logic   │────►│  Validation  │
│ (Calculations)   │     └──────────────┘
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  Data Layer      │
│  (localStorage)  │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  State Update    │
│  (Global vars)   │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  UI Re-render    │
│  (DOM updates)   │
└────┬─────────────┘
     │
     ▼
┌──────────┐
│   User   │
│  (sees   │
│  result) │
└──────────┘
```

---

## 🎯 Design Goals Achieved

✅ **Simplicity** - Minimal UI, clear workflow
✅ **Standards** - ISO 27001, NIST CSF, CIS Controls
✅ **Usability** - 4-step wizard, guided process
✅ **Performance** - Fast load, responsive UI
✅ **Professional** - Enterprise-grade visuals
✅ **Accessibility** - Keyboard nav, semantic HTML
✅ **Offline-First** - No server dependency
✅ **Portable** - Runs anywhere with browser

---

## 📚 References

**Design Inspiration:**
- SimpleRisk (Open Source GRC)
- Google Material Design
- Tailwind CSS utility classes
- GitHub UI patterns
- Atlassian Design System

**Standards Referenced:**
- ISO 31000:2018 (Risk Management)
- NIST SP 800-30 (Risk Assessment)
- ISO 27001:2022 (Information Security)
- NIST CSF 2.0 (Cybersecurity Framework)
- CIS Controls v8

---

**Version:** 1.0  
**Last Updated:** 2025-02-15  
**Design Status:** ✅ Complete for v1.0
