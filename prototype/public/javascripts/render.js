// ── Formatting helpers ──

// Format a proportion (0.0–1.0) as a percentage with a bar visual.
function pct(v) {
    if (v === null || v === undefined) {
        return '<span class="row-value na">N/A</span>';
    }
    const p = Math.round(v * 100);
    return `
        <div class="pct-bar-wrap">
            <div class="pct-bar">
                <div class="pct-bar-fill" style="width:${p}%"></div>
            </div>
            <span class="row-value pct">${p}%</span>
        </div>`;
}

// Format a median [IQR] value. decimals controls decimal places.
function iqr(med, lo, hi, decimals = 0) {
    if (med === null || med === undefined) {
        return '<span class="row-value na">N/A</span>';
    }
    const fmt = v => decimals > 0 ? Number(v).toFixed(decimals) : Math.round(v);
    return `
        <span class="row-value iqr">
            ${fmt(med)}
            <span class="iqr-bracket">[${fmt(lo)};${fmt(hi)}]</span>
        </span>`;
}

// ── Card builders ──

function cardAnaesthesia(io) {
    return `
        <div class="category-card">
            <div class="card-header">
                <div class="card-icon" style="background:#e8f1f8">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
                              stroke="#1a4a6b" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                </div>
                <div class="card-title">Anaesthesia</div>
            </div>
            <div class="card-body">
                <div class="data-row">
                    <div class="row-label">Most used opioid</div>
                    <span class="row-value">
                        ${io.most_used_opioid}
                        <span style="color:var(--text-3);font-size:11px">
                            (${Math.round(io.most_used_opioid_pct * 100)}%)
                        </span>
                    </span>
                </div>
                <div class="data-row"><div class="row-label">General anaesthesia</div>${pct(io.general_anesthesia_pct)}</div>
                <div class="data-row"><div class="row-label">Peripheral nerve block</div>${pct(io.peripheral_nerve_block_pct)}</div>
                <div class="data-row"><div class="row-label">Epidural</div>${pct(io.epidural_pct)}</div>
                <div class="data-row"><div class="row-label">Spinal</div>${pct(io.spinal_pct)}</div>
            </div>
        </div>`;
}

function cardAnalgesics(io) {
    return `
        <div class="category-card">
            <div class="card-header">
                <div class="card-icon" style="background:#edf7ee">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                        <path d="M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2h-4M9 3a2 2 0 004 0M9 3a2 2 0 014 0M9 12h6M12 9v6"
                              stroke="#2d7a45" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <div class="card-title">Analgesics &amp; Antiemetics</div>
            </div>
            <div class="card-body">
                <div class="data-row"><div class="row-label">Local infiltration</div>${pct(io.local_infiltration_pct)}</div>
                <div class="data-row"><div class="row-label">Intraop. paracetamol</div>${pct(io.intraop_paracetamol_pct)}</div>
                <div class="data-row"><div class="row-label">Intraop. NSAID</div>${pct(io.intraop_nsaid_pct)}</div>
                <div class="data-row"><div class="row-label">Intraop. glucocorticoids (high-dose)</div>${pct(io.intraop_gluco_high_pct)}</div>
                <div class="data-row"><div class="row-label">Intraop. glucocorticoids (low-dose)</div>${pct(io.intraop_gluco_low_pct)}</div>
                <div class="data-row"><div class="row-label">Intraop. ondansetron</div>${pct(io.intraop_ondansetron_pct)}</div>
                <div class="data-row"><div class="row-label">Postop. paracetamol</div>${pct(io.postop_paracetamol_pct)}</div>
                <div class="data-row"><div class="row-label">Postop. NSAID</div>${pct(io.postop_nsaid_pct)}</div>
                <div class="data-row"><div class="row-label">Postop. epidural</div>${pct(io.postop_epidural_pct)}</div>
                <div class="data-row"><div class="row-label">Postop. nerve block</div>${pct(io.postop_nerveblock_pct)}</div>
            </div>
        </div>`;
}

function cardTimes(io, oc) {
    return `
        <div class="category-card">
            <div class="card-header">
                <div class="card-icon" style="background:#fef3e2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="9" stroke="#b45309" stroke-width="1.5"/>
                        <path d="M12 7v5l3 3" stroke="#b45309" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <div class="card-title">Procedure &amp; Recovery times</div>
            </div>
            <div class="card-body">
                <div class="data-row">
                    <div class="row-label">Surgery length</div>
                    <div style="display:flex;align-items:center;gap:4px">
                        ${iqr(io.surgery_length_min_median, io.surgery_length_min_iqr_low, io.surgery_length_min_iqr_high)}
                        <span style="font-family:var(--mono);font-size:10px;color:var(--text-3)">min</span>
                    </div>
                </div>
                <div class="data-row">
                    <div class="row-label">PACU stay</div>
                    <div style="display:flex;align-items:center;gap:4px">
                        ${iqr(io.pacu_stay_min_median, io.pacu_stay_min_iqr_low, io.pacu_stay_min_iqr_high)}
                        <span style="font-family:var(--mono);font-size:10px;color:var(--text-3)">min</span>
                    </div>
                </div>
                <div class="data-row">
                    <div class="row-label">Postoperative LOS</div>
                    <div style="display:flex;align-items:center;gap:4px">
                        ${iqr(oc.postop_los_hours_median, oc.postop_los_hours_iqr_low, oc.postop_los_hours_iqr_high)}
                        <span style="font-family:var(--mono);font-size:10px;color:var(--text-3)">hrs</span>
                    </div>
                </div>
            </div>
        </div>`;
}

function cardPain(oc) {
    return `
        <div class="category-card">
            <div class="card-header">
                <div class="card-icon" style="background:#fde8e8">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14v-4m0-4h.01"
                              stroke="#b91c1c" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                </div>
                <div class="card-title">Pain</div>
            </div>
            <div class="card-body">
                <div class="data-row"><div class="row-label">Moderate–severe pain (0–2h)</div>${pct(oc.pain_moderate_severe_2h_pct)}</div>
                <div class="data-row"><div class="row-label">Worst pain score (0–2h)</div>${iqr(oc.pain_worst_2h_median, oc.pain_worst_2h_iqr_low, oc.pain_worst_2h_iqr_high)}</div>
                <div class="data-row"><div class="row-label">Moderate–severe pain (0–24h)</div>${pct(oc.pain_moderate_severe_24h_pct)}</div>
                <div class="data-row"><div class="row-label">Worst pain score (0–24h)</div>${iqr(oc.pain_worst_24h_median, oc.pain_worst_24h_iqr_low, oc.pain_worst_24h_iqr_high)}</div>
            </div>
        </div>`;
}

function cardOpioids(io, oc) {
    return `
        <div class="category-card full-width">
            <div class="card-header">
                <div class="card-icon" style="background:#f3e8ff">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                        <path d="M9 3l6 18M3 9l18 6M3 15l18-6M9 21l6-18"
                              stroke="#7c3aed" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                </div>
                <div class="card-title">Opioid use — Intraoperative &amp; Postoperative (IME)</div>
            </div>
            <div class="card-body" style="display:grid;grid-template-columns:1fr 1fr">
                <div class="data-row" style="border-right:1px solid var(--border)">
                    <div class="row-label">Intraop. decay-adjusted IME</div>
                    ${iqr(io.intraop_ime_median, io.intraop_ime_iqr_low, io.intraop_ime_iqr_high)}
                </div>
                <div class="data-row">
                    <div class="row-label">Intraop. decay-adjusted IME/kg</div>
                    ${iqr(io.intraop_ime_per_kg_median, io.intraop_ime_per_kg_iqr_low, io.intraop_ime_per_kg_iqr_high, 2)}
                </div>
                <div class="data-row" style="border-right:1px solid var(--border)">
                    <div class="row-label">0–2h postoperative IME</div>
                    ${iqr(oc.ime_0_2h_median, oc.ime_0_2h_iqr_low, oc.ime_0_2h_iqr_high)}
                </div>
                <div class="data-row">
                    <div class="row-label">0–2h postoperative IME/kg</div>
                    ${iqr(oc.ime_0_2h_per_kg_median, oc.ime_0_2h_per_kg_iqr_low, oc.ime_0_2h_per_kg_iqr_high, 2)}
                </div>
                <div class="data-row" style="border-right:1px solid var(--border);border-bottom:none">
                    <div class="row-label">0–24h postoperative IME</div>
                    ${iqr(oc.ime_0_24h_median, oc.ime_0_24h_iqr_low, oc.ime_0_24h_iqr_high)}
                </div>
                <div class="data-row" style="border-bottom:none">
                    <div class="row-label">0–24h postoperative IME/kg</div>
                    ${iqr(oc.ime_0_24h_per_kg_median, oc.ime_0_24h_per_kg_iqr_low, oc.ime_0_24h_per_kg_iqr_high, 2)}
                </div>
            </div>
        </div>`;
}

function cardNausea(oc) {
    return `
        <div class="category-card full-width">
            <div class="card-header">
                <div class="card-icon" style="background:#e8f7f3">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
                              stroke="#0f766e" stroke-width="1.5"/>
                        <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"
                              stroke="#0f766e" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                </div>
                <div class="card-title">Nausea &amp; Vomiting (PONV)</div>
            </div>
            <div class="card-body" style="display:grid;grid-template-columns:1fr 1fr">
                <div class="data-row" style="border-right:1px solid var(--border);border-bottom:none">
                    <div class="row-label">PONV 0–2h</div>${pct(oc.ponv_2h_pct)}
                </div>
                <div class="data-row" style="border-bottom:none">
                    <div class="row-label">PONV 0–24h</div>${pct(oc.ponv_24h_pct)}
                </div>
            </div>
        </div>`;
}

// ── Main render function ──
export function renderResults(d, filters) {
    const io = d.intraoperative_data;
    const oc = d.outcomes;

    const tags = [
        d.filter_hospital, d.filter_anesthesia_type, d.filter_sex,
        d.filter_age_group, d.filter_asa_group,
    ].filter(Boolean).map(t => `<span class="meta-tag">${t}</span>`).join('');

    document.getElementById('main').innerHTML = `
        <div class="results-header">
            <div>
                <div class="results-title">Search result</div>
                <div class="results-name">${d.surgery_name}</div>
                <div class="results-meta">${tags}</div>
            </div>
            <div class="results-n">
                <div class="n-value">${d.n}</div>
                <div class="n-label">patients (n)</div>
            </div>
        </div>
        <div class="categories">
            ${cardAnaesthesia(io)}
            ${cardAnalgesics(io)}
            ${cardTimes(io, oc)}
            ${cardPain(oc)}
            ${cardOpioids(io, oc)}
            ${cardNausea(oc)}
        </div>`;

    // Animate percentage bars after the DOM has updated.
    requestAnimationFrame(() => {
        document.querySelectorAll('.pct-bar-fill').forEach(bar => {
            const target = bar.style.width;
            bar.style.width = '0%';
            requestAnimationFrame(() => { bar.style.width = target; });
        });
    });
}