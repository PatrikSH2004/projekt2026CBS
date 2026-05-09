// ── Formatting helpers ──

function pct(v) {
    if (v === null || v === undefined) return '<span class="row-value na">N/A</span>';
    const p = Math.round(v * 100);
    return `
        <div class="pct-bar-wrap">
            <div class="pct-bar"><div class="pct-bar-fill" style="width:${p}%"></div></div>
            <span class="row-value pct">${p}%</span>
        </div>`;
}

function iqr(med, lo, hi, decimals = 0) {
    if (med === null || med === undefined) return '<span class="row-value na">N/A</span>';
    const fmt = v => decimals > 0 ? Number(v).toFixed(decimals) : Math.round(v);
    return `<span class="row-value iqr">${fmt(med)} <span class="iqr-bracket">[${fmt(lo)};${fmt(hi)}]</span></span>`;
}

// ── Chart rendering ──
// Each chart is a horizontal bar chart rendered into a <canvas>.
// Labels are on the left, bars grow right, values shown at bar end.

function chartColors() {
    return {
        bar:    'rgba(45, 122, 181, 0.75)',
        border: 'rgba(45, 122, 181, 1)',
        range:  'rgba(180, 83, 9, 0.65)',
    };
}

function renderPctChart(canvasId, labels, values) {
    const ctx = document.getElementById(canvasId)?.getContext('2d');
    if (!ctx) return;
    const c = chartColors();
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                data:            values.map(v => v !== null ? Math.round(v * 100) : null),
                backgroundColor: c.bar,
                borderColor:     c.border,
                borderWidth:     1,
                borderRadius:    3,
                barThickness:    18,
            }],
        },
        options: {
            indexAxis:   'y',
            responsive:  true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: { label: ctx => ` ${ctx.parsed.x}%` },
                },
            },
            scales: {
                x: {
                    min: 0, max: 100,
                    ticks: {
                        callback: v => v + '%',
                        font: { family: "'DM Mono', monospace", size: 10 },
                        color: '#9a9890',
                    },
                    grid: { color: 'rgba(0,0,0,0.05)' },
                },
                y: {
                    ticks: {
                        font: { family: "'Sora', sans-serif", size: 11 },
                        color: '#5a5850',
                    },
                    grid: { display: false },
                },
            },
        },
    });
}

function renderRangeChart(canvasId, labels, medians, lows, highs, unit = '') {
    const ctx = document.getElementById(canvasId)?.getContext('2d');
    if (!ctx) return;
    const c = chartColors();

    // IQR shown as a floating bar [low, high], median as a point overlay
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [
                {
                    label:           'IQR range',
                    data:            labels.map((_, i) => [lows[i], highs[i]]),
                    backgroundColor: 'rgba(180, 83, 9, 0.18)',
                    borderColor:     'rgba(180, 83, 9, 0.5)',
                    borderWidth:     1,
                    borderRadius:    3,
                    borderSkipped:   false,
                    barThickness:    18,
                },
                {
                    label:           'Median',
                    data:            medians,
                    backgroundColor: c.range,
                    borderColor:     'rgba(180, 83, 9, 1)',
                    borderWidth:     1,
                    borderRadius:    3,
                    barThickness:    6,
                },
            ],
        },
        options: {
            indexAxis:  'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display:  true,
                    position: 'bottom',
                    labels: {
                        font:      { family: "'DM Mono', monospace", size: 10 },
                        color:     '#9a9890',
                        boxWidth:  12,
                        padding:   12,
                    },
                },
                tooltip: {
                    callbacks: {
                        label: ctx => {
                            const v = ctx.parsed.x;
                            return Array.isArray(v)
                                ? ` IQR: ${v[0]}–${v[1]}${unit}`
                                : ` Median: ${v}${unit}`;
                        },
                    },
                },
            },
            scales: {
                x: {
                    ticks: {
                        callback: v => v + unit,
                        font: { family: "'DM Mono', monospace", size: 10 },
                        color: '#9a9890',
                    },
                    grid: { color: 'rgba(0,0,0,0.05)' },
                },
                y: {
                    ticks: {
                        font: { family: "'Sora', sans-serif", size: 11 },
                        color: '#5a5850',
                    },
                    grid: { display: false },
                },
            },
        },
    });
}

// ── Chart section wrapper ──
// Height is calculated dynamically: 32px per bar + 56px for axes/padding.
// For range charts with a legend, add an extra 32px.
function chartSection(canvasId, barCount, extraPx = 0) {
    const height = barCount * 32 + 56 + extraPx;
    return `
        <div style="padding:16px 18px 18px;border-top:1px solid var(--border);background:var(--bg)">
            <div style="font-family:var(--mono);font-size:9px;color:var(--text-3);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:10px">Chart</div>
            <div style="position:relative;height:${height}px">
                <canvas id="${canvasId}"></canvas>
            </div>
        </div>`;
}

// ── Card builders ──

function cardAnaesthesia(io) {
    return `
        <div class="category-card">
            <div class="card-header">
                <div class="card-icon" style="background:#e8f1f8">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="#1a4a6b" stroke-width="1.5" stroke-linecap="round"/></svg>
                </div>
                <div class="card-title">Anaesthesia</div>
            </div>
            <div class="card-body">
                <div class="data-row">
                    <div class="row-label">Most used opioid</div>
                    <span class="row-value">${io.most_used_opioid} <span style="color:var(--text-3);font-size:11px">(${Math.round(io.most_used_opioid_pct * 100)}%)</span></span>
                </div>
                <div class="data-row"><div class="row-label">General anaesthesia</div>${pct(io.general_anesthesia_pct)}</div>
                <div class="data-row"><div class="row-label">Peripheral nerve block</div>${pct(io.peripheral_nerve_block_pct)}</div>
                <div class="data-row"><div class="row-label">Epidural</div>${pct(io.epidural_pct)}</div>
                <div class="data-row"><div class="row-label">Spinal</div>${pct(io.spinal_pct)}</div>
            </div>
            ${chartSection('chart-anaesthesia', 4)}
        </div>`;
}

function cardAnalgesics(io) {
    return `
        <div class="category-card">
            <div class="card-header">
                <div class="card-icon" style="background:#edf7ee">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2h-4M9 3a2 2 0 004 0M9 3a2 2 0 014 0M9 12h6M12 9v6" stroke="#2d7a45" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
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
            ${chartSection('chart-analgesics', 10)}
        </div>`;
}

function cardTimes(io, oc) {
    return `
        <div class="category-card">
            <div class="card-header">
                <div class="card-icon" style="background:#fef3e2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="#b45309" stroke-width="1.5"/><path d="M12 7v5l3 3" stroke="#b45309" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </div>
                <div class="card-title">Procedure &amp; Recovery times</div>
            </div>
            <div class="card-body">
                <div class="data-row">
                    <div class="row-label">Surgery length</div>
                    <div style="display:flex;align-items:center;gap:4px">${iqr(io.surgery_length_min_median, io.surgery_length_min_iqr_low, io.surgery_length_min_iqr_high)} <span style="font-family:var(--mono);font-size:10px;color:var(--text-3)">min</span></div>
                </div>
                <div class="data-row">
                    <div class="row-label">PACU stay</div>
                    <div style="display:flex;align-items:center;gap:4px">${iqr(io.pacu_stay_min_median, io.pacu_stay_min_iqr_low, io.pacu_stay_min_iqr_high)} <span style="font-family:var(--mono);font-size:10px;color:var(--text-3)">min</span></div>
                </div>
                <div class="data-row">
                    <div class="row-label">Postoperative LOS</div>
                    <div style="display:flex;align-items:center;gap:4px">${iqr(oc.postop_los_hours_median, oc.postop_los_hours_iqr_low, oc.postop_los_hours_iqr_high)} <span style="font-family:var(--mono);font-size:10px;color:var(--text-3)">hrs</span></div>
                </div>
            </div>
            ${chartSection('chart-times', 3, 32)}
        </div>`;
}

function cardPain(oc) {
    return `
        <div class="category-card">
            <div class="card-header">
                <div class="card-icon" style="background:#fde8e8">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14v-4m0-4h.01" stroke="#b91c1c" stroke-width="1.5" stroke-linecap="round"/></svg>
                </div>
                <div class="card-title">Pain</div>
            </div>
            <div class="card-body">
                <div class="data-row"><div class="row-label">Moderate–severe pain (0–2h)</div>${pct(oc.pain_moderate_severe_2h_pct)}</div>
                <div class="data-row"><div class="row-label">Worst pain score (0–2h)</div>${iqr(oc.pain_worst_2h_median, oc.pain_worst_2h_iqr_low, oc.pain_worst_2h_iqr_high)}</div>
                <div class="data-row"><div class="row-label">Moderate–severe pain (0–24h)</div>${pct(oc.pain_moderate_severe_24h_pct)}</div>
                <div class="data-row"><div class="row-label">Worst pain score (0–24h)</div>${iqr(oc.pain_worst_24h_median, oc.pain_worst_24h_iqr_low, oc.pain_worst_24h_iqr_high)}</div>
            </div>
            ${chartSection('chart-pain', 2)}
        </div>`;
}

function cardOpioids(io, oc) {
    return `
        <div class="category-card full-width">
            <div class="card-header">
                <div class="card-icon" style="background:#f3e8ff">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M9 3l6 18M3 9l18 6M3 15l18-6M9 21l6-18" stroke="#7c3aed" stroke-width="1.5" stroke-linecap="round"/></svg>
                </div>
                <div class="card-title">Opioid use — Intraoperative &amp; Postoperative (IME)</div>
            </div>
            <div class="card-body" style="display:grid;grid-template-columns:1fr 1fr">
                <div class="data-row" style="border-right:1px solid var(--border)"><div class="row-label">Intraop. decay-adjusted IME</div>${iqr(io.intraop_ime_median, io.intraop_ime_iqr_low, io.intraop_ime_iqr_high)}</div>
                <div class="data-row"><div class="row-label">Intraop. decay-adjusted IME/kg</div>${iqr(io.intraop_ime_per_kg_median, io.intraop_ime_per_kg_iqr_low, io.intraop_ime_per_kg_iqr_high, 2)}</div>
                <div class="data-row" style="border-right:1px solid var(--border)"><div class="row-label">0–2h postoperative IME</div>${iqr(oc.ime_0_2h_median, oc.ime_0_2h_iqr_low, oc.ime_0_2h_iqr_high)}</div>
                <div class="data-row"><div class="row-label">0–2h postoperative IME/kg</div>${iqr(oc.ime_0_2h_per_kg_median, oc.ime_0_2h_per_kg_iqr_low, oc.ime_0_2h_per_kg_iqr_high, 2)}</div>
                <div class="data-row" style="border-right:1px solid var(--border);border-bottom:none"><div class="row-label">0–24h postoperative IME</div>${iqr(oc.ime_0_24h_median, oc.ime_0_24h_iqr_low, oc.ime_0_24h_iqr_high)}</div>
                <div class="data-row" style="border-bottom:none"><div class="row-label">0–24h postoperative IME/kg</div>${iqr(oc.ime_0_24h_per_kg_median, oc.ime_0_24h_per_kg_iqr_low, oc.ime_0_24h_per_kg_iqr_high, 2)}</div>
            </div>
            ${chartSection('chart-opioids', 3, 32)}
        </div>`;
}

function cardNausea(oc) {
    return `
        <div class="category-card full-width">
            <div class="card-header">
                <div class="card-icon" style="background:#e8f7f3">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="#0f766e" stroke-width="1.5"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" stroke="#0f766e" stroke-width="1.5" stroke-linecap="round"/></svg>
                </div>
                <div class="card-title">Nausea &amp; Vomiting (PONV)</div>
            </div>
            <div class="card-body" style="display:grid;grid-template-columns:1fr 1fr">
                <div class="data-row" style="border-right:1px solid var(--border);border-bottom:none"><div class="row-label">PONV 0–2h</div>${pct(oc.ponv_2h_pct)}</div>
                <div class="data-row" style="border-bottom:none"><div class="row-label">PONV 0–24h</div>${pct(oc.ponv_24h_pct)}</div>
            </div>
            ${chartSection('chart-nausea', 2)}
        </div>`;
}

// ── Comments panel ──

function commentsPanel(searchKey) {
    return `
        <div class="category-card full-width" id="comments-panel" style="margin-top:4px">
            <div class="card-header">
                <div class="card-icon" style="background:#f0f0f8">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="#4338ca" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </div>
                <div class="card-title">Doctor notes</div>
                <span id="comment-count" style="margin-left:auto;font-family:var(--mono);font-size:11px;color:var(--text-3)"></span>
            </div>

            <!-- Comment list -->
            <div id="comment-list" style="max-height:340px;overflow-y:auto;padding:0">
                <div style="padding:24px;text-align:center;font-size:12px;color:var(--text-3);font-family:var(--mono)">
                    Loading notes...
                </div>
            </div>

            <!-- New comment form -->
            <div style="padding:16px 18px;border-top:1px solid var(--border);background:var(--bg)">
                <div style="font-family:var(--mono);font-size:9px;color:var(--text-3);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:10px">Add a note</div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
                    <input type="text" id="comment-name" placeholder="Your name"
                           style="padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--surface);font-family:var(--sans);font-size:13px;color:var(--text);outline:none;transition:border-color 0.15s"
                           onfocus="this.style.borderColor='var(--accent-2)'"
                           onblur="this.style.borderColor='var(--border)'" />
                    <div></div>
                </div>
                <textarea id="comment-text" rows="3" placeholder="Write your clinical note here..."
                          style="width:100%;padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--surface);font-family:var(--sans);font-size:13px;color:var(--text);resize:vertical;outline:none;transition:border-color 0.15s;line-height:1.5"
                          onfocus="this.style.borderColor='var(--accent-2)'"
                          onblur="this.style.borderColor='var(--border)'"></textarea>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px">
                    <span id="comment-error" style="font-size:11px;color:#b45309;font-family:var(--mono);display:none"></span>
                    <button onclick="window.__submitComment()"
                            style="margin-left:auto;padding:8px 18px;background:var(--accent);color:white;border:none;border-radius:var(--radius);font-family:var(--sans);font-size:12px;font-weight:500;cursor:pointer;letter-spacing:0.02em;transition:background 0.15s"
                            onmouseover="this.style.background='#153d59'"
                            onmouseout="this.style.background='var(--accent)'">
                        Post note
                    </button>
                </div>
            </div>
        </div>`;
}

function renderCommentItem(c) {
    return `
        <div style="padding:14px 18px;border-bottom:1px solid var(--border)">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
                <span style="font-size:12px;font-weight:600;color:var(--text)">${escapeHtml(c.doctor_name)}</span>
                <span style="font-family:var(--mono);font-size:10px;color:var(--text-3)">${c.created_at}</span>
            </div>
            <div style="font-size:13px;color:var(--text-2);line-height:1.6;white-space:pre-wrap">${escapeHtml(c.note)}</div>
        </div>`;
}

function escapeHtml(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

async function loadComments(searchKey) {
    try {
        const res  = await fetch(`/api/comments?search_key=${encodeURIComponent(searchKey)}`);
        const data = await res.json();
        const list = document.getElementById('comment-list');
        const count = document.getElementById('comment-count');
        if (!list) return;

        if (!data.length) {
            list.innerHTML = `<div style="padding:24px;text-align:center;font-size:12px;color:var(--text-3);font-family:var(--mono)">No notes yet for this search.</div>`;
            if (count) count.textContent = '0 notes';
        } else {
            list.innerHTML = data.map(renderCommentItem).join('');
            if (count) count.textContent = `${data.length} note${data.length !== 1 ? 's' : ''}`;
        }
    } catch {
        const list = document.getElementById('comment-list');
        if (list) list.innerHTML = `<div style="padding:24px;text-align:center;font-size:12px;color:#b45309;font-family:var(--mono)">Could not load notes.</div>`;
    }
}

// ── Main render function ──

export function renderResults(d, filters, searchKey) {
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
            ${commentsPanel(searchKey)}
        </div>`;

    // Animate percentage bars
    requestAnimationFrame(() => {
        document.querySelectorAll('.pct-bar-fill').forEach(bar => {
            const target = bar.style.width;
            bar.style.width = '0%';
            requestAnimationFrame(() => { bar.style.width = target; });
        });
    });

    // Render charts after DOM is ready
    requestAnimationFrame(() => {
        // Anaesthesia
        renderPctChart('chart-anaesthesia',
            ['General anaesthesia', 'Peripheral nerve block', 'Epidural', 'Spinal'],
            [io.general_anesthesia_pct, io.peripheral_nerve_block_pct, io.epidural_pct, io.spinal_pct]
        );

        // Analgesics
        renderPctChart('chart-analgesics',
            ['Local infiltration', 'Intraop. paracetamol', 'Intraop. NSAID',
             'Gluco. high-dose', 'Gluco. low-dose', 'Ondansetron',
             'Postop. paracetamol', 'Postop. NSAID', 'Postop. epidural', 'Postop. nerve block'],
            [io.local_infiltration_pct, io.intraop_paracetamol_pct, io.intraop_nsaid_pct,
             io.intraop_gluco_high_pct, io.intraop_gluco_low_pct, io.intraop_ondansetron_pct,
             io.postop_paracetamol_pct, io.postop_nsaid_pct, io.postop_epidural_pct, io.postop_nerveblock_pct]
        );

        // Times
        renderRangeChart('chart-times',
            ['Surgery length', 'PACU stay', 'Postop. LOS'],
            [io.surgery_length_min_median, io.pacu_stay_min_median, oc.postop_los_hours_median],
            [io.surgery_length_min_iqr_low, io.pacu_stay_min_iqr_low, oc.postop_los_hours_iqr_low],
            [io.surgery_length_min_iqr_high, io.pacu_stay_min_iqr_high, oc.postop_los_hours_iqr_high],
            ' min'
        );

        // Pain
        renderPctChart('chart-pain',
            ['Mod–severe pain (0–2h)', 'Mod–severe pain (0–24h)'],
            [oc.pain_moderate_severe_2h_pct, oc.pain_moderate_severe_24h_pct]
        );

        // Opioids
        renderRangeChart('chart-opioids',
            ['Intraop. IME', '0–2h IME', '0–24h IME'],
            [io.intraop_ime_median,    oc.ime_0_2h_median,    oc.ime_0_24h_median],
            [io.intraop_ime_iqr_low,   oc.ime_0_2h_iqr_low,   oc.ime_0_24h_iqr_low],
            [io.intraop_ime_iqr_high,  oc.ime_0_2h_iqr_high,  oc.ime_0_24h_iqr_high]
        );

        // Nausea
        renderPctChart('chart-nausea',
            ['PONV 0–2h', 'PONV 0–24h'],
            [oc.ponv_2h_pct, oc.ponv_24h_pct]
        );
    });

    // Load comments
    loadComments(searchKey);

    // Comment submission handler
    window.__submitComment = async () => {
        const name  = document.getElementById('comment-name')?.value?.trim();
        const note  = document.getElementById('comment-text')?.value?.trim();
        const errEl = document.getElementById('comment-error');

        if (!name) { errEl.textContent = 'Please enter your name.'; errEl.style.display = 'block'; return; }
        if (!note) { errEl.textContent = 'Note cannot be empty.';   errEl.style.display = 'block'; return; }
        errEl.style.display = 'none';

        try {
            const res = await fetch('/api/comments', {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body:    JSON.stringify({ search_key: searchKey, doctor_name: name, note }),
            });
            if (!res.ok) throw new Error();

            document.getElementById('comment-text').value = '';
            await loadComments(searchKey);
        } catch {
            errEl.textContent = 'Failed to post note. Please try again.';
            errEl.style.display = 'block';
        }
    };
}