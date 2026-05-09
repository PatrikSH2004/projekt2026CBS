// Chart.js and result rendering logic for clinical_search.ejs
// This is a minimal version to match the vertical prototype, using fake data.

function pct(v) {
    if (v === null || v === undefined) return '<span class="row-value na">N/A</span>';
    const p = Math.round(v * 100);
    return `
        <div class="pct-bar-wrap">
            <div class="pct-bar"><div class="pct-bar-fill" style="width:${p}%"></div></div>
            <span class="row-value pct">${p}%</span>
        </div>`;
}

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

window.renderPctChart = renderPctChart;
window.pct = pct;
