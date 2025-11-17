import { Template, FieldType } from '../types';

export const deaconessesReportTemplate: Template = {
    id: 'deaconesses-report',
    name: "Deaconesses' Department Quarterly Report",
    description: "A quarterly report for the Deaconesses' Department.",
    sections: [
        {
            id: 'ds-s1-info',
            title: 'Section 1: General Information',
            isTable: true,
            columns: ['Field', 'Details'],
            fields: [
                { id: 'ds-gi1', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Western Highlands Mission' },
                { id: 'ds-gi2', label: 'Church Name', type: FieldType.TEXT, value: 'Gateway SDA Church' },
                { id: 'ds-gi3', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q3 - 2025' },
                { id: 'ds-gi4', label: 'Head Deaconess', type: FieldType.TEXT, value: 'Jennifer Max' },
                { id: 'ds-gi5', label: 'Assistant Head Deaconess', type: FieldType.TEXT, value: 'Lillian Luke' },
                { id: 'ds-gi6', label: 'Number of Deaconesses Serving', type: FieldType.NUMBER, value: 9 },
                { id: 'ds-gi7', label: 'Prepared By', type: FieldType.TEXT, value: 'Jennifer Max' },
                { id: 'ds-gi8', label: 'Date Submitted', type: FieldType.DATE, value: '2025-06-30' },
            ]
        },
        {
            id: 'ds-s2-worship',
            title: 'Section 2: Worship & Ordinances',
            fields: [
                { id: 'ds-wo1', label: 'Communion Services Prepared', type: FieldType.TEXTAREA, value: '1 - Set up tables, prepared emblems, linens' },
                { id: 'ds-wo1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ds-wo2', label: 'Communion Supplies', type: FieldType.TEXTAREA, value: 'K180 spent (bread, grape juice, new tablecloths)' },
                { id: 'ds-wo3', label: 'Baptismal Services Assisted', type: FieldType.TEXTAREA, value: '2 - Prepared robes & towels, assisted candidates' },
                { id: 'ds-wo3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ds-wo4', label: 'Funeral Services Assisted', type: FieldType.TEXTAREA, value: '2 - Supported bereaved families with food and hospitality' },
                { id: 'ds-wo4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ds-wo5', label: 'Other Worship-Related Duties', type: FieldType.TEXTAREA, value: 'Assisted with foot-washing arrangement' },
                { id: 'ds-wo5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'ds-s3-visitation',
            title: 'Section 3: Visitation & Care',
            fields: [
                { id: 'ds-vc1', label: 'Visitation of Sick/Shut-ins', type: FieldType.TEXTAREA, value: '5 homes visited, provided prayer & encouragement' },
                { id: 'ds-vc1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ds-vc2', label: 'Support for Bereaved Families', type: FieldType.TEXTAREA, value: '2 families supported with food parcels & presence' },
                { id: 'ds-vc2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ds-vc3', label: 'Support for Widows/Orphans', type: FieldType.TEXTAREA, value: '5 widows received weekly check-ins' },
                { id: 'ds-vc3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ds-vc4', label: 'Welfare/Practical Assistance', type: FieldType.TEXTAREA, value: 'Provided meals to one family during illness' },
                { id: 'ds-vc4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ds-vc5', label: 'Other Acts of Service', type: FieldType.TEXTAREA, value: 'Partnered with Deacons for hospital visit' },
                { id: 'ds-vc5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'ds-s4-hospitality',
            title: 'Section 4: Hospitality & Fellowship',
            fields: [
                { id: 'ds-hf1', label: 'Fellowship Meals Organized', type: FieldType.TEXTAREA, value: '1 combined fellowship lunch (80 attendees)' },
                { id: 'ds-hf1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ds-hf2', label: 'Hospitality for Visitors/Guests', type: FieldType.TEXTAREA, value: 'Every Sabbath – 2 deaconesses rostered' },
                { id: 'ds-hf2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ds-hf3', label: 'Support for Weddings/Child Dedications', type: FieldType.TEXTAREA, value: 'Assisted in 1 wedding and 1 baby dedication' },
                { id: 'ds-hf3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ds-hf4', label: 'Other Activities', type: FieldType.TEXTAREA, value: "Decorated church for Mother's Day" },
                { id: 'ds-hf4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'ds-s5-financial',
            title: 'Section 5: Financial Acquittals',
            isTable: true,
            columns: ['Activity/Item', 'Budget Approved', 'Amount Spent', 'Balance', 'Remarks'],
            fields: [
                { id: 'ds-fin1', label: 'Communion Supplies', type: FieldType.NUMBER, value: 200, notes: '180,20,Bread, juice, linens' },
                { id: 'ds-fin2', label: 'Baptismal Supplies', type: FieldType.NUMBER, value: 250, notes: '240,10,Gowns cleaned & repaired' },
                { id: 'ds-fin3', label: 'Welfare/Visitation Support', type: FieldType.NUMBER, value: 400, notes: '390,10,Food parcels, hospital visit' },
                { id: 'ds-fin4', label: 'Hospitality/Fellowship', type: FieldType.NUMBER, value: 300, notes: '280,20,Fellowship meal, flowers' },
                { id: 'ds-fin-total', label: 'TOTAL', type: FieldType.NUMBER, value: 1150, notes: '1090,60,All acquitted' },
            ]
        },
        {
            id: 'ds-s6-challenges',
            title: 'Section 6: Challenges & Needs',
            fields: [
                { id: 'ds-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Limited budget for visitation and welfare.' },
                { id: 'ds-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Need for storage space for communion and baptismal supplies.' },
                { id: 'ds-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'More training for younger deaconesses.' },
            ]
        },
        {
            id: 'ds-s7-goals',
            title: 'Section 7: Goals & Recommendations',
            fields: [
                { id: 'ds-gr1', label: 'Goal/Recommendation 1', type: FieldType.TEXTAREA, value: 'Organize training session for all deaconesses in Q3.' },
                { id: 'ds-gr2', label: 'Goal/Recommendation 2', type: FieldType.TEXTAREA, value: 'Strengthen coordination with Deacons in welfare ministry.' },
                { id: 'ds-gr3', label: 'Goal/Recommendation 3', type: FieldType.TEXTAREA, value: 'Request additional funds for regular visitation.' },
            ]
        },
        {
            id: 'ds-s8-footer',
            title: 'Signatories',
            fields: [
                { id: 'ds-sig1-prep', label: 'Prepared by: Jennifer Max', type: FieldType.TEXT, value: '' },
                { id: 'ds-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
                { id: 'ds-sig2-asst', label: 'Assistant Head Deaconess: Lillian Luke', type: FieldType.TEXT, value: '' },
                { id: 'ds-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
                { id: 'ds-sig3-recv', label: 'Received by: Pastor Rex Nathan', type: FieldType.TEXT, value: '' },
                { id: 'ds-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
            ]
        }
    ]
};