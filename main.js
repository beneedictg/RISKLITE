const { jsPDF } = window.jspdf;

let assessments = [];
let currentAssessmentId = null;
let currentUser = null;

// Predefined users with roles
const USERS = {
  'admin': { username: 'admin', password: 'admin123', role: 'Admin', fullName: 'Administrator' },
  'assessor': { username: 'assessor', password: 'assessor123', role: 'Assessor', fullName: 'Risk Assessor' },
  'viewer': { username: 'viewer', password: 'viewer123', role: 'Viewer', fullName: 'Risk Viewer' }
};

// Role permissions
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
    canExport: true,
    canView: true
  },
  'Viewer': {
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canExport: false,
    canView: true
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Login
  document.getElementById('login-form').addEventListener('submit', e => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    // Validate credentials
    const user = USERS[username];
    if (!user || user.password !== password) {
      document.getElementById('login-error').textContent = 'Invalid username or password';
      document.getElementById('login-error').classList.remove('hidden');
      return;
    }
    
    // Successful login
    currentUser = user;
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    
    // Update UI with user info
    document.getElementById('user-name').textContent = user.fullName;
    document.getElementById('user-role').textContent = user.role;
    
    loadData();
    applyRoleBasedAccess();
  });

  // Logout
  document.getElementById('logout-btn').addEventListener('click', logout);

  // Buttons
  document.getElementById('new-assessment-btn').addEventListener('click', createNewAssessment);
  document.getElementById('add-risk-btn').addEventListener('click', () => {
    if (!currentAssessmentId) return alert('Select or create an assessment first');
    openWizard(false); // false = add mode
  });
  document.getElementById('delete-assessment-btn').addEventListener('click', deleteCurrentAssessment);
  document.getElementById('close-wizard').addEventListener('click', closeWizard);

  // Export
  document.getElementById('export-csv').addEventListener('click', exportCurrentToCSV);
  document.getElementById('export-pdf').addEventListener('click', exportCurrentToPDF);

  // Check if user is already logged in
  const savedUser = sessionStorage.getItem('currentUser');
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    document.getElementById('user-name').textContent = currentUser.fullName;
    document.getElementById('user-role').textContent = currentUser.role;
    loadData();
    applyRoleBasedAccess();
  }
});

function loadData() {
  const saved = localStorage.getItem('risklite_data_v3');
  if (saved) {
    const data = JSON.parse(saved);
    assessments = data.assessments || [];
    currentAssessmentId = data.currentId || null;
  } else {
    // Seed data
    assessments = [
      {
        id: 'ass-001',
        scope: 'Cloud Banking Application v2.1',
        risks: []
      },
      {
        id: 'ass-002',
        scope: 'Remote Workforce Access Infrastructure',
        risks: []
      }
    ];
    currentAssessmentId = 'ass-001';
  }
  renderAssessmentsList();
  if (currentAssessmentId) loadCurrentAssessment();
  renderGlobalMatrix();
  updateDashboardStats();
}

function saveData() {
  localStorage.setItem('risklite_data_v3', JSON.stringify({
    assessments,
    currentId: currentAssessmentId
  }));
  updateDashboardStats();
  renderAssessmentsList(); // Update risk counts in sidebar
}

function logout() {
  if (!confirm('Are you sure you want to logout?')) return;
  
  currentUser = null;
  sessionStorage.removeItem('currentUser');
  
  document.getElementById('app').classList.add('hidden');
  document.getElementById('login-screen').classList.remove('hidden');
  
  // Clear login form
  document.getElementById('username').value = '';
  document.getElementById('password').value = '';
  document.getElementById('login-error').classList.add('hidden');
}

function applyRoleBasedAccess() {
  if (!currentUser) return;
  
  const permissions = PERMISSIONS[currentUser.role];
  
  // Show/hide and enable/disable buttons based on role
  const newAssessmentBtn = document.getElementById('new-assessment-btn');
  const addRiskBtn = document.getElementById('add-risk-btn');
  const deleteAssessmentBtn = document.getElementById('delete-assessment-btn');
  const exportCsvBtn = document.getElementById('export-csv');
  const exportPdfBtn = document.getElementById('export-pdf');
  
  // Admin can do everything
  if (permissions.canCreate) {
    newAssessmentBtn.style.display = 'inline-block';
    addRiskBtn.style.display = 'inline-block';
  } else {
    newAssessmentBtn.style.display = 'none';
    addRiskBtn.style.display = 'none';
  }
  
  if (permissions.canDelete) {
    deleteAssessmentBtn.style.display = 'inline-block';
  } else {
    deleteAssessmentBtn.style.display = 'none';
  }
  
  if (permissions.canExport) {
    exportCsvBtn.style.display = 'inline-block';
    exportPdfBtn.style.display = 'inline-block';
  } else {
    exportCsvBtn.style.display = 'none';
    exportPdfBtn.style.display = 'none';
  }
  
  // Store permissions globally for use in other modules
  window.userPermissions = permissions;
}

function checkPermission(action) {
  if (!currentUser) return false;
  const permissions = PERMISSIONS[currentUser.role];
  
  switch(action) {
    case 'create': return permissions.canCreate;
    case 'edit': return permissions.canEdit;
    case 'delete': return permissions.canDelete;
    case 'export': return permissions.canExport;
    case 'view': return permissions.canView;
    default: return false;
  }
}

// Render 5x5 risk matrix with all risks plotted
function renderGlobalMatrix() {
  const container = document.getElementById('global-matrix');
  if (!container) return;
  
  container.innerHTML = '';
  
  // Collect all risks from all assessments
  const allRisks = [];
  assessments.forEach(ass => {
    ass.risks.forEach(r => {
      allRisks.push({
        ...r,
        assessmentName: ass.scope
      });
    });
  });
  
  // Create 5x5 matrix (Impact on X-axis, Likelihood on Y-axis)
  for (let l = 5; l >= 1; l--) { // Likelihood from high to low
    for (let i = 1; i <= 5; i++) { // Impact from low to high
      const score = l * i;
      const cell = document.createElement('div');
      cell.className = 'matrix-cell';
      
      // Color based on risk score
      if (score >= 20) cell.style.background = '#991b1b'; // Critical
      else if (score >= 15) cell.style.background = '#dc2626'; // High
      else if (score >= 10) cell.style.background = '#f59e0b'; // Medium-High
      else if (score >= 6) cell.style.background = '#fbbf24'; // Medium
      else cell.style.background = '#10b981'; // Low
      
      cell.textContent = score;
      
      // Find risks that match this cell (residual risk)
      const matchingRisks = allRisks.filter(r => {
        // Calculate which cell the residual risk falls into
        const residualL = Math.ceil(Math.sqrt(r.residual));
        const residualI = Math.ceil(r.residual / residualL);
        return residualL === l && residualI === i;
      });
      
      // Add risk dots
      if (matchingRisks.length > 0) {
        const dot = document.createElement('div');
        dot.className = 'risk-dot';
        dot.textContent = matchingRisks.length;
        dot.title = matchingRisks.map(r => `${r.id}: ${r.threat}`).join('\n');
        cell.appendChild(dot);
      }
      
      container.appendChild(cell);
    }
  }
}

// Dashboard statistics (like SimpleRisk)
function updateDashboardStats() {
  const statsContainer = document.getElementById('dashboard-stats');
  if (!statsContainer) return;
  
  // Collect all risks
  const allRisks = [];
  assessments.forEach(ass => {
    allRisks.push(...ass.risks);
  });
  
  // Calculate stats
  const totalRisks = allRisks.length;
  const openRisks = allRisks.filter(r => r.status === 'Open' || !r.status).length;
  const criticalRisks = allRisks.filter(r => r.residual >= 17).length;
  const highRisks = allRisks.filter(r => r.residual >= 10 && r.residual < 17).length;
  const mediumRisks = allRisks.filter(r => r.residual >= 5 && r.residual < 10).length;
  const lowRisks = allRisks.filter(r => r.residual < 5).length;
  
  // Average residual risk
  const avgResidual = totalRisks > 0 
    ? (allRisks.reduce((sum, r) => sum + r.residual, 0) / totalRisks).toFixed(1)
    : 0;
  
  statsContainer.innerHTML = `
    <div class="stat-card">
      <div class="stat-value">${totalRisks}</div>
      <div class="stat-label">Total Risks</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${openRisks}</div>
      <div class="stat-label">Open Risks</div>
    </div>
    <div class="stat-card critical">
      <div class="stat-value">${criticalRisks}</div>
      <div class="stat-label">Critical</div>
    </div>
    <div class="stat-card high">
      <div class="stat-value">${highRisks}</div>
      <div class="stat-label">High</div>
    </div>
    <div class="stat-card medium">
      <div class="stat-value">${mediumRisks}</div>
      <div class="stat-label">Medium</div>
    </div>
    <div class="stat-card low">
      <div class="stat-value">${lowRisks}</div>
      <div class="stat-label">Low</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${avgResidual}</div>
      <div class="stat-label">Avg Residual</div>
    </div>
  `;
}