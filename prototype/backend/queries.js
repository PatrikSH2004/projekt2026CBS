
import sql from './db.js';

// ------------------------------------------------------------
// Filter helpers
// Returns distinct values for populating dropdowns in the UI.
// ------------------------------------------------------------

export async function getSpecialties() {
    const data = await sql`
        SELECT DISTINCT specialty FROM surgery_groups ORDER BY specialty
    `;
    return data.map(r => r.specialty);
}

// Cascades from specialty — only returns surgery names within
// the selected specialty.
export async function getSurgeryNames(specialty) {
    let data;
    if (specialty) {
        data = await sql`
            SELECT DISTINCT surgery_name FROM surgery_groups WHERE specialty = ${specialty} ORDER BY surgery_name
        `;
    } else {
        data = await sql`
            SELECT DISTINCT surgery_name FROM surgery_groups ORDER BY surgery_name
        `;
    }
    return data.map(r => r.surgery_name);
}

export async function getFilterOptions() {
    const data = await sql`
        SELECT filter_hospital, filter_anesthesia_type, filter_sex, filter_age_group, filter_asa_group, filter_year_group
        FROM surgery_groups
    `;
    const unique = key => [...new Set(data.map(r => r[key]).filter(Boolean))].sort();
    return {
        hospitals:        unique('filter_hospital'),
        anesthesiaTypes:  unique('filter_anesthesia_type'),
        sexes:            unique('filter_sex'),
        ageGroups:        unique('filter_age_group'),
        asaGroups:        unique('filter_asa_group'),
        yearGroups:       unique('filter_year_group'),
    };
}


// ------------------------------------------------------------
// Main query
// Accepts a filters object and returns matching rows with all
// four tables joined together.
//
// Example filters object:
// {
//   specialty:          'Breast',
//   surgery_name:       'BILATERAL BCS + ...',
//   filter_hospital:    'All_hospital',
//   filter_anesthesia_type: 'GA',
//   filter_sex:         'F',
//   filter_age_group:   'All_Age group',
//   filter_asa_group:   'ASA 1-2',
//   filter_year_group:  '2019-2020',
// }
//
// Any filter left undefined or null is ignored (not applied).

// ------------------------------------------------------------
// Main query
// Accepts a filters object and returns matching rows with all
// four tables joined together.
// ------------------------------------------------------------
export async function getSurgeryData(filters = {}) {
    // Build WHERE clause dynamically, mapping filter keys to actual column names
    const filterMap = {
        specialty: 'sg.specialty',
        surgery_name: 'sg.surgery_name',
        filter_hospital: 'sg.filter_hospital',
        filter_anesthesia_type: 'sg.filter_anesthesia_type',
        filter_sex: 'sg.filter_sex',
        filter_age_group: 'sg.filter_age_group',
        filter_asa_group: 'sg.filter_asa_group',
        filter_year_group: 'sg.filter_year_group',
    };
    const whereClauses = [];
    const params = [];
    for (const [key, value] of Object.entries(filters)) {
        if (value && filterMap[key]) {
            whereClauses.push(`${filterMap[key]} = $${params.length + 1}`);
            params.push(value);
        }
    }
    const where = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';

    // Join on group_id, not surgery_group_id
    const query = `
        SELECT sg.*, pc.*, io.*, o.*
        FROM surgery_groups sg
        LEFT JOIN patient_characteristics pc ON pc.group_id = sg.group_id
        LEFT JOIN intraoperative_data io ON io.group_id = sg.group_id
        LEFT JOIN outcomes o ON o.group_id = sg.group_id
        ${where}
    `;
    const data = await sql.unsafe(query, params);
    if (!data || data.length === 0) return data;

    // Get column names for each table
    // These should match your schema
    const pcFields = [
        'age_median','age_iqr_low','age_iqr_high','sex_male_pct','asa1_pct','asa2_pct','asa3_pct','asa4plus_pct',
        'cci_median','cci_iqr_low','cci_iqr_high','smokers_pct','alcohol_abuse_pct','chronic_pain_pct','acute_surgery_pct','overnight_stay_pct'
    ];
    const ioFields = [
        'surgery_length_min_median','surgery_length_min_iqr_low','surgery_length_min_iqr_high',
        'pacu_stay_min_median','pacu_stay_min_iqr_low','pacu_stay_min_iqr_high','most_used_opioid',
        'general_anesthesia_pct','peripheral_nerve_block_pct','epidural_pct','spinal_pct','local_infiltration_pct',
        'intraop_paracetamol_pct','intraop_nsaid_pct','intraop_gluco_high_pct','intraop_gluco_low_pct',
        'intraop_ondansetron_pct','intraop_ime_median','intraop_ime_iqr_low','intraop_ime_iqr_high',
        'intraop_ime_per_kg_median','intraop_ime_per_kg_iqr_low','intraop_ime_per_kg_iqr_high'
    ];
    const ocFields = [
        'postop_los_hours_median','postop_los_hours_iqr_low','postop_los_hours_iqr_high',
        'ime_0_2h_median','ime_0_2h_iqr_low','ime_0_2h_iqr_high','ime_0_2h_per_kg_median','ime_0_2h_per_kg_iqr_low','ime_0_2h_per_kg_iqr_high',
        'ime_0_24h_median','ime_0_24h_iqr_low','ime_0_24h_iqr_high','ime_0_24h_per_kg_median','ime_0_24h_per_kg_iqr_low','ime_0_24h_per_kg_iqr_high',
        'pain_moderate_severe_2h_pct','pain_worst_2h_median','pain_worst_2h_iqr_low','pain_worst_2h_iqr_high',
        'pain_moderate_severe_24h_pct','pain_worst_24h_median','pain_worst_24h_iqr_low','pain_worst_24h_iqr_high',
        'postop_paracetamol_pct','postop_nsaid_pct','postop_epidural_pct','postop_nerveblock_pct',
        'ponv_2h_pct','ponv_24h_pct','mortality_30d_pct','mortality_90d_pct','reoperation_30d_pct','icu_30d_pct',
        'aki_pct','aki_missing_pct','infection_30d_pct','cardiovascular_30d_pct','readmission_30d_pct'
    ];

    // Only return the first result (as in your route)
    const row = data[0];
    const result = {};
    // Copy all sg.* fields (surgery_groups)
    for (const key in row) {
        if (!pcFields.includes(key) && !ioFields.includes(key) && !ocFields.includes(key)) {
            result[key] = row[key];
        }
    }
    // Attach nested objects
    result.patient_characteristics = {};
    result.intraoperative_data = {};
    result.outcomes = {};
    for (const key of pcFields) result.patient_characteristics[key] = row[key];
    for (const key of ioFields) result.intraoperative_data[key] = row[key];
    for (const key of ocFields) result.outcomes[key] = row[key];

    return [result];
}