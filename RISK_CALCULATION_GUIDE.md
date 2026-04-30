# RiskLite™ Risk Calculation Methodology

## 📊 Understanding Risk Scoring

RiskLite uses a **Likelihood × Impact** methodology, which is the industry-standard approach used by SimpleRisk, ISO 31000, and NIST.

---

## 🎯 The Three Key Components

### 1. **Likelihood** (User Input: 1-5)
**Definition:** How likely is this threat to occur?

| Score | Rating | Description | Example |
|-------|--------|-------------|---------|
| **1** | Rare | May occur only in exceptional circumstances | Once every 5+ years |
| **2** | Unlikely | Could occur at some time | Once every 2-5 years |
| **3** | Possible | Might occur at some time | Once every 1-2 years |
| **4** | Likely | Will probably occur in most circumstances | Multiple times per year |
| **5** | Almost Certain | Expected to occur frequently | Monthly or more often |

**You Choose This:** Based on your knowledge of the threat and your environment.

---

### 2. **Impact** (User Input: 1-5)
**Definition:** How severe would the consequences be if this threat occurred?

| Score | Rating | Description | Business Impact Examples |
|-------|--------|-------------|--------------------------|
| **1** | Insignificant | Minimal impact | <$10K loss, no downtime, minimal reputation impact |
| **2** | Minor | Small impact, easily recoverable | $10K-$50K loss, <4 hours downtime, minor customer complaints |
| **3** | Moderate | Noticeable impact | $50K-$250K loss, 4-24 hours downtime, media attention |
| **4** | Major | Significant impact | $250K-$1M loss, 1-7 days downtime, regulatory scrutiny |
| **5** | Catastrophic | Severe or devastating impact | >$1M loss, >7 days downtime, business survival threatened |

**You Choose This:** Based on potential financial, operational, reputational, and regulatory consequences.

---

### 3. **Inherent Risk** (Automatic Calculation)
**Definition:** The risk score BEFORE any security controls are applied.

**Formula:**
```
Inherent Risk = Likelihood × Impact
```

**Example:**
- Likelihood = 4 (Likely)
- Impact = 5 (Catastrophic)
- **Inherent Risk = 4 × 5 = 20**

**Risk Levels:**
- **20-25**: Critical (Red)
- **15-19**: High (Orange)
- **10-14**: High (Orange)
- **5-9**: Medium (Yellow)
- **1-4**: Low (Green)

---

## 🛡️ Security Controls & Risk Reduction

### 4. **Control Effectiveness** (Predefined in System)

Each security control in RiskLite has a predefined **effectiveness percentage** based on industry standards:

| Control | Effectiveness | Why? |
|---------|---------------|------|
| **Encryption** | 70% | Strong technical control, significantly reduces data breach impact |
| **Multi-Factor Authentication (MFA)** | 65% | Highly effective against credential compromise |
| **Endpoint Detection & Response (EDR)** | 65% | Advanced threat detection and response |
| **Web Application Firewall (WAF)** | 60% | Good protection for web-based threats |
| **Patch Management** | 60% | Prevents exploitation of known vulnerabilities |
| **Secure Development** | 60% | Prevents vulnerabilities from being introduced |
| **IAM (Identity & Access Mgmt)** | 60% | Strong access controls |
| **Monitoring/SIEM** | 55% | Detects threats but doesn't prevent them |
| **Next-Gen Firewall** | 55% | Good network protection |
| **Email Security Gateway** | 55% | Reduces phishing and malware |
| **Access Control** | 55% | Limits attack surface |
| **IDS/IPS** | 55% | Detects and blocks network attacks |
| **CASB (Cloud Security)** | 55% | Monitors cloud application usage |
| **Penetration Testing** | 50% | Identifies vulnerabilities proactively |
| **Physical Security** | 50% | Prevents physical access |
| **Network Segmentation** | 50% | Limits lateral movement |
| **DLP (Data Loss Prevention)** | 50% | Monitors data movement |
| **Security Awareness Training** | 45% | Reduces human error but not foolproof |
| **Vulnerability Scanning** | 45% | Identifies issues but doesn't fix them |
| **Third-Party Risk Mgmt** | 45% | Limited control over vendors |
| **Backup & Recovery** | 40% | Reduces impact but doesn't prevent attacks |
| **Incident Response Plan** | 35% | Reactive, not preventative |
| **None** | 0% | No controls = no risk reduction |

**Note:** These percentages are based on:
- NIST Cybersecurity Framework effectiveness studies
- Industry best practices
- Real-world breach data
- Security control maturity models

---

### 5. **Residual Risk** (Automatic Calculation)
**Definition:** The risk score AFTER applying security controls.

**Formula:**
```
Residual Risk = Inherent Risk × (1 - Control Effectiveness)
```

**Important:** The result is rounded and minimum value is 1.

---

## 📝 Complete Example

### Scenario: Ransomware Attack on Healthcare System

#### Step 1: Assess Likelihood
**Question:** How likely is a ransomware attack?
- Healthcare is frequently targeted
- Recent attacks in the news
- Known vulnerabilities exist

**Your Choice:** Likelihood = **4** (Likely)

#### Step 2: Assess Impact
**Question:** What would be the impact?
- Patient care disruption
- HIPAA breach potential
- Ransom payment cost
- Reputation damage
- Regulatory fines

**Your Choice:** Impact = **5** (Catastrophic)

#### Step 3: Calculate Inherent Risk
```
Inherent Risk = Likelihood × Impact
Inherent Risk = 4 × 5 = 20
```
**Result:** 20 = **Critical** (highest severity)

#### Step 4: Select Control
You choose: **"Secure Backups & Disaster Recovery"**
- Control Effectiveness = 40%

**Why only 40%?** 
- Backups help you recover, but don't prevent the attack
- Doesn't stop the ransomware from executing
- Reduces impact but not likelihood

#### Step 5: Calculate Residual Risk
```
Residual Risk = Inherent Risk × (1 - Control Effectiveness)
Residual Risk = 20 × (1 - 0.40)
Residual Risk = 20 × 0.60
Residual Risk = 12
```
**Result:** 12 = **High** (still significant, but reduced from Critical)

#### Risk Reduction
```
Risk Reduction = (Inherent Risk - Residual Risk) / Inherent Risk × 100%
Risk Reduction = (20 - 12) / 20 × 100%
Risk Reduction = 40%
```
**You've reduced the risk by 40%!**

---

## 🎨 Visual Representation

### Before Controls (Inherent Risk = 20)
```
█████████████████████ 20 - CRITICAL
```

### After Backup Control (Residual Risk = 12)
```
████████████ 12 - HIGH
```

### Risk Reduction
```
█████████ 8 points reduced (40% improvement)
```

---

## 💡 Real-World Examples

### Example 1: Phishing Attack

| Step | Value | Calculation |
|------|-------|-------------|
| Likelihood | 5 (Almost Certain - daily phishing emails) | - |
| Impact | 3 (Moderate - credential theft) | - |
| **Inherent Risk** | **15** | 5 × 3 = 15 (High) |
| Control | Security Awareness Training (45% effective) | - |
| **Residual Risk** | **8** | 15 × (1 - 0.45) = 15 × 0.55 = 8.25 ≈ 8 (Medium) |
| Risk Reduction | 47% | (15 - 8) / 15 = 46.7% |

**Interpretation:** Even with training, phishing remains a moderate risk because training is only 45% effective (humans still make mistakes).

---

### Example 2: Cloud Misconfiguration

| Step | Value | Calculation |
|------|-------|-------------|
| Likelihood | 3 (Possible - complex cloud setup) | - |
| Impact | 4 (Major - data exposure) | - |
| **Inherent Risk** | **12** | 3 × 4 = 12 (High) |
| Control | CASB - Cloud Security Broker (55% effective) | - |
| **Residual Risk** | **5** | 12 × (1 - 0.55) = 12 × 0.45 = 5.4 ≈ 5 (Medium) |
| Risk Reduction | 58% | (12 - 5) / 12 = 58.3% |

**Interpretation:** CASB provides good visibility and control, reducing the risk to an acceptable level.

---

### Example 3: Insider Threat (Malicious)

| Step | Value | Calculation |
|------|-------|-------------|
| Likelihood | 2 (Unlikely - rare occurrence) | - |
| Impact | 5 (Catastrophic - full access abuse) | - |
| **Inherent Risk** | **10** | 2 × 5 = 10 (High) |
| Control | IAM + Access Control (60% effective) | - |
| **Residual Risk** | **4** | 10 × (1 - 0.60) = 10 × 0.40 = 4 (Low) |
| Risk Reduction | 60% | (10 - 4) / 10 = 60% |

**Interpretation:** Strong access controls significantly limit what an insider can do even if they go rogue.

---

### Example 4: SQL Injection Attack

| Step | Value | Calculation |
|------|-------|-------------|
| Likelihood | 4 (Likely - common attack) | - |
| Impact | 4 (Major - database compromise) | - |
| **Inherent Risk** | **16** | 4 × 4 = 16 (High) |
| Control | Web Application Firewall (60% effective) | - |
| **Residual Risk** | **6** | 16 × (1 - 0.60) = 16 × 0.40 = 6.4 ≈ 6 (Medium) |
| Risk Reduction | 63% | (16 - 6) / 16 = 62.5% |

**Interpretation:** WAF provides strong protection but doesn't eliminate the risk entirely.

---

## 🤔 Frequently Asked Questions

### Q1: Why doesn't any control have 100% effectiveness?
**A:** No security control is perfect. Even the best controls can:
- Be misconfigured
- Have zero-day vulnerabilities
- Be bypassed by sophisticated attackers
- Fail due to human error

### Q2: Can I use multiple controls?
**A:** Currently, RiskLite selects one primary control per risk. In real-world scenarios, you'd layer multiple controls (defense in depth). The single control represents your PRIMARY mitigation strategy.

### Q3: Why is residual risk never zero?
**A:** Because true zero risk doesn't exist in cybersecurity. There's always:
- Residual risk after controls
- Risk of control failure
- Emerging threats not yet addressed
- Human error factors

### Q4: How do I choose between controls with similar effectiveness?
**A:** Consider:
- **Cost:** Implementation and maintenance
- **Feasibility:** Technical capability to implement
- **Coverage:** How well it addresses the specific threat
- **Maturity:** Your organization's ability to manage it

### Q5: What if I have a control that's not listed?
**A:** Choose the closest match or:
- Select "None" if truly no applicable control exists
- Use the most similar control type
- Document the actual control in the "Notes" field

---

## 📊 The 5×5 Risk Matrix

The risk scores map to a color-coded matrix:

```
        Impact →
        1    2    3    4    5
    5   5   10   15   20   25
L   4   4    8   12   16   20
i   3   3    6    9   12   15
k   2   2    4    6    8   10
e   1   1    2    3    4    5
    ↑

Color Key:
1-4:   🟢 Low
5-9:   🟡 Medium  
10-16: 🟠 High
17-25: 🔴 Critical
```

---

## ✅ Summary

1. **You assess Likelihood (1-5)** based on how often the threat could occur
2. **You assess Impact (1-5)** based on potential damage
3. **System calculates Inherent Risk** = Likelihood × Impact
4. **You select a Security Control** from the library
5. **System applies Control Effectiveness** (predefined percentage)
6. **System calculates Residual Risk** = Inherent Risk × (1 - Effectiveness)
7. **You see Risk Reduction** = How much the control helped

---

## 🎯 Best Practices

✅ **Be Realistic** - Don't underestimate likelihood or impact to make numbers look better

✅ **Consider Context** - A "likely" threat in your industry might be "rare" elsewhere

✅ **Document Assumptions** - Use the Notes field to explain your likelihood/impact choices

✅ **Review Regularly** - Threat landscapes change, update scores quarterly

✅ **Get Input** - Involve technical teams in scoring for accuracy

✅ **Accept Residual Risk** - No control eliminates risk completely

---

## 📚 Further Reading

- **NIST SP 800-30** - Guide for Conducting Risk Assessments
- **ISO 31000:2018** - Risk Management Guidelines
- **FAIR (Factor Analysis of Information Risk)** - Quantitative risk analysis
- **SimpleRisk Documentation** - Industry standard GRC platform

---

**Questions?** Review this document alongside your risk assessments to understand where each number comes from!
