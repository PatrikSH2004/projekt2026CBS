import { state } from './state.js';
import { getFilters } from './filters.js';
import { renderResults } from './render.js';
import { getCurrentLang } from './i18n.js';
import { TRANSLATIONS } from './translations.js';

// ── Validation ──
export function showValidation() {
    document.getElementById('val-msg').classList.add('show');
    document.getElementById('val-msg-2').classList.add('show');
    // Update validation messages if language changed after render
    const lang = getCurrentLang ? getCurrentLang() : 'en';
    const val1 = document.getElementById('val-msg');
    const val2 = document.getElementById('val-msg-2');
    if (val1 && val1.hasAttribute('data-i18n')) val1.textContent = TRANSLATIONS[lang][val1.getAttribute('data-i18n')] || val1.textContent;
    if (val2 && val2.hasAttribute('data-i18n')) val2.textContent = TRANSLATIONS[lang][val2.getAttribute('data-i18n')] || val2.textContent;
}
export function hideValidation() {
    document.getElementById('val-msg').classList.remove('show');
    document.getElementById('val-msg-2').classList.remove('show');
}

// ── Loading state ──
function showLoading() {
    const lang = getCurrentLang ? getCurrentLang() : 'en';
    document.getElementById('main').innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            ${TRANSLATIONS[lang]['Fetching outcome data...'] || 'Fetching outcome data...'}
        </div>`;
}

// ── Mode toggle ──
export function setMode(m) {
    state.mode = m;
    state.selectedBooking = '';
    state.selectedClassification = '';

    document.getElementById('btn-booking').classList.toggle('active', m === 'booking');
    document.getElementById('btn-class').classList.toggle('active', m === 'classification');
    document.getElementById('field-booking').style.display        = m === 'booking'        ? '' : 'none';
    document.getElementById('field-classification').style.display = m === 'classification' ? '' : 'none';

    hideValidation();
}

// Build a stable, deterministic key from all active filter values.
// Must match the logic in route.comments.js on the backend.
export function buildSearchKey(filters) {
    return [
        filters.surgery_name            || '',
        filters.classification          || '',
        filters.specialty               || '',
        filters.filter_hospital         || '',
        filters.filter_anesthesia_type  || '',
        filters.filter_sex              || '',
        filters.filter_age_group        || '',
        filters.filter_asa_group        || '',
    ].join('|');
}

// ── Main search trigger ──
export async function doSearch() {
    const hasMain = state.mode === 'booking'
        ? !!state.selectedBooking
        : !!state.selectedClassification;

    if (!hasMain) {
        showValidation();
        return;
    }

    hideValidation();
    showLoading();

    const filters   = getFilters(state.mode, state.selectedBooking, state.selectedClassification);
    const searchKey = buildSearchKey(filters);

    try {
        const response = await fetch('/api/search', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(filters),
        });

        if (!response.ok) throw new Error(`Server error: ${response.status}`);

        const data = await response.json();

        if (!data || (Array.isArray(data) && data.length === 0)) {
            showNoResults();
        } else {
            renderResults(data, filters, searchKey);
        }
    } catch (err) {
        console.error('Search failed:', err);
        showError();
    }
}

function showNoResults() {
    document.getElementById('main').innerHTML = `
        <div class="no-results">
            <h3>No results found</h3>
            <p>Try adjusting your filters or selecting a different procedure.</p>
        </div>`;
}

function showError() {
    document.getElementById('main').innerHTML = `
        <div class="no-results">
            <h3>Something went wrong</h3>
            <p>Could not fetch data from the server. Please try again.</p>
        </div>`;
}