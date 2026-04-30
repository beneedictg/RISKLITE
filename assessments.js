function renderAssessmentsList() {
  const container = document.getElementById('sidebar-assessments');
  container.innerHTML = '';
  
  if (assessments.length === 0) {
    container.innerHTML = '<p style="color:#9ca3af; font-size:0.9rem; padding:1rem 0;">No assessments yet</p>';
    return;
  }
  
  assessments.forEach(ass => {
    const div = document.createElement('div');
    div.className = `assessment-item ${ass.id === currentAssessmentId ? 'active' : ''}`;
    
    // Get actual risk count
    const riskCount = ass.risks?.length || 0;
    
    div.innerHTML = `
      <div class="assessment-name">${ass.scope}</div>
      <div class="assessment-stats">${riskCount} risk${riskCount !== 1 ? 's' : ''}</div>
    `;
    div.onclick = () => {
      currentAssessmentId = ass.id;
      saveData();
      renderAssessmentsList();
      loadCurrentAssessment();
      renderGlobalMatrix();
    };
    container.appendChild(div);
  });
}

function createNewAssessment() {
  // Check permission
  if (!window.userPermissions?.canCreate) {
    alert('You do not have permission to create assessments.');
    return;
  }
  
  const scope = prompt('Enter assessment scope (asset / system / process / project):');
  if (!scope?.trim()) return;
  
  const newAss = {
    id: 'ass-' + Date.now().toString(36).slice(0,8),
    scope: scope.trim(),
    risks: []
  };
  assessments.push(newAss);
  currentAssessmentId = newAss.id;
  saveData();
  renderAssessmentsList();
  loadCurrentAssessment();
  renderGlobalMatrix();
}

function deleteCurrentAssessment() {
  // Check permission
  if (!window.userPermissions?.canDelete) {
    alert('You do not have permission to delete assessments.');
    return;
  }
  
  if (!currentAssessmentId) return;
  if (!confirm('Delete this assessment and ALL its risks? This cannot be undone.')) return;

  assessments = assessments.filter(a => a.id !== currentAssessmentId);
  currentAssessmentId = assessments.length > 0 ? assessments[0].id : null;
  saveData();
  renderAssessmentsList();
  loadCurrentAssessment();
  renderGlobalMatrix();
}

function loadCurrentAssessment() {
  const ass = assessments.find(a => a.id === currentAssessmentId);
  if (!ass) {
    document.getElementById('current-scope-title').textContent = 'No assessment selected';
    document.querySelector('#risk-table tbody').innerHTML = '<tr><td colspan="15" style="text-align:center; padding:2rem;">Select or create an assessment</td></tr>';
    return;
  }
  document.getElementById('current-scope-title').textContent = ass.scope;
  renderRisksTable(ass.risks);
}