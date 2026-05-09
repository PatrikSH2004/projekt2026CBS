import { state, OPTIONS } from './state.js';
import { hideValidation } from './search.js';

// Filter a list of items by a query string (case-insensitive).
function filterItems(items, query) {
    if (!query) return items;
    const q = query.toUpperCase();
    return items.filter(item => item.toUpperCase().includes(q));
}

// Wrap matched substring in a <mark> tag for highlighting.
function highlight(text, query) {
    if (!query) return text;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return text.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
}

// Build and display the dropdown list for a given input.
function buildList(listId, items, query, onSelectFn) {
    const el = document.getElementById(listId);
    const filtered = filterItems(items, query).slice(0, 80);

    if (!filtered.length) {
        el.classList.remove('open');
        return;
    }

    el.innerHTML = filtered.map((item, i) => `
        <div class="autocomplete-item" data-idx="${i}"
             onmousedown="event.preventDefault()"
             onclick="window.__selectItem('${onSelectFn}', '${item.replace(/'/g, "\\'")}')">
            ${highlight(item, query)}
        </div>
    `).join('');

    el.classList.add('open');
    state.highlightIdx = -1;
}

// Handle keyboard navigation (arrow keys, enter, escape).
function handleKeyNav(e, listId, onSelectFn) {
    const list = document.getElementById(listId);
    const rows = list.querySelectorAll('.autocomplete-item');
    if (!rows.length) return;

    if (e.key === 'ArrowDown') {
        e.preventDefault();
        state.highlightIdx = Math.min(state.highlightIdx + 1, rows.length - 1);
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        state.highlightIdx = Math.max(state.highlightIdx - 1, 0);
    } else if (e.key === 'Enter' && state.highlightIdx >= 0) {
        e.preventDefault();
        rows[state.highlightIdx].click();
        return;
    } else if (e.key === 'Escape') {
        list.classList.remove('open');
        return;
    }

    rows.forEach((r, i) => r.classList.toggle('highlighted', i === state.highlightIdx));
    if (rows[state.highlightIdx]) {
        rows[state.highlightIdx].scrollIntoView({ block: 'nearest' });
    }
}

// ── Booking input handlers ──
export function onBookingInput() {
    const q = document.getElementById('input-booking').value;
    state.selectedBooking = '';
    buildList('list-booking', OPTIONS.bookings, q, 'booking');
}

export function onBookingKey(e) {
    handleKeyNav(e, 'list-booking', 'booking');
}

export function showBookingList() {
    onBookingInput();
}

// ── Classification input handlers ──
export function onClassInput() {
    const q = document.getElementById('input-classification').value;
    state.selectedClassification = '';
    buildList('list-class', OPTIONS.classifications, q, 'class');
}

export function onClassKey(e) {
    handleKeyNav(e, 'list-class', 'class');
}

export function showClassList() {
    onClassInput();
}

// ── Selection callbacks (called from inline onclick via window.__selectItem) ──
function selectBooking(val) {
    state.selectedBooking = val;
    document.getElementById('input-booking').value = val;
    document.getElementById('list-booking').classList.remove('open');
    hideValidation();
}

function selectClass(val) {
    state.selectedClassification = val;
    document.getElementById('input-classification').value = val;
    document.getElementById('list-class').classList.remove('open');
    hideValidation();
}

// Expose selection callbacks globally so inline onclick in the
// dynamically-built list items can reach them.
window.__selectItem = (type, val) => {
    if (type === 'booking') selectBooking(val);
    else selectClass(val);
};

// Close any open autocomplete list when clicking outside.
export function initAutocompleteClickaway() {
    document.addEventListener('click', e => {
        if (!e.target.closest('.search-wrap')) {
            document.querySelectorAll('.autocomplete-list')
                    .forEach(l => l.classList.remove('open'));
        }
    });
}