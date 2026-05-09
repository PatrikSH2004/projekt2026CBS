// ── Shared application state ──
export const state = {
    mode: 'booking',
    selectedBooking: '',
    selectedClassification: '',
    highlightIdx: -1,
};

// ── Static filter options ──
// Replace these arrays with API calls to your backend
// if you want the dropdowns populated from the database.
export const OPTIONS = {
    bookings: [
        'BILATERAL BCS + SENTINEL NODE',
        'LAPAROSKOPISK KOLEKTOMI',
        'TOTAL HOFTEALLOPLASTIK',
        'ABDOMINALPLASTIK',
        'LAPAROSKOPISK APPENDEKTOMI',
        'ARTROSKOPI KNÆ',
        'THYREOIDEKTOMI TOTAL',
        'MASTEKTOMI MED REKONSTRUKTION',
        'RYGOPERATION L4-L5 FUSION',
        'LAPAROSKOPISK CHOLECYSTEKTOMI',
    ],
    classifications: [
        'BRYSTKIRURGI',
        'ABDOMINALKIRURGI',
        'ORTOPÆDKIRURGI',
        'PLASTIKKIRURGI',
        'ENDOKRINKIRURGI',
        'NEUROKIRURGI',
    ],
    specialties:   ['Breast', 'Abdominal', 'Orthopaedic', 'Plastic', 'Endocrine', 'Neuro'],
    hospitals:     ['All_hospital', 'Rigshospitalet', 'Herlev', 'Bispebjerg'],
    anesthesias:   ['All_anesthesiatype', 'GA', 'Spinal', 'Epidural'],
    ageGroups:     ['All_Age group', '18-65', '65+'],
    asaGroups:     ['All_ASA group', 'ASA 1-2', 'ASA 3-4'],
};