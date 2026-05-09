// Minimal search logic for clinical_search.ejs to show visuals with fake data

window.doSearch = function() {
        // Fake data for demonstration
        const io = {
                most_used_opioid: 'Fentanyl',
                most_used_opioid_pct: 0.62,
                general_anesthesia_pct: 0.82,
                peripheral_nerve_block_pct: 0.21,
                epidural_pct: 0.09,
                spinal_pct: 0.13,
                local_infiltration_pct: 0.34,
                intraop_paracetamol_pct: 0.77,
                intraop_nsaid_pct: 0.41,
                intraop_gluco_high_pct: 0.12,
                intraop_gluco_low_pct: 0.18,
                intraop_ondansetron_pct: 0.29,
                postop_paracetamol_pct: 0.81,
                postop_nsaid_pct: 0.53,
                postop_epidural_pct: 0.07,
                postop_nerveblock_pct: 0.16,
                surgery_length_min_median: 95,
                surgery_length_min_iqr_low: 70,
                surgery_length_min_iqr_high: 130,
                pacu_stay_min_median: 45,
                pacu_stay_min_iqr_low: 30,
                pacu_stay_min_iqr_high: 60,
                intraop_ime_median: 12,
                intraop_ime_iqr_low: 8,
                intraop_ime_iqr_high: 18,
                intraop_ime_per_kg_median: 0.18,
                intraop_ime_per_kg_iqr_low: 0.12,
                intraop_ime_per_kg_iqr_high: 0.25
        };
        const oc = {
                postop_los_hours_median: 36,
                postop_los_hours_iqr_low: 24,
                postop_los_hours_iqr_high: 48,
                pain_moderate_severe_2h_pct: 0.23,
                pain_worst_2h_median: 3,
                pain_worst_2h_iqr_low: 2,
                pain_worst_2h_iqr_high: 5,
                pain_moderate_severe_24h_pct: 0.18,
                pain_worst_24h_median: 2,
                pain_worst_24h_iqr_low: 1,
                pain_worst_24h_iqr_high: 4,
                ime_0_2h_median: 6,
                ime_0_2h_iqr_low: 4,
                ime_0_2h_iqr_high: 9,
                ime_0_2h_per_kg_median: 0.09,
                ime_0_2h_per_kg_iqr_low: 0.06,
                ime_0_2h_per_kg_iqr_high: 0.13,
                ime_0_24h_median: 14,
                ime_0_24h_iqr_low: 10,
                ime_0_24h_iqr_high: 18,
                ime_0_24h_per_kg_median: 0.21,
                ime_0_24h_per_kg_iqr_low: 0.15,
                ime_0_24h_per_kg_iqr_high: 0.28,
                ponv_2h_pct: 0.11,
                ponv_24h_pct: 0.19
        };
        const main = document.getElementById('main');
        main.innerHTML = `
            <div class="results-header">
                <div>
                    <div class="results-title">Procedure</div>
                    <div class="results-name">Demo Procedure</div>
                    <div class="results-meta">
                        <span class="meta-tag">Hospital A</span>
                        <span class="meta-tag">General anaesthesia</span>
                        <span class="meta-tag">Female</span>
                        <span class="meta-tag">Age 40-60</span>
                        <span class="meta-tag">ASA II</span>
                    </div>
                </div>
                <div class="results-n">
                    <div class="n-value">124</div>
                    <div class="n-label">patients</div>
                </div>
            </div>
            <div class="categories">
                <div class="category-card"> <!-- Anaesthesia -->
                    <div class="card-header">
                        <div class="card-icon" style="background:#e8f1f8">
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="#1a4a6b" stroke-width="1.5" stroke-linecap="round"/></svg>
                        </div>
                        <div class="card-title">Anaesthesia</div>
                    </div>
                    <div class="card-body">
                        <div class="data-row"><div class="row-label">Most used opioid</div><span class="row-value">${io.most_used_opioid} <span style="color:var(--text-3);font-size:11px">(${Math.round(io.most_used_opioid_pct * 100)}%)</span></span></div>
                        <div class="data-row"><div class="row-label">General anaesthesia</div>${pct(io.general_anesthesia_pct)}</div>
                        <div class="data-row"><div class="row-label">Peripheral nerve block</div>${pct(io.peripheral_nerve_block_pct)}</div>
                        <div class="data-row"><div class="row-label">Epidural</div>${pct(io.epidural_pct)}</div>
                        <div class="data-row"><div class="row-label">Spinal</div>${pct(io.spinal_pct)}</div>
                    </div>
                    <div style="padding:16px 18px 18px;border-top:1px solid var(--border);background:var(--bg)"><div style="font-family:var(--mono);font-size:9px;color:var(--text-3);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:10px">Chart</div><div style="position:relative;height:184px"><canvas id="chart-anaesthesia"></canvas></div></div>
                </div>
                <div class="category-card"> <!-- Analgesics -->
                    <div class="card-header">
                        <div class="card-icon" style="background:#edf7ee">
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2h-4M9 3a2 2 0 004 0M9 3a2 2 0 014 0M9 12h6M12 9v6" stroke="#2d7a45" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </div>
                        <div class="card-title">Analgesics & Antiemetics</div>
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
                    <div style="padding:16px 18px 18px;border-top:1px solid var(--border);background:var(--bg)"><div style="font-family:var(--mono);font-size:9px;color:var(--text-3);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:10px">Chart</div><div style="position:relative;height:344px"><canvas id="chart-analgesics"></canvas></div></div>
                </div>
            </div>
            <div class="category-card full-width" id="comments-panel" style="margin-top:4px">
                <div class="card-header">
                    <div class="card-icon" style="background:#f0f0f8">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="#4338ca" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </div>
                    <div class="card-title">Doctor notes</div>
                    <span id="comment-count" style="margin-left:auto;font-family:var(--mono);font-size:11px;color:var(--text-3)"></span>
                </div>
                <div id="comment-list" style="max-height:340px;overflow-y:auto;padding:0">
                    <div style="padding:24px;text-align:center;font-size:12px;color:var(--text-3);font-family:var(--mono)">No notes yet for this search.</div>
                </div>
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
                        <button onclick="alert('Comment submission is a demo only.')"
                            style="margin-left:auto;padding:8px 18px;background:var(--accent);color:white;border:none;border-radius:var(--radius);font-family:var(--sans);font-size:12px;font-weight:500;cursor:pointer;letter-spacing:0.02em;transition:background 0.15s"
                            onmouseover="this.style.background='#153d59'"
                            onmouseout="this.style.background='var(--accent)'">
                            Post note
                        </button>
                    </div>
                </div>
            </div>
        `;
        setTimeout(() => {
                renderPctChart('chart-anaesthesia', ['General anaesthesia', 'Peripheral nerve block', 'Epidural', 'Spinal'], [io.general_anesthesia_pct, io.peripheral_nerve_block_pct, io.epidural_pct, io.spinal_pct]);
                renderPctChart('chart-analgesics', [
                        'Local infiltration', 'Intraop. paracetamol', 'Intraop. NSAID', 'Intraop. glucocorticoids (high-dose)', 'Intraop. glucocorticoids (low-dose)', 'Intraop. ondansetron', 'Postop. paracetamol', 'Postop. NSAID', 'Postop. epidural', 'Postop. nerve block'
                ], [
                        io.local_infiltration_pct, io.intraop_paracetamol_pct, io.intraop_nsaid_pct, io.intraop_gluco_high_pct, io.intraop_gluco_low_pct, io.intraop_ondansetron_pct, io.postop_paracetamol_pct, io.postop_nsaid_pct, io.postop_epidural_pct, io.postop_nerveblock_pct
                ]);
        }, 0);
};
