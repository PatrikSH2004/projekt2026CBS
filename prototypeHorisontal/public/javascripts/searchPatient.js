// Patient search visuals for horizontal prototype, matching vertical version (fake data)
window.doSearch = function() {
    // Fake data for demonstration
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
        <div class="category-card">
          <div class="card-header">
            <div class="card-icon" style="background:#e8f7f3">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="#0f766e" stroke-width="1.5"/><path d="M12 7v5l3 3" stroke="#0f766e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </div>
            <div class="card-title">Recovery time</div>
          </div>
          <div class="card-body">
            <div class="data-row"><div class="row-label">Typical recovery</div><span class="row-value">36 hrs</span></div>
            <div class="data-row"><div class="row-label">Range</div><span class="row-value">24–48 hrs</span></div>
          </div>
        </div>
        <div class="category-card">
          <div class="card-header">
            <div class="card-icon" style="background:#fde8e8">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14v-4m0-4h.01" stroke="#b91c1c" stroke-width="1.5" stroke-linecap="round"/></svg>
            </div>
            <div class="card-title">Pain</div>
          </div>
          <div class="card-body">
            <div class="data-row"><div class="row-label">Pain-free likelihood</div><span class="row-value">77%</span></div>
            <div class="data-row"><div class="row-label">Typical pain score</div><span class="row-value">2/10</span></div>
          </div>
        </div>
      </div>
    `;
};
