# 📐 RiskLite Architecture Diagrams

## System Overview Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         RISKLITE™                               │
│              Web-Based Risk Assessment Tool                     │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │
          ┌───────────────────┼───────────────────┐
          │                   │                   │
          ▼                   ▼                   ▼
    ┌──────────┐        ┌──────────┐        ┌──────────┐
    │   HTML   │        │JavaScript│        │   CSS    │
    │  (View)  │        │ (Logic)  │        │ (Style)  │
    └────┬─────┘        └────┬─────┘        └────┬─────┘
         │                   │                    │
         │                   │                    │
         └───────────────────┼────────────────────┘
                             │
                             ▼
                   ┌──────────────────┐
                   │  Browser Storage │
                   │  (localStorage)  │
                   └──────────────────┘
```

---

## Application Layer Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐   │
│  │  Login    │  │ Dashboard │  │   Wizard  │  │   Table   │   │
│  │  Screen   │  │  Stats    │  │   Modal   │  │   View    │   │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BUSINESS LOGIC LAYER                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │ Authentication│  │ Risk Calc    │  │ RBAC         │         │
│  │ & Session Mgmt│  │ Engine       │  │ Enforcement  │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │ Assessment   │  │ Risk         │  │ Export       │         │
│  │ CRUD         │  │ Management   │  │ Generator    │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │ localStorage │  │sessionStorage│  │   In-Memory  │         │
│  │ (Persistent) │  │  (Session)   │  │   (Runtime)  │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## File-Level Component Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         index.html                              │
│                    (Application Shell)                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────┐       │
│  │               Login Screen                          │       │
│  │  - Username/Password Input                          │       │
│  │  - Demo Credentials Display                         │       │
│  │  - Error Messages                                   │       │
│  └─────────────────────────────────────────────────────┘       │
│                                                                 │
│  ┌─────────────────────────────────────────────────────┐       │
│  │               Header Bar                            │       │
│  │  - Logo                                             │       │
│  │  - User Info (Name + Role)                          │       │
│  │  - Logout Button                                    │       │
│  └─────────────────────────────────────────────────────┘       │
│                                                                 │
│  ┌──────────────┐  ┌───────────────────────────────┐          │
│  │   Sidebar    │  │      Main Content             │          │
│  │              │  │                               │          │
│  │ - New Ass.   │  │  ┌─────────────────────────┐ │          │
│  │   Button     │  │  │  Dashboard Statistics   │ │          │
│  │              │  │  └─────────────────────────┘ │          │
│  │ - Assessment │  │                               │          │
│  │   List       │  │  ┌─────────────────────────┐ │          │
│  │   (Dynamic)  │  │  │  Risk Matrix (5×5)      │ │          │
│  │              │  │  └─────────────────────────┘ │          │
│  │              │  │                               │          │
│  │              │  │  ┌─────────────────────────┐ │          │
│  │              │  │  │  Risk Table (15 cols)   │ │          │
│  │              │  │  │  - Add/Edit/Delete      │ │          │
│  │              │  │  │  - Export Buttons       │ │          │
│  │              │  │  └─────────────────────────┘ │          │
│  └──────────────┘  └───────────────────────────────┘          │
│                                                                 │
│  ┌─────────────────────────────────────────────────────┐       │
│  │               Wizard Modal (Hidden)                 │       │
│  │  - 4-Step Risk Creation/Editing                     │       │
│  │  - Progress Indicator                               │       │
│  │  - Form Fields                                      │       │
│  └─────────────────────────────────────────────────────┘       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## JavaScript Module Dependencies

```
                    ┌─────────────┐
                    │   main.js   │
                    │  (Core App) │
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│assessments.js │  │   risks.js    │  │  wizard.js    │
│               │  │               │  │               │
│ - Create      │  │ - Render      │  │ - 4 Steps     │
│ - List        │  │ - Edit        │  │ - Validation  │
│ - Delete      │  │ - Delete      │  │ - Calculate   │
│ - Load        │  │ - Permissions │  │ - Save        │
└───────┬───────┘  └───────┬───────┘  └───────┬───────┘
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
                           ▼
                  ┌────────────────┐
                  │  mappings.js   │
                  │  (Data Model)  │
                  ├────────────────┤
                  │ - Threats (30) │
                  │ - Controls(23) │
                  │ - Frameworks   │
                  │ - Categories   │
                  └────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                                     │
        ▼                                     ▼
┌───────────────┐                    ┌───────────────┐
│  export.js    │                    │  styles.css   │
│               │                    │               │
│ - CSV Export  │                    │ - Variables   │
│ - PDF Export  │                    │ - Layout      │
│ - Permissions │                    │ - Components  │
└───────────────┘                    └───────────────┘
```

---

## Data Flow: Create Risk

```
┌──────────────┐
│ User clicks  │
│ "Add Risk"   │
└──────┬───────┘
       │
       ▼
┌──────────────────────┐
│ Check permission     │
│ (canCreate?)         │
└──────┬───────────────┘
       │
   ┌───┴───┐
   │       │
 Denied  Allowed
   │       │
   ▼       ▼
Alert  ┌────────────┐
       │ openWizard()│
       │ wizard.js   │
       └──────┬──────┘
              │
              ▼
       ┌─────────────┐
       │   Step 1    │
       │ Threat      │
       │ Control     │
       │ Category    │
       └──────┬──────┘
              │ nextStep()
              ▼
       ┌─────────────┐
       │   Step 2    │
       │ Likelihood  │
       │ Impact      │
       │             │
       │ Calculate:  │
       │ Inherent    │
       │ Residual    │
       └──────┬──────┘
              │ nextStep()
              ▼
       ┌─────────────┐
       │   Step 3    │
       │ Status      │
       │ Treatment   │
       │ Owner       │
       │ Due Date    │
       │ Notes       │
       └──────┬──────┘
              │ nextStep()
              ▼
       ┌─────────────┐
       │   Step 4    │
       │ Summary     │
       │ Review      │
       └──────┬──────┘
              │ saveRisk()
              ▼
       ┌─────────────┐
       │ Create risk │
       │ object with │
       │ all data    │
       └──────┬──────┘
              │
              ▼
       ┌─────────────┐
       │ Add to      │
       │ assessment  │
       │ .risks[]    │
       └──────┬──────┘
              │
              ▼
       ┌─────────────┐
       │ saveData()  │
       │ to          │
       │ localStorage│
       └──────┬──────┘
              │
       ┌──────┴──────┬──────────┐
       │             │          │
       ▼             ▼          ▼
┌──────────┐  ┌──────────┐  ┌──────────┐
│Update    │  │Update    │  │Update    │
│table     │  │sidebar   │  │matrix    │
└──────────┘  └──────────┘  └──────────┘
       │             │          │
       └──────┬──────┴──────────┘
              │
              ▼
       ┌─────────────┐
       │closeWizard()│
       └─────────────┘
```

---

## Authentication Flow

```
┌─────────────┐
│   Browser   │
│  Opens App  │
└──────┬──────┘
       │
       ▼
┌──────────────────┐
│ Check            │
│ sessionStorage   │
│ for currentUser  │
└──────┬───────────┘
       │
   ┌───┴────┐
   │        │
Found     Not Found
   │        │
   │        ▼
   │   ┌─────────────┐
   │   │ Show Login  │
   │   │ Screen      │
   │   └──────┬──────┘
   │          │
   │          ▼
   │   ┌─────────────────┐
   │   │ User Enters:    │
   │   │ - Username      │
   │   │ - Password      │
   │   └──────┬──────────┘
   │          │
   │          ▼
   │   ┌─────────────────┐
   │   │ Validate        │
   │   │ USERS[username] │
   │   │ .password       │
   │   └──────┬──────────┘
   │          │
   │      ┌───┴───┐
   │      │       │
   │   Invalid  Valid
   │      │       │
   │      ▼       │
   │   ┌─────┐   │
   │   │Error│   │
   │   └─────┘   │
   │             │
   └─────────────┘
                 │
                 ▼
          ┌──────────────┐
          │ Store in     │
          │ sessionStorage│
          └──────┬───────┘
                 │
                 ▼
          ┌──────────────┐
          │ Load user    │
          │ permissions  │
          │ from RBAC    │
          └──────┬───────┘
                 │
                 ▼
          ┌──────────────┐
          │ Apply RBAC   │
          │ - Show/Hide  │
          │   Buttons    │
          └──────┬───────┘
                 │
                 ▼
          ┌──────────────┐
          │ Load data    │
          │ from         │
          │ localStorage │
          └──────┬───────┘
                 │
                 ▼
          ┌──────────────┐
          │ Render UI    │
          │ - Assessments│
          │ - Risks      │
          │ - Stats      │
          │ - Matrix     │
          └──────────────┘
```

---

## Risk Calculation Flow

```
                    ┌─────────────┐
                    │ User Input  │
                    └──────┬──────┘
                           │
            ┌──────────────┼──────────────┐
            │                             │
            ▼                             ▼
    ┌───────────────┐             ┌───────────────┐
    │  Likelihood   │             │    Impact     │
    │   (1 to 5)    │             │   (1 to 5)    │
    └───────┬───────┘             └───────┬───────┘
            │                             │
            └──────────────┬──────────────┘
                           │
                           ▼
                  ┌────────────────┐
                  │   MULTIPLY     │
                  │  L × I = ?     │
                  └────────┬───────┘
                           │
                           ▼
                  ┌────────────────┐
                  │ Inherent Risk  │
                  │   (1 to 25)    │
                  └────────┬───────┘
                           │
                           │
            ┌──────────────┴──────────────┐
            │                             │
            ▼                             ▼
    ┌───────────────┐             ┌───────────────┐
    │ User Selects  │             │  System Gets  │
    │   Control     │────────────▶│ Effectiveness │
    │    (Key)      │             │  (0.0 - 0.7)  │
    └───────────────┘             └───────┬───────┘
                                          │
                                          ▼
                                 ┌────────────────┐
                                 │  Calculate     │
                                 │  Reduction     │
                                 │  1 - Eff = %   │
                                 └────────┬───────┘
                                          │
                           ┌──────────────┘
                           │
                           ▼
                  ┌────────────────┐
                  │   MULTIPLY     │
                  │ Inh × % = ?    │
                  └────────┬───────┘
                           │
                           ▼
                  ┌────────────────┐
                  │ Round & Min(1) │
                  └────────┬───────┘
                           │
                           ▼
                  ┌────────────────┐
                  │ Residual Risk  │
                  │   (1 to 25)    │
                  └────────────────┘
```

---

## RBAC Permission Check Flow

```
                    ┌─────────────┐
                    │ User Action │
                    │  (Button    │
                    │   Click)    │
                    └──────┬──────┘
                           │
                           ▼
                  ┌────────────────┐
                  │ Get Current    │
                  │ User from      │
                  │ currentUser    │
                  └────────┬───────┘
                           │
                           ▼
                  ┌────────────────┐
                  │ Get User Role  │
                  │ (Admin/        │
                  │  Assessor/     │
                  │  Viewer)       │
                  └────────┬───────┘
                           │
                           ▼
                  ┌────────────────┐
                  │ Lookup in      │
                  │ PERMISSIONS    │
                  │ [role]         │
                  └────────┬───────┘
                           │
              ┌────────────┼────────────┐
              │                         │
              ▼                         ▼
      ┌───────────────┐         ┌───────────────┐
      │   Action:     │         │   Action:     │
      │   Create      │         │   Export      │
      │               │         │               │
      │ Check:        │         │ Check:        │
      │ canCreate?    │         │ canExport?    │
      └───────┬───────┘         └───────┬───────┘
              │                         │
        ┌─────┴─────┐             ┌─────┴─────┐
        │           │             │           │
      true       false          true       false
        │           │             │           │
        ▼           ▼             ▼           ▼
    ┌───────┐   ┌───────┐    ┌───────┐   ┌───────┐
    │Execute│   │ Alert │    │Execute│   │ Alert │
    │Action │   │"No    │    │Action │   │"No    │
    │       │   │Perm"  │    │       │   │Perm"  │
    └───────┘   └───────┘    └───────┘   └───────┘
```

---

## Data Storage Schema

```
localStorage
└── risklite_data_v3 (JSON String)
    └── {
          assessments: [
            {
              id: "ass-xxxxxxxx",
              scope: "Assessment Name",
              risks: [
                {
                  id: "R-001",
                  threat: "Threat Name",
                  threatId: "T001",
                  category: "Category",
                  control: "ControlKey",
                  likelihood: 1-5,
                  impact: 1-5,
                  inherent: 1-25,
                  residual: 1-25,
                  status: "Status",
                  treatment: "Treatment",
                  owner: "Name",
                  dueDate: "YYYY-MM-DD",
                  notes: "Text",
                  csfMappings: ["Array"],
                  iso27001: ["Array"],
                  cisControls: ["Array"],
                  submissionDate: "YYYY-MM-DD"
                }
              ]
            }
          ],
          currentId: "ass-xxxxxxxx"
        }

sessionStorage
└── currentUser (JSON String)
    └── {
          username: "admin",
          password: "admin123",
          role: "Admin",
          fullName: "Administrator"
        }
```

---

## Export Process Flow

```
┌─────────────┐
│ User Clicks │
│ Export      │
└──────┬──────┘
       │
       ▼
┌──────────────┐
│ Check        │
│ canExport    │
│ permission   │
└──────┬───────┘
       │
   ┌───┴────┐
   │        │
Denied   Allowed
   │        │
   ▼        ▼
Alert  ┌────────────┐
       │ Get current│
       │ assessment │
       └──────┬─────┘
              │
              ▼
       ┌────────────┐
       │ Any risks? │
       └──────┬─────┘
              │
          ┌───┴───┐
          │       │
         No      Yes
          │       │
          ▼       ▼
       Alert  ┌────────────┐
              │ Format     │
              │ data       │
              └──────┬─────┘
                     │
              ┌──────┴──────┐
              │             │
            CSV           PDF
              │             │
              ▼             ▼
       ┌────────────┐  ┌────────────┐
       │ SheetJS    │  │ jsPDF      │
       │ XLSX.utils │  │ autoTable  │
       │ .json_to_  │  │ landscape  │
       │  sheet     │  │ format     │
       └──────┬─────┘  └──────┬─────┘
              │                │
              ▼                ▼
       ┌────────────┐  ┌────────────┐
       │ Generate   │  │ Generate   │
       │ .csv file  │  │ .pdf file  │
       └──────┬─────┘  └──────┬─────┘
              │                │
              └────────┬───────┘
                       │
                       ▼
                ┌────────────┐
                │ Browser    │
                │ downloads  │
                │ file       │
                └────────────┘
```

---

## UI Component Hierarchy

```
<body>
 │
 ├── <div id="login-screen">
 │    └── <div class="login-card">
 │         ├── <div class="logo">
 │         ├── <h2>
 │         ├── <form id="login-form">
 │         │    ├── <input type="text" id="username">
 │         │    ├── <input type="password" id="password">
 │         │    ├── <div id="login-error">
 │         │    └── <button type="submit">
 │         └── <div class="demo-credentials">
 │
 ├── <div id="app" class="hidden">
 │    │
 │    ├── <header>
 │    │    └── <div class="header-inner">
 │    │         ├── <div class="logo">
 │    │         └── <div class="header-right">
 │    │              ├── <div class="user-info">
 │    │              │    ├── <span id="user-name">
 │    │              │    └── <span id="user-role">
 │    │              └── <button id="logout-btn">
 │    │
 │    └── <div class="main-layout">
 │         │
 │         ├── <aside>
 │         │    ├── <h3>
 │         │    ├── <button id="new-assessment-btn">
 │         │    └── <div id="sidebar-assessments">
 │         │         └── [Dynamic assessment items]
 │         │
 │         └── <main>
 │              ├── <h1>
 │              ├── <div id="dashboard-stats">
 │              │    └── [Dynamic stat cards]
 │              │
 │              ├── <div class="card">
 │              │    ├── <h2>
 │              │    └── <div id="global-matrix">
 │              │         └── [25 matrix cells]
 │              │
 │              └── <div class="card">
 │                   ├── <div class="header-with-actions">
 │                   │    ├── <h2 id="current-scope-title">
 │                   │    └── <div>
 │                   │         ├── <button id="add-risk-btn">
 │                   │         └── <button id="delete-assessment-btn">
 │                   │
 │                   ├── <div class="export-bar">
 │                   │    ├── <button id="export-csv">
 │                   │    └── <button id="export-pdf">
 │                   │
 │                   └── <div class="table-wrapper">
 │                        └── <table id="risk-table">
 │                             ├── <thead>
 │                             └── <tbody>
 │                                  └── [Dynamic risk rows]
 │
 └── <div id="wizard-modal" class="modal hidden">
      └── <div class="modal-content">
           ├── <button id="close-wizard">
           ├── <h2 id="wizard-title">
           ├── <div id="wizard-steps">
           └── <div id="wizard-content">
                └── [Dynamic step content]
```

---

## Event Handling Map

```
User Action                    Event Handler              Function Called
───────────────────────────────────────────────────────────────────────────
Click "Log In"         →       submit event         →     login validation
                                                     →     applyRoleBasedAccess()

Click "Logout"         →       click event          →     logout()

Click "New Assessment" →       click event          →     createNewAssessment()
                                                     →     saveData()
                                                     →     renderAssessmentsList()

Click Assessment Item  →       click event          →     loadCurrentAssessment()
                                                     →     renderRisksTable()

Click "Add Risk"       →       click event          →     openWizard(false)

Click "Edit" (risk)    →       click event          →     editRisk(id)
                                                     →     openWizard(true)

Click "Delete" (risk)  →       click event          →     deleteRisk(id)
                                                     →     saveData()
                                                     →     renderRisksTable()

Click "Next" (wizard)  →       click event          →     nextStep()
                                                     →     calculateInherent()
                                                     →     calculateResidual()

Click "Save" (wizard)  →       click event          →     saveRisk()
                                                     →     saveData()
                                                     →     closeWizard()

Click "Export CSV"     →       click event          →     exportCurrentToCSV()
                                                     →     XLSX.utils.json_to_sheet()

Click "Export PDF"     →       click event          →     exportCurrentToPDF()
                                                     →     jsPDF.autoTable()

Page Load              →       DOMContentLoaded     →     loadData()
                                                     →     renderAssessmentsList()
                                                     →     renderGlobalMatrix()
```

---

## State Management

```
┌─────────────────────────────────────────────────────────┐
│                    GLOBAL STATE                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  assessments = [                                        │
│    {                                                    │
│      id: "ass-xxx",                                     │
│      scope: "name",                                     │
│      risks: [...]                                       │
│    }                                                    │
│  ]                                                      │
│                                                         │
│  currentAssessmentId = "ass-xxx"                        │
│                                                         │
│  currentUser = {                                        │
│    username: "admin",                                   │
│    role: "Admin",                                       │
│    ...                                                  │
│  }                                                      │
│                                                         │
│  window.userPermissions = {                             │
│    canCreate: true,                                     │
│    canEdit: true,                                       │
│    ...                                                  │
│  }                                                      │
│                                                         │
└─────────────────────────────────────────────────────────┘
           │                    │
           │                    │
   ┌───────┴──────┐    ┌────────┴────────┐
   │              │    │                 │
   ▼              ▼    ▼                 ▼
localStorage  sessionStorage  In-Memory   DOM
(Persist)     (Session)       (Runtime)   (View)
```

---

**End of Architecture Diagrams**

These diagrams provide visual representation of RiskLite's architecture, data flows, and component interactions.
