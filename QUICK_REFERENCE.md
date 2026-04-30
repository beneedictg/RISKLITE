# 🎯 RiskLite Quick Reference Card

## The Simple Formula

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  YOU CHOOSE:                                    │
│  ├─ Likelihood (1-5) ────┐                     │
│  └─ Impact (1-5) ─────────┤                    │
│                           │                     │
│  SYSTEM CALCULATES:       ▼                     │
│  Inherent Risk = Likelihood × Impact            │
│                           │                     │
│  YOU CHOOSE:              │                     │
│  └─ Security Control ─────┤                     │
│                           │                     │
│  SYSTEM APPLIES:          │                     │
│  Control Effectiveness (%) │                    │
│                           │                     │
│  SYSTEM CALCULATES:       ▼                     │
│  Residual Risk = Inherent × (1 - Effectiveness) │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## 📊 Quick Lookup Tables

### Likelihood Scale (1-5)
```
1 = Rare           │ Once every 5+ years
2 = Unlikely       │ Once every 2-5 years  
3 = Possible       │ Once per 1-2 years
4 = Likely         │ Multiple times/year
5 = Almost Certain │ Monthly or more
```

### Impact Scale (1-5)
```
1 = Insignificant  │ <$10K, no downtime
2 = Minor          │ $10K-$50K, <4hrs down
3 = Moderate       │ $50K-$250K, <1 day down
4 = Major          │ $250K-$1M, 1-7 days down
5 = Catastrophic   │ >$1M, business survival risk
```

### Risk Levels
```
20-25 │ 🔴 CRITICAL
15-19 │ 🟠 HIGH
10-14 │ 🟠 HIGH
5-9   │ 🟡 MEDIUM
1-4   │ 🟢 LOW
```

---

## 🛡️ Top Controls & Their Effectiveness

```
70% │ Encryption
65% │ Multi-Factor Authentication (MFA)
65% │ Endpoint Detection & Response (EDR)
60% │ Web Application Firewall (WAF)
60% │ Patch Management
55% │ Monitoring/SIEM
55% │ Access Control
50% │ Data Loss Prevention (DLP)
45% │ Security Awareness Training
40% │ Backups & Recovery
0%  │ None (No controls)
```

---

## 💡 3 Quick Examples

### Example 1: Ransomware
```
Likelihood:    4 (Likely)
Impact:        5 (Catastrophic)
───────────────────────────
Inherent Risk: 4 × 5 = 20 (CRITICAL)

Control:       Backup (40% effective)
───────────────────────────
Residual Risk: 20 × (1 - 0.40) = 12 (HIGH)
Risk Reduced:  40%
```

### Example 2: Phishing
```
Likelihood:    5 (Almost Certain)
Impact:        3 (Moderate)
───────────────────────────
Inherent Risk: 5 × 3 = 15 (HIGH)

Control:       Awareness Training (45%)
───────────────────────────
Residual Risk: 15 × (1 - 0.45) = 8 (MEDIUM)
Risk Reduced:  47%
```

### Example 3: SQL Injection
```
Likelihood:    4 (Likely)
Impact:        4 (Major)
───────────────────────────
Inherent Risk: 4 × 4 = 16 (HIGH)

Control:       WAF (60% effective)
───────────────────────────
Residual Risk: 16 × (1 - 0.60) = 6 (MEDIUM)
Risk Reduced:  63%
```

---

## 🎓 Key Concepts to Remember

### Inherent Risk
**"What's the risk if we do NOTHING?"**
- No security controls applied
- Pure threat assessment
- Formula: Likelihood × Impact

### Residual Risk  
**"What's the risk AFTER our security controls?"**
- After controls are applied
- The risk we accept/manage
- Formula: Inherent × (1 - Control %)

### Control Effectiveness
**"How much does this control reduce risk?"**
- Based on industry research
- Never 100% (nothing is perfect)
- Varies by control type

---

## ⚠️ Common Mistakes to Avoid

❌ **Mistake:** Choosing Likelihood = 1 for everything to look good
✅ **Fix:** Be honest about threats in your environment

❌ **Mistake:** Thinking controls eliminate risk (Residual = 0)
✅ **Fix:** All controls have limits, residual risk always exists

❌ **Mistake:** Using Impact = 5 for everything
✅ **Fix:** Calibrate impact based on real business consequences

❌ **Mistake:** Not documenting why you chose those scores
✅ **Fix:** Always add notes explaining your reasoning

---

## 🔢 Math Made Simple

### Step-by-Step Calculation

**Step 1:** Pick Likelihood
```
Example: 4 (happens multiple times per year)
```

**Step 2:** Pick Impact  
```
Example: 5 (could cost >$1M or threaten business)
```

**Step 3:** Multiply for Inherent Risk
```
4 × 5 = 20 (CRITICAL risk)
```

**Step 4:** Pick a Control
```
Example: Encryption (70% effective)
```

**Step 5:** Calculate what REMAINS after control
```
Effectiveness = 70% = 0.70
What remains = 1 - 0.70 = 0.30 (30% of risk remains)
```

**Step 6:** Calculate Residual Risk
```
20 × 0.30 = 6 (MEDIUM risk)
```

**Step 7:** See how much you improved
```
Reduced by: 20 - 6 = 14 points
Percentage: 14/20 = 70% reduction
```

---

## 📈 When to Reassess

🔄 **Quarterly** - Regular reviews for all risks
🔄 **After incidents** - When similar threats materialize  
🔄 **After changes** - New systems, processes, or controls
🔄 **Regulatory changes** - New compliance requirements
🔄 **Major news** - Industry breaches or new threat vectors

---

## 🎯 Decision Matrix

**Residual Risk Level → Action Required**

```
CRITICAL (17+)  → Immediate action, executive attention
HIGH (10-16)    → Prioritize mitigation, quarterly review
MEDIUM (5-9)    → Scheduled remediation, monitor trends
LOW (1-4)       → Accept & document, annual review
```

---

## 🤝 Quick Tips

💡 **Involve Others** - Don't assess risks alone  
💡 **Document Everything** - Future you will thank you  
💡 **Think Worst Case** - For impact assessment  
💡 **Think Realistic** - For likelihood assessment  
💡 **Compare Similar Risks** - Keep scoring consistent  
💡 **Update Regularly** - Threats evolve constantly  

---

## 📝 Cheat Sheet

| What | Formula | Who |
|------|---------|-----|
| **Likelihood** | User picks 1-5 | You |
| **Impact** | User picks 1-5 | You |
| **Inherent** | L × I | System |
| **Control** | User selects | You |
| **Effectiveness** | Predefined % | System |
| **Residual** | Inherent × (1 - Eff) | System |
| **Reduction** | (Inh - Res) / Inh | System |

---

## 🎬 Your Turn!

Try this exercise:

**Threat:** Password Spraying Attack  
**Question 1:** How likely? (Pick 1-5) _____  
**Question 2:** What's the impact? (Pick 1-5) _____  
**Inherent Risk:** _____ × _____ = _____  

**Control:** Multi-Factor Authentication (65% effective)  
**Residual Risk:** _____ × (1 - 0.65) = _____  

**Check your work:**
- If you picked L=4, I=3: Inherent=12, Residual=4.2≈4
- You reduced a HIGH risk (12) to LOW risk (4)! 67% improvement!

---

**Print this page and keep it handy while doing risk assessments!** 📋
