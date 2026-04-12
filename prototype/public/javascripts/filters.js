import { OPTIONS } from './state.js';

// Populate a <select> element with an array of values,
// preserving the first placeholder <option> already in the HTML.
import { getCurrentLang } from './i18n.js';
import { TRANSLATIONS } from './translations.js';

function populateSelect(id, items) {
    const el = document.getElementById(id);
    const placeholder = el.options[0];
    el.innerHTML = '';
    el.appendChild(placeholder);
    const lang = typeof getCurrentLang === 'function' ? getCurrentLang() : 'en';
    items.forEach(v => {
        const o = document.createElement('option');
        o.value = v;
        // Try to translate option text if available
        o.textContent = (TRANSLATIONS[lang] && TRANSLATIONS[lang][v]) ? TRANSLATIONS[lang][v] : v;
        el.appendChild(o);
    });
}

// Initialise all filter dropdowns on page load.
export function initFilters() {
    populateSelect('filter-specialty',  OPTIONS.specialties);
    populateSelect('filter-hospital',   OPTIONS.hospitals);
    populateSelect('filter-anesthesia', OPTIONS.anesthesias);
    populateSelect('filter-age',        OPTIONS.ageGroups);
    populateSelect('filter-asa',        OPTIONS.asaGroups);
}

// Called when the specialty dropdown changes.
// Can be extended to filter the booking/classification
// autocomplete list down to only that specialty's procedures.
export function onSpecialtyChange() {
    const specialty = document.getElementById('filter-specialty').value;
    // TODO: filter autocomplete OPTIONS.bookings by specialty
    // once the backend supports it.
    console.log('Specialty changed to:', specialty);
}

// Read all current filter values from the sidebar form
// and return them as a plain object ready for the API call.
export function getFilters(mode, selectedBooking, selectedClassification) {
    return {
        surgery_name:           mode === 'booking'         ? selectedBooking         : null,
        classification:         mode === 'classification'  ? selectedClassification  : null,
        specialty:              document.getElementById('filter-specialty').value  || null,
        filter_hospital:        document.getElementById('filter-hospital').value   || null,
        filter_anesthesia_type: document.getElementById('filter-anesthesia').value || null,
        filter_sex:             document.getElementById('filter-sex').value        || null,
        filter_age_group:       document.getElementById('filter-age').value        || null,
        filter_asa_group:       document.getElementById('filter-asa').value        || null,
    };
}