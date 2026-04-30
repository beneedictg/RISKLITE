let currentStep = 1;
let wizardData = {};
let isEditMode = false;
let editingRiskId = null;

const wizardSteps = [
  { id: 1, title: 'Threat & Control' },
  { id: 2, title: 'Scoring' },
  { id: 3, title: 'Treatment & Details' },
  { id: 4, title: 'Summary & Confirm' }
];

function openWizard(edit = false) {
  isEditMode = edit;
  document.getElementById('wizard-modal').classList.remove('hidden');
  currentStep = 1;
  if (!edit) wizardData = {};
  renderWizardStep();
}

function closeWizard() {
  document.getElementById('wizard-modal').classList.add('hidden');
  isEditMode = false;
  editingRiskId = null;
  wizardData = {};
  document.getElementById('wizard-title').textContent = 'New Risk';
}

function renderWizardStep() {
  const content = document.getElementById('wizard-content');
  const stepsContainer = document.getElementById('wizard-steps');

  stepsContainer.innerHTML = wizardSteps.map(s => `
    <div class="step ${s.id < currentStep ? 'completed' : s.id === currentStep ? 'active' : ''}">
      ${s.id < currentStep ? '✓' : s.id}
    </div>
  `).join('');

  let html = '';

  if (currentStep === 1) {
    // Group threats by category
    const categories = getUniqueThreatCategories();
    const threatsHtml = categories.map(cat => {
      const threats = getThreatsByCategory(cat);
      return `
        <optgroup label="${cat}">
          ${threats.map(t => `<option value="${t.id}" ${wizardData.threatId === t.id ? 'selected' : ''}>${t.name}</option>`).join('')}
        </optgroup>
      `;
    }).join('');

    html = `
      <label>Threat / Risk Event</label>
      <select id="threat">
        ${threatsHtml}
      </select>
      <small class="help-text" id="threat-description">Select a threat to see description</small>

      <label>Risk Category</label>
      <select id="risk-category">
        ${riskCategories.map(cat => `<option ${wizardData.category === cat ? 'selected' : ''}>${cat}</option>`).join('')}
      </select>

      <label>Mitigating Control</label>
      <select id="control">
        <option value="None" ${wizardData.control === 'None' ? 'selected' : ''}>None (Inherent Risk Only)</option>
        ${Object.keys(controlLibrary).filter(k => k !== 'None').map(key => {
          const ctrl = controlLibrary[key];
          return `<option value="${key}" ${wizardData.control === key ? 'selected' : ''}>${ctrl.name}</option>`;
        }).join('')}
      </select>
      <small class="help-text" id="control-description">Select a control to see details</small>

      <div class="wizard-actions">
        <button class="btn" onclick="nextStep()">Next →</button>
      </div>
    `;

    // Add event listeners for descriptions after rendering
    setTimeout(() => {
      const threatSelect = document.getElementById('threat');
      const controlSelect = document.getElementById('control');
      
      threatSelect.addEventListener('change', () => {
        const threat = getThreatById(threatSelect.value);
        document.getElementById('threat-description').textContent = threat ? threat.description : '';
      });
      
      controlSelect.addEventListener('change', () => {
        const control = getControlMapping(controlSelect.value);
        document.getElementById('control-description').textContent = control ? control.description : '';
      });
      
      // Show initial descriptions
      if (wizardData.threatId) {
        const threat = getThreatById(wizardData.threatId);
        if (threat) document.getElementById('threat-description').textContent = threat.description;
      }
      if (wizardData.control) {
        const control = getControlMapping(wizardData.control);
        if (control) document.getElementById('control-description').textContent = control.description;
      }
    }, 100);
  } else if (currentStep === 2) {
    html = `
      <label>Likelihood (1–5)</label>
      <select id="likelihood">
        <option value="1" ${wizardData.likelihood === 1 ? 'selected' : ''}>1 – Rare</option>
        <option value="2" ${wizardData.likelihood === 2 ? 'selected' : ''}>2 – Unlikely</option>
        <option value="3" ${wizardData.likelihood === 3 ? 'selected' : ''}>3 – Possible</option>
        <option value="4" ${wizardData.likelihood === 4 ? 'selected' : ''}>4 – Likely</option>
        <option value="5" ${wizardData.likelihood === 5 ? 'selected' : ''}>5 – Almost Certain</option>
      </select>

      <label>Impact (1–5)</label>
      <select id="impact">
        <option value="1" ${wizardData.impact === 1 ? 'selected' : ''}>1 – Insignificant</option>
        <option value="2" ${wizardData.impact === 2 ? 'selected' : ''}>2 – Minor</option>
        <option value="3" ${wizardData.impact === 3 ? 'selected' : ''}>3 – Moderate</option>
        <option value="4" ${wizardData.impact === 4 ? 'selected' : ''}>4 – Major</option>
        <option value="5" ${wizardData.impact === 5 ? 'selected' : ''}>5 – Catastrophic</option>
      </select>

      <div id="score-display" style="margin:1.5rem 0; text-align:center; font-size:2.4rem; font-weight:700;"></div>

      <div class="wizard-actions">
        <button class="btn-back" onclick="prevStep()">← Back</button>
        <button class="btn" onclick="nextStep()">Next →</button>
      </div>
    `;

    // Live score update
    const updateScore = () => {
      const l = Number(document.getElementById('likelihood').value);
      const i = Number(document.getElementById('impact').value);
      document.getElementById('score-display').textContent = l * i;
    };
    setTimeout(() => {
      document.getElementById('likelihood').addEventListener('change', updateScore);
      document.getElementById('impact').addEventListener('change', updateScore);
      updateScore();
    }, 100);
  } else if (currentStep === 3) {
    html = `
      <label>Risk Status</label>
      <select id="status">
        ${riskStatuses.map(status => `<option ${wizardData.status === status ? 'selected' : ''}>${status}</option>`).join('')}
      </select>

      <label>Treatment Strategy</label>
      <select id="treatment">
        <option ${wizardData.treatment === 'Mitigate' ? 'selected' : ''}>Mitigate</option>
        <option ${wizardData.treatment === 'Accept' ? 'selected' : ''}>Accept</option>
        <option ${wizardData.treatment === 'Transfer' ? 'selected' : ''}>Transfer</option>
        <option ${wizardData.treatment === 'Avoid' ? 'selected' : ''}>Avoid</option>
      </select>

      <label>Risk Owner / Responsible Person</label>
      <input type="text" id="owner" value="${wizardData.owner || ''}" placeholder="Name, team, or department" />

      <label>Due Date</label>
      <input type="date" id="dueDate" value="${wizardData.dueDate || ''}" />

      <label>Notes / Mitigation Actions</label>
      <textarea id="notes" rows="4" placeholder="Planned actions, current status, comments...">${wizardData.notes || ''}</textarea>

      <div class="wizard-actions">
        <button class="btn-back" onclick="prevStep()">← Back</button>
        <button class="btn" onclick="nextStep()">Confirm →</button>
      </div>
    `;
  } else if (currentStep === 4) {
    const mapping = getControlMapping(wizardData.control || 'None');
    const riskLevel = wizardData.residual >= 17 ? 'Critical' : 
                     wizardData.residual >= 10 ? 'High' : 
                     wizardData.residual >= 5 ? 'Medium' : 'Low';
    html = `
      <h3>Risk Assessment Summary</h3>
      ${isEditMode ? `<p><strong>Editing Risk:</strong> ${editingRiskId}</p>` : ''}
      
      <div class="summary-section">
        <h4>Threat & Control</h4>
        <p><strong>Threat:</strong> ${wizardData.threat || '—'}</p>
        <p><strong>Category:</strong> ${wizardData.category || '—'}</p>
        <p><strong>Control:</strong> ${mapping.name || 'None'}</p>
      </div>

      <div class="summary-section">
        <h4>Risk Scoring</h4>
        <p><strong>Likelihood:</strong> ${wizardData.likelihood || '—'} | <strong>Impact:</strong> ${wizardData.impact || '—'}</p>
        <p><strong>Inherent Risk:</strong> ${wizardData.inherent || '—'}</p>
        <p><strong>Residual Risk:</strong> ${wizardData.residual || '—'} <span class="status status-${riskLevel.toLowerCase()}">${riskLevel}</span></p>
        <p><strong>Risk Reduction:</strong> ${wizardData.inherent && wizardData.residual ? Math.round((1 - wizardData.residual / wizardData.inherent) * 100) : 0}%</p>
      </div>

      <div class="summary-section">
        <h4>Treatment Plan</h4>
        <p><strong>Status:</strong> ${wizardData.status || 'Open'}</p>
        <p><strong>Treatment:</strong> ${wizardData.treatment || '—'}</p>
        <p><strong>Owner:</strong> ${wizardData.owner || '—'}</p>
        <p><strong>Due Date:</strong> ${wizardData.dueDate || '—'}</p>
      </div>

      <div class="summary-section">
        <h4>Framework Mappings</h4>
        <p><strong>NIST CSF 2.0:</strong> ${mapping.csf?.join(', ') || '—'}</p>
        <p><strong>ISO 27001:2022:</strong> ${mapping.iso27001?.join(', ') || '—'}</p>
        <p><strong>CIS Controls:</strong> ${mapping.cisControls?.join(', ') || '—'}</p>
      </div>

      ${wizardData.notes ? `
      <div class="summary-section">
        <h4>Notes</h4>
        <p>${wizardData.notes.substring(0,200)}${wizardData.notes.length > 200 ? '...' : ''}</p>
      </div>
      ` : ''}

      <div class="wizard-actions">
        <button class="btn-back" onclick="prevStep()">← Back</button>
        <button class="btn" onclick="saveRisk()">💾 Save${isEditMode ? ' Changes' : ' Risk'}</button>
      </div>
    `;
  }

  content.innerHTML = html;
}

function nextStep() {
  if (currentStep === 1) {
    const threatId = document.getElementById('threat').value;
    const threat = getThreatById(threatId);
    wizardData.threatId = threatId;
    wizardData.threat = threat ? threat.name : threatId;
    wizardData.category = document.getElementById('risk-category').value;
    wizardData.control = document.getElementById('control').value;
  } else if (currentStep === 2) {
    wizardData.likelihood = Number(document.getElementById('likelihood').value);
    wizardData.impact = Number(document.getElementById('impact').value);
    wizardData.inherent = wizardData.likelihood * wizardData.impact;
    wizardData.residual = calculateResidual(wizardData.inherent, wizardData.control);
  } else if (currentStep === 3) {
    wizardData.status = document.getElementById('status').value;
    wizardData.treatment = document.getElementById('treatment').value;
    wizardData.owner = document.getElementById('owner').value.trim();
    wizardData.dueDate = document.getElementById('dueDate').value;
    wizardData.notes = document.getElementById('notes').value.trim();
  }

  if (currentStep < 4) {
    currentStep++;
    renderWizardStep();
  }
}

function prevStep() {
  if (currentStep > 1) {
    currentStep--;
    renderWizardStep();
  }
}

function saveRisk() {
  // Check permission
  if (isEditMode && !window.userPermissions?.canEdit) {
    alert('You do not have permission to edit risks.');
    closeWizard();
    return;
  }
  if (!isEditMode && !window.userPermissions?.canCreate) {
    alert('You do not have permission to create risks.');
    closeWizard();
    return;
  }
  
  const ass = assessments.find(a => a.id === currentAssessmentId);
  if (!ass) return alert('No assessment selected');

  const mapping = getControlMapping(wizardData.control || 'None');

  const riskData = {
    threat: wizardData.threat,
    threatId: wizardData.threatId,
    category: wizardData.category || 'Cybersecurity',
    control: wizardData.control,
    likelihood: wizardData.likelihood,
    impact: wizardData.impact,
    inherent: wizardData.inherent,
    residual: wizardData.residual,
    status: wizardData.status || 'Open',
    treatment: wizardData.treatment,
    owner: wizardData.owner,
    dueDate: wizardData.dueDate,
    notes: wizardData.notes,
    csfMappings: mapping.csf,
    iso27001: mapping.iso27001,
    cisControls: mapping.cisControls || [],
    submissionDate: new Date().toISOString().split('T')[0]
  };

  if (isEditMode) {
    const idx = ass.risks.findIndex(r => r.id === editingRiskId);
    if (idx !== -1) {
      ass.risks[idx] = { ...ass.risks[idx], ...riskData }; // keep id
    }
  } else {
    riskData.id = `R-${String(ass.risks.length + 1).padStart(3, '0')}`;
    ass.risks.push(riskData);
  }

  saveData();
  renderRisksTable(ass.risks);
  renderGlobalMatrix();
  closeWizard();
  alert(isEditMode ? '✓ Risk updated successfully' : '✓ Risk added successfully');
}

function calculateResidual(inherent, control) {
  const mapping = getControlMapping(control);
  const effectiveness = mapping.effectiveness || 0;
  
  // Calculate residual risk: inherent × (1 - effectiveness)
  // Ensure minimum residual risk of 1
  return Math.max(1, Math.round(inherent * (1 - effectiveness)));
}