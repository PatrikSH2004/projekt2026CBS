// ============================================================
// Patient view renderer
// Same data as the clinical view, presented differently.
// Layout and content will be specified and filled in once
// the patient view design requirements are confirmed.
// ============================================================

export function renderPatientResults(d, filters, searchKey) {
    const io = d.intraoperative_data;
    const oc = d.outcomes;

    const tags = [
        d.filter_hospital, d.filter_anesthesia_type, d.filter_sex,
        d.filter_age_group, d.filter_asa_group,
    ].filter(Boolean).map(t => `<span class="meta-tag">${t}</span>`).join('');

    // ── Placeholder layout ──
    // Replace the contents of #main below once the patient
    // view presentation requirements are provided.
    document.getElementById('main').innerHTML = `
        <div class="results-header">
            <div>
                <div class="results-title">Procedure information</div>
                <div class="results-name">${d.surgery_name}</div>
                <div class="results-meta">${tags}</div>
            </div>
            <div class="results-n">
                <div class="n-value">${d.n}</div>
                <div class="n-label">patients (n)</div>
            </div>
        </div>

        <div style="
            background: white;
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 40px;
            text-align: center;
            color: var(--text-2);
            font-size: 14px;
            line-height: 1.7;
        ">
            <div style="font-size: 32px; margin-bottom: 16px;">🏥</div>
            <div style="font-weight: 600; font-size: 16px; color: var(--text); margin-bottom: 8px;">
                Patient view coming soon
            </div>
            Data has been retrieved successfully for <strong>${d.surgery_name}</strong>.<br>
            The patient-friendly layout will be added here once the design requirements are confirmed.
        </div>`;
}