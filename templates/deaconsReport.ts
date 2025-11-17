import { Template, FieldType } from '../types';

export const deaconsReportTemplate: Template = {
    id: 'deacons-report',
    name: "Deacons' Department Quarterly Report",
    description: "A quarterly report for the Deacons' Department.",
    sections: [
        {
            id: 'd-s1-info',
            title: 'Section 1: General Information',
            isTable: true,
            columns: ['Field', 'Details'],
            fields: [
                { id: 'd-gi1', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Morobe Mission' },
                { id: 'd-gi2', label: 'Church Name', type: FieldType.TEXT, value: 'Kabob SDA Church' },
                { id: 'd-gi3', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q2 - 2025' },
                { id: 'd-gi4', label: 'Head Deacon', type: FieldType.TEXT, value: 'Brother John Kila' },
                { id: 'd-gi5', label: 'Assistant Head Deacon', type: FieldType.TEXT, value: 'Jonah Pingi' },
                { id: 'd-gi6', label: 'Number of Deacons Serving', type: FieldType.NUMBER, value: 7 },
                { id: 'd-gi7', label: 'Prepared By', type: FieldType.TEXT, value: 'John Kila' },
                { id: 'd-gi8', label: 'Date Submitted', type: FieldType.DATE, value: '2025-06-30' },
            ]
        },
        {
            id: 'd-s2-worship',
            title: 'Section 2: Worship & Ordinances',
            fields: [
                { id: 'd-wo1', label: 'Communion Services Assisted', type: FieldType.TEXTAREA, value: '1 – Prepared tables, assisted pastor, washed utensils' },
                { id: 'd-wo1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'd-wo2', label: 'Baptismal Services Assisted', type: FieldType.TEXTAREA, value: '2 - Prepared gowns, pool, assisted candidates' },
                { id: 'd-wo2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'd-wo3', label: 'Funeral Services Assisted', type: FieldType.TEXTAREA, value: '3 – Helped with logistics and order' },
                { id: 'd-wo3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'd-wo4', label: 'Sabbath Worship Support', type: FieldType.TEXTAREA, value: '12 Sabbaths - ushering, offering collection, seating' },
                { id: 'd-wo4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'd-wo5', label: 'Other Worship-Related Duties', type: FieldType.TEXTAREA, value: 'Supported AY rally at district level' },
                { id: 'd-wo5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'd-s3-property',
            title: 'Section 3: Church Property & Maintenance',
            fields: [
                { id: 'd-pm1', label: 'Cleaning & Upkeep of Sanctuary', type: FieldType.TEXTAREA, value: 'Weekly roster, all deacons participated' },
                { id: 'd-pm1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'd-pm2', label: 'Grounds & Property Care', type: FieldType.TEXTAREA, value: 'Cut grass and cleaned yard twice' },
                { id: 'd-pm2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'd-pm3', label: 'Repairs/Small Maintenance', type: FieldType.TEXTAREA, value: 'Fixed leaking roof, replaced 4 bulbs' },
                { id: 'd-pm3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'd-pm4', label: 'Security & Order', type: FieldType.TEXTAREA, value: '2 deacons rostered each Sabbath' },
                { id: 'd-pm5', label: 'Other Duties', type: FieldType.TEXTAREA, value: 'Helped arrange chairs for big church wedding' },
                { id: 'd-pm5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'd-s4-visitation',
            title: 'Section 4: Visitation & Welfare Support',
            fields: [
                { id: 'd-vws1', label: 'Visitation of Sick/Needy', type: FieldType.TEXTAREA, value: '6 homes visited, prayed with families' },
                { id: 'd-vws1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'd-vws2', label: 'Support for Widows & Orphans', type: FieldType.TEXTAREA, value: 'Gave food parcels to 3 widows' },
                { id: 'd-vws2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'd-vws3', label: 'Distribution of Aid', type: FieldType.TEXTAREA, value: 'Assisted Community Services dept. with clothing distribution' },
                { id: 'd-vws3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'd-vws4', label: 'Assistance to Members in Need', type: FieldType.TEXTAREA, value: 'Helped one family with transport for funeral' },
                { id: 'd-vws4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'd-vws5', label: 'Other Acts of Service', type: FieldType.TEXTAREA, value: 'Assisted deaconesses during hospital visit' },
                { id: 'd-vws5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'd-s5-financial',
            title: 'Section 5: Financial Acquittals',
            isTable: true,
            columns: ['Activity/Item', 'Budget Approved', 'Amount Spent', 'Balance', 'Remarks'],
            fields: [
                { id: 'd-fin1', label: 'Communion Supplies', type: FieldType.NUMBER, value: 200, notes: '180,20,Bread, wine, cups' },
                { id: 'd-fin2', label: 'Baptismal Supplies', type: FieldType.NUMBER, value: 300, notes: '280,20,3 gowns repaired, towels purchased' },
                { id: 'd-fin3', label: 'Welfare/Visitation Support', type: FieldType.NUMBER, value: 400, notes: '390,10,Food parcels, fuel for visitation' },
                { id: 'd-fin4', label: 'Church Maintenance', type: FieldType.NUMBER, value: 500, notes: '450,50,Roof repair & bulbs' },
                { id: 'd-fin-total', label: 'TOTAL', type: FieldType.NUMBER, value: 1400, notes: '1300,100,All acquitted' },
            ]
        },
        {
            id: 'd-s6-challenges',
            title: 'Section 6: Challenges & Needs',
            fields: [
                { id: 'd-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Limited transport for funerals and visitations.' },
                { id: 'd-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Need for better storage space for communion/baptismal supplies.' },
                { id: 'd-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'More funds needed for ongoing property maintenance.' },
            ]
        },
        {
            id: 'd-s7-goals',
            title: 'Section 7: Goals & Recommendations',
            fields: [
                { id: 'd-gr1', label: 'Goal/Recommendation 1', type: FieldType.TEXTAREA, value: 'Plan major church clean-up day with members in Q3.' },
                { id: 'd-gr2', label: 'Goal/Recommendation 2', type: FieldType.TEXTAREA, value: 'Request budget increase for maintenance and welfare.' },
                { id: 'd-gr3', label: 'Goal/Recommendation 3', type: FieldType.TEXTAREA, value: 'Train younger deacons to improve rotation of duties.' },
            ]
        },
        {
            id: 'd-s8-footer',
            title: 'Signatories',
            fields: [
                { id: 'd-sig1-prep', label: 'Prepared by: John Kila', type: FieldType.TEXT, value: '' },
                { id: 'd-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
                { id: 'd-sig2-asst', label: 'Assistant Head Deacon: Jonah Pingi', type: FieldType.TEXT, value: '' },
                { id: 'd-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
                { id: 'd-sig3-recv', label: 'Received by: Pastor Damien Lovai', type: FieldType.TEXT, value: '' },
                { id: 'd-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
            ]
        }
    ]
};