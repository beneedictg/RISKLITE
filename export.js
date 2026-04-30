function exportCurrentToCSV() {
  // Check permission
  if (!window.userPermissions?.canExport) {
    alert('You do not have permission to export data.');
    return;
  }
  
  const ass = assessments.find(a => a.id === currentAssessmentId);
  if (!ass || !ass.risks.length) return alert('No risks to export');

  const data = ass.risks.map(r => ({
    'Risk ID': r.id,
    'Scope': ass.scope,
    'Threat': r.threat,
    'Category': r.category || 'Cybersecurity',
    'Control': getControlMapping(r.control).name,
    'Likelihood': r.likelihood || '',
    'Impact': r.impact || '',
    'Inherent Risk': r.inherent,
    'Residual Risk': r.residual,
    'Risk Level': r.residual >= 17 ? 'Critical' : r.residual >= 10 ? 'High' : r.residual >= 5 ? 'Medium' : 'Low',
    'Status': r.status || 'Open',
    'Treatment': r.treatment,
    'Owner': r.owner || '',
    'Due Date': r.dueDate || '',
    'NIST CSF 2.0': r.csfMappings?.join(', ') || '',
    'ISO 27001:2022': r.iso27001?.join(', ') || '',
    'CIS Controls': r.cisControls?.join(', ') || '',
    'Submission Date': r.submissionDate || '',
    'Notes': r.notes || ''
  }));

  const ws = XLSX.utils.json_to_sheet(data);
  
  // Auto-size columns
  const colWidths = [];
  Object.keys(data[0]).forEach((key, i) => {
    const maxLen = Math.max(
      key.length,
      ...data.map(row => String(row[key]).length)
    );
    colWidths.push({ wch: Math.min(maxLen + 2, 50) });
  });
  ws['!cols'] = colWidths;

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Risk Register');
  XLSX.writeFile(wb, `RiskLite_${ass.scope.replace(/\s+/g,'_')}_${new Date().toISOString().split('T')[0]}.csv`, { bookType: 'csv' });
}

function exportCurrentToPDF() {
  // Check permission
  if (!window.userPermissions?.canExport) {
    alert('You do not have permission to export data.');
    return;
  }
  
  const ass = assessments.find(a => a.id === currentAssessmentId);
  if (!ass || !ass.risks.length) return alert('No risks to export');

  const doc = new jsPDF('landscape'); // Use landscape for wider table
  
  // Header
  doc.setFontSize(20);
  doc.setTextColor(0, 82, 204);
  doc.text('RiskLite™ Risk Assessment Report', 20, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text(`Assessment Scope: ${ass.scope}`, 20, 32);
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-GB', { 
    year: 'numeric', month: 'long', day: 'numeric' 
  })}`, 20, 40);
  
  // Executive Summary
  doc.setFontSize(14);
  doc.setTextColor(0, 82, 204);
  doc.text('Executive Summary', 20, 52);
  
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  
  const totalRisks = ass.risks.length;
  const criticalCount = ass.risks.filter(r => r.residual >= 17).length;
  const highCount = ass.risks.filter(r => r.residual >= 10 && r.residual < 17).length;
  const mediumCount = ass.risks.filter(r => r.residual >= 5 && r.residual < 10).length;
  const lowCount = ass.risks.filter(r => r.residual < 5).length;
  const avgInherent = (ass.risks.reduce((sum, r) => sum + r.inherent, 0) / totalRisks).toFixed(1);
  const avgResidual = (ass.risks.reduce((sum, r) => sum + r.residual, 0) / totalRisks).toFixed(1);
  const openRisks = ass.risks.filter(r => r.status === 'Open' || !r.status).length;
  
  doc.text(`Total Risks Identified: ${totalRisks}`, 25, 60);
  doc.text(`• Critical: ${criticalCount}  • High: ${highCount}  • Medium: ${mediumCount}  • Low: ${lowCount}`, 25, 67);
  doc.text(`Average Inherent Risk: ${avgInherent}  |  Average Residual Risk: ${avgResidual}`, 25, 74);
  doc.text(`Open Risks: ${openRisks}  |  Risk Reduction: ${Math.round((1 - avgResidual / avgInherent) * 100)}%`, 25, 81);
  
  // Risk Register Table
  doc.setFontSize(14);
  doc.setTextColor(0, 82, 204);
  doc.text('Detailed Risk Register', 20, 94);
  
  const tableData = ass.risks.map(r => {
    const controlName = getControlMapping(r.control).name;
    const level = r.residual >= 17 ? 'Critical' : r.residual >= 10 ? 'High' : r.residual >= 5 ? 'Medium' : 'Low';
    
    return [
      r.id,
      r.threat.substring(0,50) + (r.threat.length > 50 ? '...' : ''),
      (r.category || 'Cyber').substring(0,15),
      controlName.substring(0,30) + (controlName.length > 30 ? '...' : ''),
      r.likelihood || '—',
      r.impact || '—',
      `${r.inherent}`,
      `${r.residual}`,
      level,
      (r.status || 'Open').substring(0,12),
      r.owner?.substring(0,18) || '—',
      r.dueDate || '—',
      r.treatment.substring(0,10)
    ];
  });

  doc.autoTable({
    startY: 100,
    head: [['ID', 'Threat', 'Category', 'Control', 'L', 'I', 'Inh', 'Res', 'Level', 'Status', 'Owner', 'Due', 'Treatment']],
    body: tableData,
    theme: 'grid',
    headStyles: { 
      fillColor: [0, 82, 204],
      fontSize: 7,
      fontStyle: 'bold'
    },
    styles: { 
      fontSize: 7,
      cellPadding: 1.5
    },
    columnStyles: {
      0: { cellWidth: 15 },  // ID
      1: { cellWidth: 50 },  // Threat
      2: { cellWidth: 18 },  // Category
      3: { cellWidth: 35 },  // Control
      4: { cellWidth: 8, halign: 'center' },  // Likelihood
      5: { cellWidth: 8, halign: 'center' },  // Impact
      6: { cellWidth: 10, halign: 'center' }, // Inherent
      7: { cellWidth: 10, halign: 'center' }, // Residual
      8: { cellWidth: 18, halign: 'center' }, // Level
      9: { cellWidth: 18 },  // Status
      10: { cellWidth: 22 }, // Owner
      11: { cellWidth: 18 }, // Due
      12: { cellWidth: 18 }  // Treatment
    }
  });
  
  // Footer on each page
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text(`RiskLite™ Assessment | Page ${i} of ${pageCount} | Confidential`, 
             doc.internal.pageSize.width / 2, 
             doc.internal.pageSize.height - 10, 
             { align: 'center' });
  }

  const filename = `RiskLite_${ass.scope.replace(/\s+/g,'_')}_${new Date().toISOString().split('T')[0]}.pdf`;
  doc.save(filename);
}