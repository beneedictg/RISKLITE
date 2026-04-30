# 🔑 RiskLite™ - Quick Login Reference

## Demo User Accounts

### 👨‍💼 Admin Account
```
Username: admin
Password: admin123
Role: Administrator
```
**Permissions:** Full Access
- ✅ Create assessments and risks
- ✅ Edit risks
- ✅ Delete assessments and risks
- ✅ Export to CSV/PDF
- ✅ View all data

---

### 📊 Assessor Account
```
Username: assessor
Password: assessor123
Role: Risk Assessor
```
**Permissions:** View & Export
- ❌ Cannot create or edit
- ❌ Cannot delete
- ✅ Export to CSV/PDF
- ✅ View all data

---

### 👁️ Viewer Account
```
Username: viewer
Password: viewer123
Role: Risk Viewer
```
**Permissions:** View Only (Read-Only)
- ❌ Cannot create, edit, or delete
- ❌ Cannot export
- ✅ View all data

---

## Quick Test Workflow

1. **Login as Admin** → Create assessment + Add risks
2. **Logout** → Login as Assessor → Verify can export but not edit
3. **Logout** → Login as Viewer → Verify read-only access

---

## Troubleshooting

**Problem:** Login shows error "Invalid username or password"
**Solution:** Check spelling - usernames and passwords are case-sensitive

**Problem:** Buttons not showing for my role
**Solution:** This is correct! Buttons are hidden based on permissions

**Problem:** Risk count shows 0 even after adding risks
**Solution:** This bug has been fixed - refresh page if issue persists

---

**Note:** All data is stored in browser localStorage and shared between all users on the same browser.
