// ============================================================
// Patient view renderer
// Visual-first, plain-language, graphs only.
// ============================================================

const TEAL    = 'rgba(15, 118, 110, 0.75)';
const TEAL_B  = 'rgba(15, 118, 110, 1)';
const TEAL_LT = 'rgba(15, 118, 110, 0.18)';
const GRAY    = 'rgba(0,0,0,0.05)';

// ── Chart helpers ──

function pctChart(canvasId, labels, values) {
    const ctx = document.getElementById(canvasId)?.getContext('2d');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                data:            values.map(v => v !== null ? Math.round(v * 100) : null),
                backgroundColor: TEAL,
                borderColor:     TEAL_B,
                borderWidth:     1,
                borderRadius:    4,
                barThickness:    20,
            }],
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { callbacks: { label: c => ` ${c.parsed.x}%` } },
            },
            scales: {
                x: {
                    min: 0, max: 100,
                    ticks: {
                        callback: v => v + '%',
                        font: { family: "'DM Mono', monospace", size: 11 },
                        color: '#9a9890',
                    },
                    grid: { color: GRAY },
                },
                y: {
                    ticks: {
                        font: { family: "'Sora', sans-serif", size: 12 },
                        color: '#5a5850',
                    },
                    grid: { display: false },
                },
            },
        },
    });
}

function rangeChart(canvasId, labels, medians, lows, highs, unit = '') {
    const ctx = document.getElementById(canvasId)?.getContext('2d');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [
                {
                    label: 'Typical range',
                    data:  labels.map((_, i) => [lows[i], highs[i]]),
                    backgroundColor: TEAL_LT,
                    borderColor:     'rgba(15,118,110,0.4)',
                    borderWidth:     1,
                    borderRadius:    4,
                    borderSkipped:   false,
                    barThickness:    20,
                },
                {
                    label: 'Most common',
                    data:  medians,
                    backgroundColor: TEAL,
                    borderColor:     TEAL_B,
                    borderWidth:     1,
                    borderRadius:    4,
                    barThickness:    7,
                },
            ],
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        font:     { family: "'DM Mono', monospace", size: 11 },
                        color:    '#9a9890',
                        boxWidth: 12,
                        padding:  16,
                    },
                },
                tooltip: {
                    callbacks: {
                        label: c => {
                            const v = c.parsed.x;
                            return Array.isArray(v)
                                ? ` Range: ${v[0]}–${v[1]}${unit}`
                                : ` Most common: ${v}${unit}`;
                        },
                    },
                },
            },
            scales: {
                x: {
                    ticks: {
                        callback: v => v + unit,
                        font: { family: "'DM Mono', monospace", size: 11 },
                        color: '#9a9890',
                    },
                    grid: { color: GRAY },
                },
                y: {
                    ticks: {
                        font: { family: "'Sora', sans-serif", size: 12 },
                        color: '#5a5850',
                    },
                    grid: { display: false },
                },
            },
        },
    });
}

// ── Canvas container ──
function canvas(id, barCount, hasLegend = false) {
    const h = barCount * 36 + 56 + (hasLegend ? 36 : 0);
    return `<div style="position:relative;height:${h}px"><canvas id="${id}"></canvas></div>`;
}

// ── Section card ──
function card(iconSvg, title, body, delay) {
    return `
        <div class="category-card" style="animation-delay:${delay}s">
            <div class="card-header">
                <div class="card-icon" style="background:#e8f7f3">${iconSvg}</div>
                <div class="card-title">${title}</div>
            </div>
            <div class="card-body" style="padding:20px 18px">
                ${body}
            </div>
        </div>`;
}

// ── Icon SVGs ──
const icons = {
    times:      `<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="#0f5e56" stroke-width="1.5"/><path d="M12 7v5l3 3" stroke="#0f5e56" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    anaesthesia:`<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="#0f5e56" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    analgesics: `<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2h-4M9 3a2 2 0 004 0M9 3a2 2 0 014 0M9 12h6M12 9v6" stroke="#0f5e56" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    pain:       `<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14v-4m0-4h.01" stroke="#0f5e56" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    opioids:    `<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M9 3l6 18M3 9l18 6M3 15l18-6M9 21l6-18" stroke="#0f5e56" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    nausea:     `<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="#0f5e56" stroke-width="1.5"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" stroke="#0f5e56" stroke-width="1.5" stroke-linecap="round"/></svg>`,
};

// ── Main render function ──

export function renderPatientResults(d, filters, searchKey) {
    const io = d.intraoperative_data;
    const oc = d.outcomes;

    const tags = [
        d.filter_hospital, d.filter_anesthesia_type, d.filter_sex,
        d.filter_age_group, d.filter_asa_group,
    ].filter(Boolean).map(t => `<span class="meta-tag">${t}</span>`).join('');

    document.getElementById('main').innerHTML = `
        <div class="results-header">
            <div>
                <div class="results-title">Procedure information</div>
                <div class="results-name">${d.surgery_name}</div>
                <div class="results-meta">${tags}</div>
            </div>
            <div class="results-n">
                <div class="n-value">${d.n}</div>
                <div class="n-label">patients like you</div>
            </div>
        </div>

        <div class="categories">

            ${card(icons.times,       'How long will everything take?',             canvas('pc-times',       3, true),  0.05)}
            ${card(icons.anaesthesia, 'How will you be put to sleep?',              canvas('pc-anaesthesia', 4),        0.10)}
            ${card(icons.analgesics,  'What pain relief will you receive?',         canvas('pc-analgesics',  10),       0.15)}
            ${card(icons.pain,        'How much pain might you feel?',              canvas('pc-pain',        2),        0.20)}
            ${card(icons.opioids,     'How much strong painkiller will you get?',   canvas('pc-opioids',     3, true),  0.25)}
            ${card(icons.nausea,      'How likely is nausea or vomiting?',          canvas('pc-nausea',      2),        0.30)}

        </div>`;

    requestAnimationFrame(() => {

        rangeChart('pc-times',
            ['Time in surgery', 'Time in recovery room', 'Time in hospital after surgery'],
            [io.surgery_length_min_median,  io.pacu_stay_min_median,  oc.postop_los_hours_median  * 60],
            [io.surgery_length_min_iqr_low, io.pacu_stay_min_iqr_low, oc.postop_los_hours_iqr_low * 60],
            [io.surgery_length_min_iqr_high,io.pacu_stay_min_iqr_high,oc.postop_los_hours_iqr_high* 60],
            ' min'
        );

        pctChart('pc-anaesthesia',
            ['General anaesthesia', 'Nerve block', 'Epidural', 'Spinal anaesthesia'],
            [io.general_anesthesia_pct, io.peripheral_nerve_block_pct, io.epidural_pct, io.spinal_pct]
        );

        pctChart('pc-analgesics',
            [
                'Local numbing injection',
                'Paracetamol during surgery',
                'Anti-inflammatory during surgery',
                'Strong steroid (high dose)',
                'Strong steroid (low dose)',
                'Anti-nausea during surgery',
                'Paracetamol after surgery',
                'Anti-inflammatory after surgery',
                'Epidural after surgery',
                'Nerve block after surgery',
            ],
            [
                io.local_infiltration_pct,
                io.intraop_paracetamol_pct,
                io.intraop_nsaid_pct,
                io.intraop_gluco_high_pct,
                io.intraop_gluco_low_pct,
                io.intraop_ondansetron_pct,
                io.postop_paracetamol_pct,
                io.postop_nsaid_pct,
                io.postop_epidural_pct,
                io.postop_nerveblock_pct,
            ]
        );

        pctChart('pc-pain',
            ['Moderate or strong pain in first 2 hours', 'Moderate or strong pain in first 24 hours'],
            [oc.pain_moderate_severe_2h_pct, oc.pain_moderate_severe_24h_pct]
        );

        rangeChart('pc-opioids',
            ['Strong painkiller during surgery', 'Strong painkiller 0–2h after', 'Strong painkiller 0–24h after'],
            [io.intraop_ime_median,    oc.ime_0_2h_median,    oc.ime_0_24h_median],
            [io.intraop_ime_iqr_low,   oc.ime_0_2h_iqr_low,   oc.ime_0_24h_iqr_low],
            [io.intraop_ime_iqr_high,  oc.ime_0_2h_iqr_high,  oc.ime_0_24h_iqr_high],
            ' mg'
        );

        pctChart('pc-nausea',
            ['Felt sick or vomited in first 2 hours', 'Felt sick or vomited in first 24 hours'],
            [oc.ponv_2h_pct, oc.ponv_24h_pct]
        );
    });
}