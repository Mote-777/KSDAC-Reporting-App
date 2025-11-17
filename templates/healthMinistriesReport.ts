import { Template, FieldType } from '../types';

export const healthMinistriesReportTemplate: Template = {
    id: 'health-ministries-report',
    name: "Health Ministries Quarterly Report",
    description: "A quarterly report for the Health Ministries department.",
    sections: [
        {
            id: 'hm-s1-header',
            title: "Health Ministries Quarterly Report",
            fields: [
                { id: 'hm-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Talai Seventh-day Adventist Church' },
                { id: 'hm-f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q1 (Jan-Mar)' },
                { id: 'hm-f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
                { id: 'hm-f4-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'New Britain New Ireland Mission' },
            ]
        },
        {
            id: 'hm-s2-general-info',
            title: '1. General Information',
            isTable: true,
            columns: ['Item', 'Details'],
            fields: [
                { id: 'hm-gi1', label: 'Health Ministries Leader', type: FieldType.TEXT, value: 'Dr. Ruth Asare' },
                { id: 'hm-gi2', label: 'Assistant(s) / Committee Members', type: FieldType.NUMBER, value: 4 },
                { id: 'hm-gi3', label: 'Date Submitted', type: FieldType.DATE, value: '2025-04-11' },
            ],
        },
        {
            id: 'hm-s3-programs',
            title: '2. Programs & Activities Conducted',
            isTable: true,
            columns: ['Activity', 'Theme/Details', 'Attendance/Results'],
            fields: [
                { id: 'hm-pa1', label: 'Health Emphasis Day', type: FieldType.TEXT, value: 'Theme: "God\'s Plan for Wholeness" - Feb 15', notes: '120 members' },
                { id: 'hm-pa1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'hm-pa2', label: 'Health Seminar', type: FieldType.TEXT, value: 'Seminar on “Preventing Hypertension” – Jan 19', notes: '80 attendees' },
                { id: 'hm-pa2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'hm-pa3', label: 'Cooking Class', type: FieldType.TEXT, value: 'Vegetarian cooking demo – Mar 9', notes: '45 participants' },
                { id: 'hm-pa3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'hm-pa4', label: 'Medical Missionary Program', type: FieldType.TEXT, value: 'Door-to-door health literature + lifestyle talks', notes: '60 homes visited' },
                { id: 'hm-pa4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'hm-pa5', label: 'Health Screening', type: FieldType.TEXT, value: 'BP, sugar & BMI checks – Mar 16', notes: '75 people screened' },
                { id: 'hm-pa5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'hm-pa6', label: 'Community Health Expo', type: FieldType.TEXT, value: 'Joint with district clinic - Mar 30', notes: '200 community members served' },
                { id: 'hm-pa6-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'hm-s4-participation',
            title: '3. Participation & Involvement',
            fields: [
                { id: 'hm-pi1', label: 'Church Members Reached', type: FieldType.NUMBER, value: 180 },
                { id: 'hm-pi2', label: 'Community Members Reached', type: FieldType.NUMBER, value: 260 },
                { id: 'hm-pi3', label: 'Health Professionals Involved', type: FieldType.TEXT, value: '6 (3 nurses, 2 doctors, 1 dietician)' },
                { id: 'hm-pi4', label: 'Volunteers Engaged', type: FieldType.NUMBER, value: 15 },
            ]
        },
        {
            id: 'hm-s5-collaboration',
            title: '4. Collaboration with Other Departments',
            isTable: true,
            columns: ['Department', 'Joint Activity', 'Results'],
            fields: [
                { id: 'hm-col1', label: 'Family Ministries', type: FieldType.TEXT, value: 'Parenting seminar included health segment', notes: '40 families reached' },
                { id: 'hm-col1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'hm-col2', label: 'Youth Ministries', type: FieldType.TEXT, value: 'Youth assisted in community health expo', notes: '20 youth volunteers' },
                { id: 'hm-col2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'hm-col3', label: 'Adventist Possibility Ministries', type: FieldType.TEXT, value: 'Provided health checks during elderly visitation', notes: '10 elderly benefited' },
                { id: 'hm-col3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'hm-col4', label: 'Personal Ministries', type: FieldType.TEXT, value: 'Integrated health talks into Bible study groups', notes: '4 groups covered' },
                { id: 'hm-col4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'hm-s6-financial',
            title: '5. Financial Accountability (K)',
            isTable: true,
            columns: ['Item', 'Collected', 'Used', 'Balance', 'Notes'],
            fields: [
                { id: 'hm-fin1', label: 'Health Ministries Fund', type: FieldType.NUMBER, value: 2800, notes: '2300,500,Printing materials, snacks' },
                { id: 'hm-fin2', label: 'Health Expo / Outreach Fund', type: FieldType.NUMBER, value: 3500, notes: '3200,300,Screening supplies' },
                { id: 'hm-fin3', label: 'Special Donations', type: FieldType.NUMBER, value: 1200, notes: '1000,200,Cooking class sponsorship' },
                { id: 'hm-fin-total', label: 'Total', type: FieldType.NUMBER, value: 7500, notes: '6500,1000,' },
            ]
        },
        {
            id: 'hm-s7-challenges',
            title: '6. Challenges & Needs',
            fields: [
                { id: 'hm-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Limited funds for purchasing medical equipment.' },
                { id: 'hm-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Need projector for health education presentations.' },
                { id: 'hm-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Some community members lack follow-up after screenings.' },
            ]
        },
        {
            id: 'hm-s8-plans',
            title: '7. Plans for Next Quarter',
            fields: [
                { id: 'hm-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Organize Wellness Retreat Weekend.' },
                { id: 'hm-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Train 10 members in Medical Missionary Work.' },
                { id: 'hm-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Start weekly exercise & lifestyle club at church grounds.' },
            ]
        },
        {
            id: 'hm-s9-footer',
            title: 'Signatories',
            fields: [
                { id: 'hm-sig1-prep', label: 'Prepared by: Dr. Ivanka Ruth', type: FieldType.TEXT, value: '' },
                { id: 'hm-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-04-11' },
                { id: 'hm-sig2-cm', label: 'Committee Member: James Boateng', type: FieldType.TEXT, value: '' },
                { id: 'hm-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-04-11' },
                { id: 'hm-sig3-recv', label: 'Received by Church Clerk: Jim Lamech', type: FieldType.TEXT, value: '' },
                { id: 'hm-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-04-11' },
            ]
        }
    ]
};