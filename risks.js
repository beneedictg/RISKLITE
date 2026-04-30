function renderRisksTable(risks) {
  const tbody = document.querySelector('#risk-table tbody');
  tbody.innerHTML = '';

  if (risks.length === 0) {
    tbody.innerHTML = '<tr><td colspan="15" style="text-align:center; padding:2rem; color:#6b7280;">No risks added yet. Click "Add Risk" to create your first risk assessment.</td></tr>';
    return;
  }

  // Check permissions
  const canEdit = window.userPermissions?.canEdit || false;
  const canDelete = window.userPermissions?.canDelete || false;

  risks.forEach(r => {
    const level = r.residual >= 17 ? 'Critical' :
                  r.residual >= 10 ? 'High' :
                  r.residual >= 5  ? 'Medium' : 'Low';
    const levelClass = `status-${level.toLowerCase()}`;

    // Status badge styling
    const statusClass = r.status === 'Open' ? 'status-open' : 
                       r.status === 'In Progress' ? 'status-progress' :
                       r.status === 'Closed' ? 'status-closed' : 'status-accepted';

    // Build action buttons based on permissions
    let actionButtons = '';
    if (canEdit) {
      actionButtons += `<button class="btn small" onclick="editRisk('${r.id}')">Edit</button>`;
    }
    if (canDelete) {
      actionButtons += `<button class="btn-danger small" onclick="deleteRisk('${r.id}')">Delete</button>`;
    }
    if (!canEdit && !canDelete) {
      actionButtons = '<span style="color:#9ca3af;">No actions</span>';
    }

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${r.id}</strong></td>
      <td>${r.threat}</td>
      <td>${r.category || 'Cybersecurity'}</td>
      <td>${getControlMapping(r.control).name}</td>
      <td class="text-center">${r.likelihood || '—'}</td>
      <td class="text-center">${r.impact || '—'}</td>
      <td class="text-center"><strong>${r.inherent}</strong></td>
      <td class="text-center"><strong>${r.residual}</strong></td>
      <td><span class="status ${levelClass}">${level}</span></td>
      <td><span class="status-badge ${statusClass}">${r.status || 'Open'}</span></td>
      <td>${r.owner || '—'}</td>
      <td>${r.dueDate || '—'}</td>
      <td>${r.treatment}</td>
      <td class="nist-column">${r.csfMappings?.join(', ') || '—'}</td>
      <td class="actions-column">${actionButtons}</td>
    `;
    tbody.appendChild(tr);
  });
}

window.deleteRisk = function(riskId) {
  // Check permission
  if (!window.userPermissions?.canDelete) {
    alert('You do not have permission to delete risks.');
    return;
  }
  
  if (!confirm('Delete this risk? This action cannot be undone.')) return;
  const ass = assessments.find(a => a.id === currentAssessmentId);
  if (!ass) return;
  ass.risks = ass.risks.filter(r => r.id !== riskId);
  saveData();
  renderRisksTable(ass.risks);
  renderGlobalMatrix();
};

window.editRisk = function(riskId) {
  // Check permission
  if (!window.userPermissions?.canEdit) {
    alert('You do not have permission to edit risks.');
    return;
  }
  
  const ass = assessments.find(a => a.id === currentAssessmentId);
  if (!ass) return;

  const risk = ass.risks.find(r => r.id === riskId);
  if (!risk) return alert('Risk not found');

  wizardData = { ...risk };
  isEditMode = true;
  editingRiskId = riskId;

  openWizard(true); // true = edit mode
  document.getElementById('wizard-title').textContent = `Edit Risk ${riskId}`;
};