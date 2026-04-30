# 💻 RiskLite Calculation Code Walkthrough

## How the Math Actually Works in the Code

This document shows you the EXACT code that calculates your risk scores, so you can see the formulas in action.

---

## 📍 Location: `wizard.js`

The calculations happen in the wizard when you're creating or editing a risk.

---

## Step 1: User Enters Likelihood & Impact

**Code Location:** `wizard.js` - Step 2 of wizard

```javascript
// User selects from dropdown
wizardData.likelihood = Number(document.getElementById('likelihood').value);
wizardData.impact = Number(document.getElementById('impact').value);
```

**What Happens:**
- User picks Likelihood (1-5) from dropdown
- User picks Impact (1-5) from dropdown
- System converts text to numbers

**Example:**
```javascript
wizardData.likelihood = 4  // User chose "4 - Likely"
wizardData.impact = 5      // User chose "5 - Catastrophic"
```

---

## Step 2: Calculate Inherent Risk

**Code Location:** `wizard.js` - `nextStep()` function, Step 2

```javascript
wizardData.inherent = wizardData.likelihood * wizardData.impact;
```

**The Math:**
```
Inherent Risk = Likelihood × Impact
```

**Example with Real Numbers:**
```javascript
wizardData.likelihood = 4
wizardData.impact = 5
wizardData.inherent = 4 * 5  // Result: 20
```

**Visual:**
```
4 × 5 = 20
│   │   └─ Inherent Risk (CRITICAL)
│   └───── Impact (Catastrophic)
└───────── Likelihood (Likely)
```

---

## Step 3: User Selects Control

**Code Location:** `wizard.js` - Step 1 of wizard

```javascript
wizardData.control = document.getElementById('control').value;
// Example: "MFA", "Encryption", "Backup", etc.
```

**What Happens:**
- User picks a control from dropdown
- Control name is stored (e.g., "Encryption")
- System will look up its effectiveness

---

## Step 4: Lookup Control Effectiveness

**Code Location:** `mappings.js` - Control Library

```javascript
const controlLibrary = {
  "Encryption": {
    name: "Data Encryption (At Rest & In Transit)",
    csf: ["PR.DS-01", "PR.DS-05", "PR.DS-10"],
    iso27001: ["8.24", "8.26"],
    cisControls: ["CIS 3.11", "CIS 3.10"],
    effectiveness: 0.70,  // ← 70% effective
    description: "Encrypt sensitive data at rest and in transit"
  },
  "MFA": {
    name: "Multi-Factor Authentication",
    csf: ["PR.AC-06", "PR.AC-01", "GV.RR-03"],
    iso27001: ["5.15", "5.16", "8.5"],
    cisControls: ["CIS 6.3", "CIS 6.5"],
    effectiveness: 0.65,  // ← 65% effective
    description: "Require multiple authentication factors"
  },
  // ... more controls
};
```

**Effectiveness Values:**
- Stored as decimals (0.70 = 70%)
- Based on industry research
- Each control has a predefined value

---

## Step 5: Calculate Residual Risk

**Code Location:** `wizard.js` - `calculateResidual()` function

```javascript
function calculateResidual(inherent, control) {
  // Get the control's effectiveness
  const mapping = getControlMapping(control);
  const effectiveness = mapping.effectiveness || 0;
  
  // Calculate residual risk
  // Formula: Inherent × (1 - Effectiveness)
  // Ensure minimum of 1
  return Math.max(1, Math.round(inherent * (1 - effectiveness)));
}
```

**Breaking Down the Formula:**

### Part 1: Get Control Info
```javascript
const mapping = getControlMapping(control);
// Example: Returns the "Encryption" object from controlLibrary
```

### Part 2: Get Effectiveness
```javascript
const effectiveness = mapping.effectiveness || 0;
// Example: effectiveness = 0.70 (70%)
```

### Part 3: Calculate What Remains
```javascript
(1 - effectiveness)
// Example: (1 - 0.70) = 0.30 (30% of risk remains)
```

### Part 4: Apply to Inherent Risk
```javascript
inherent * (1 - effectiveness)
// Example: 20 * 0.30 = 6
```

### Part 5: Round and Ensure Minimum
```javascript
Math.round(inherent * (1 - effectiveness))
// Round decimals: 6.4 becomes 6

Math.max(1, ...)
// Ensure it's at least 1 (never 0)
```

---

## 🔢 Complete Calculation Example

Let's trace through a complete example with **Ransomware + Backup**:

### User Inputs:
```javascript
// Step 1: User selects threat and control
wizardData.threat = "Ransomware Attack"
wizardData.control = "Backup"

// Step 2: User rates likelihood and impact
wizardData.likelihood = 4  // Likely
wizardData.impact = 5      // Catastrophic
```

### System Calculates Inherent Risk:
```javascript
// Line in nextStep() function
wizardData.inherent = wizardData.likelihood * wizardData.impact;

// With our values:
wizardData.inherent = 4 * 5;
wizardData.inherent = 20;  // CRITICAL
```

### System Gets Control Effectiveness:
```javascript
// Line in calculateResidual() function
const mapping = getControlMapping("Backup");

// Returns from mappings.js:
// {
//   name: "Secure Backups & Disaster Recovery",
//   effectiveness: 0.40,  // 40% effective
//   ...
// }

const effectiveness = 0.40;
```

### System Calculates Residual Risk:
```javascript
// Formula application
return Math.max(1, Math.round(inherent * (1 - effectiveness)));

// Step by step:
1 - effectiveness           // 1 - 0.40 = 0.60 (60% remains)
inherent * 0.60            // 20 * 0.60 = 12
Math.round(12)             // 12 (already whole number)
Math.max(1, 12)            // 12 (higher than 1, so keep 12)

// Final result:
wizardData.residual = 12;  // HIGH
```

### Visual Trace:
```
INPUT:
├─ Threat: "Ransomware Attack"
├─ Control: "Backup"
├─ Likelihood: 4
└─ Impact: 5

CALCULATION:
├─ Inherent = 4 × 5 = 20 ✓
├─ Control Effectiveness = 40% (0.40)
├─ Risk Remaining = 100% - 40% = 60% (0.60)
├─ Residual = 20 × 0.60 = 12 ✓
└─ Risk Reduction = (20 - 12) / 20 = 40% ✓

OUTPUT:
├─ Inherent Risk: 20 (CRITICAL)
├─ Residual Risk: 12 (HIGH)
└─ Improvement: 40% reduction
```

---

## 🔍 Why Each Step Matters

### Why Multiply Likelihood × Impact?
```
Low Likelihood (1) × High Impact (5) = 5 (Medium)
High Likelihood (5) × Low Impact (1) = 5 (Medium)
High Likelihood (5) × High Impact (5) = 25 (Critical)
```
**Both frequency AND severity matter!**

### Why Subtract Effectiveness from 1?
```
If control is 70% effective:
- It removes 70% of the risk
- But 30% remains (1 - 0.70 = 0.30)

Example: 
20 × 0.30 = 6 (the 6 is what's LEFT after control)
```

### Why Math.max(1, ...)?
```
Without it:
- Very effective control (90%) on low risk (2)
- 2 × (1 - 0.90) = 2 × 0.10 = 0.2
- Rounds to 0

With it:
- Same calculation: 0.2
- Math.max(1, 0.2) = 1
- Result: 1 (minimum residual risk)
```
**There's ALWAYS some risk, never zero!**

### Why Math.round()?
```
Without rounding:
20 × (1 - 0.65) = 20 × 0.35 = 7.0  ← Clean
20 × (1 - 0.55) = 20 × 0.45 = 9.0  ← Clean
18 × (1 - 0.45) = 18 × 0.55 = 9.9  ← Messy

With rounding:
9.9 → 10 (easier to work with)
```
**Makes scores cleaner for reporting!**

---

## 🧪 Test the Formula Yourself

### Test Case 1: Perfect Control (Doesn't Exist)
```javascript
// Hypothetical 100% effective control
inherent = 25
effectiveness = 1.00  // 100%

residual = 25 × (1 - 1.00)
residual = 25 × 0
residual = 0
Math.max(1, 0) = 1  // Minimum applied

// Even "perfect" controls leave residual risk of 1
```

### Test Case 2: No Control
```javascript
inherent = 20
effectiveness = 0  // 0% (None selected)

residual = 20 × (1 - 0)
residual = 20 × 1
residual = 20  // No reduction!
```

### Test Case 3: Weak Control
```javascript
inherent = 16
effectiveness = 0.35  // 35% (Incident Response Plan)

residual = 16 × (1 - 0.35)
residual = 16 × 0.65
residual = 10.4
Math.round(10.4) = 10  // Still HIGH risk
```

### Test Case 4: Strong Control
```javascript
inherent = 16
effectiveness = 0.70  // 70% (Encryption)

residual = 16 × (1 - 0.70)
residual = 16 × 0.30
residual = 4.8
Math.round(4.8) = 5  // Reduced to MEDIUM
```

---

## 📊 Complete Code Flow

```
┌──────────────────────────────────────────┐
│ 1. User Opens Wizard                     │
│    wizard.js: openWizard()               │
└────────────┬─────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ 2. Step 1: Select Threat & Control       │
│    User chooses from dropdowns           │
│    wizardData.threat = "..."             │
│    wizardData.control = "..."            │
└────────────┬─────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ 3. Step 2: Rate Likelihood & Impact      │
│    User selects 1-5 for each             │
│    wizardData.likelihood = 4             │
│    wizardData.impact = 5                 │
│                                          │
│    [CALCULATION HAPPENS HERE]            │
│    wizardData.inherent = L × I           │
│    wizardData.inherent = 4 × 5 = 20      │
└────────────┬─────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ 4. Calculate Residual (in nextStep)      │
│    calculateResidual(inherent, control)  │
│                                          │
│    a) Get control from mappings.js       │
│       mapping = controlLibrary["Backup"] │
│       effectiveness = 0.40               │
│                                          │
│    b) Apply formula                      │
│       residual = 20 × (1 - 0.40)        │
│       residual = 20 × 0.60              │
│       residual = 12                     │
│                                          │
│    c) Round and ensure min               │
│       Math.max(1, Math.round(12))       │
│       = 12                               │
│                                          │
│    wizardData.residual = 12              │
└────────────┬─────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ 5. Step 3: Treatment & Details           │
│    User enters owner, due date, notes    │
└────────────┬─────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ 6. Step 4: Summary & Save                │
│    Shows:                                │
│    - Inherent: 20 (CRITICAL)            │
│    - Residual: 12 (HIGH)                │
│    - Reduction: 40%                     │
│                                          │
│    saveRisk() stores to assessment       │
└──────────────────────────────────────────┘
```

---

## 🎓 Key Takeaways

1. **Inherent Risk** = Simple multiplication (L × I)
2. **Control Effectiveness** = Predefined in `mappings.js`
3. **Residual Risk** = Inherent × (1 - Effectiveness)
4. **Minimum Risk** = Always at least 1 (never 0)
5. **Rounding** = Clean whole numbers for reporting

---

## 🔧 Where to Find the Code

| File | Function | What It Does |
|------|----------|--------------|
| `wizard.js` | `nextStep()` | Calculates inherent risk when moving from Step 2 to Step 3 |
| `wizard.js` | `calculateResidual()` | Calculates residual risk using control effectiveness |
| `mappings.js` | `controlLibrary` | Stores all control effectiveness percentages |
| `mappings.js` | `getControlMapping()` | Retrieves control details by key |

---

**Now you know exactly how every number is calculated!** 🎯
