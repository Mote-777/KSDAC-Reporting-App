import { Template, FieldType } from '../types';

export const parlReportTemplate: Template = {
    id: 'parl-report',
    name: "Public Affairs & Religious Liberty (PARL) Quarterly Report",
    description: "A quarterly report for the PARL department.",
    sections: [
        {
            id: 'parl-s1-header',
            title: "Public Affairs & Religious Liberty (PARL) Quarterly Report",
            fields: [
                { id: 'parl-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Daru Town Seventh-day Adventist Church' },
                { id: 'parl-f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q1 (Jan-Mar)' },
                { id: 'parl-f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
                { id: 'parl-f4-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'South West Papua Mission' },
            ]
        },
        {
            id: 'parl-s2-general-info',
            title: '1. General Information',
            isTable: true,
            columns: ['Item', 'Details'],
            fields: [
                { id: 'parl-gi1', label: 'PARL Leader', type: FieldType.TEXT, value: 'Elder Richard Mensah' },
                { id: 'parl-gi2', label: 'Assistant(s) / Committee Members', type: FieldType.NUMBER, value: 2 },
                { id: 'parl-gi3', label: 'Date Submitted', type: FieldType.DATE, value: '2025-04-13' },
            ],
        },
        {
            id: 'parl-s3-programs',
            title: '2. Programs & Activities Conducted',
            isTable: true,
            columns: ['Activity', 'Theme/Details', 'Attendance/Results'],
            fields: [
                { id: 'parl-pa1', label: 'Religious Liberty Sabbath', type: FieldType.TEXT, value: 'Theme: "Freedom of Conscience in Christ" - Jan 25', notes: '180 attendees' },
                { id: 'parl-pa1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'parl-pa2', label: 'Awareness Program', type: FieldType.TEXT, value: 'Seminar on "Sabbath Rights at Work & School" - Feb 9', notes: '60 members attended' },
                { id: 'parl-pa2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'parl-pa3', label: 'Advocacy for Members', type: FieldType.TEXT, value: 'Assisted 3 members with Sabbath accommodation letters', notes: '2 cases resolved' },
                { id: 'parl-pa3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'parl-pa4', label: 'Community Engagement', type: FieldType.TEXT, value: 'Visited district assemblyman to introduce church values', notes: '1 relationship established' },
                { id: 'parl-pa4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'parl-pa5', label: 'Relations with Civic Leaders', type: FieldType.TEXT, value: 'PARL leader attended interfaith forum in March', notes: 'Good visibility for church' },
                { id: 'parl-pa5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'parl-pa6', label: 'Distribution of Liberty Magazines', type: FieldType.TEXT, value: '25 copies distributed to members & 5 to local officials', notes: 'Positive feedback' },
                { id: 'parl-pa6-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'parl-s4-member-support',
            title: '3. Member Support & Cases',
            isTable: true,
            columns: ['Case Type', 'Number/Details', 'Outcome'],
            fields: [
                { id: 'parl-ms1', label: 'Workplace Sabbath Accommodation', type: FieldType.TEXT, value: '2 cases (factory workers)', notes: '1 approved, 1 pending' },
                { id: 'parl-ms2', label: 'School/Exams Sabbath Accommodation', type: FieldType.TEXT, value: '1 case (secondary school student)', notes: 'Approved reschedule' },
                { id: 'parl-ms3', label: 'Other Religious Liberty Issues', type: FieldType.TEXT, value: 'None this quarter', notes: '—' },
            ]
        },
        {
            id: 'parl-s5-collaboration',
            title: '4. Collaboration with Other Departments',
            isTable: true,
            columns: ['Department', 'Joint Activity', 'Results'],
            fields: [
                { id: 'parl-col1', label: 'Youth Ministries', type: FieldType.TEXT, value: 'Seminar for Adventist students on Sabbath issues', notes: '20 youth trained' },
                { id: 'parl-col1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'parl-col2', label: 'Education', type: FieldType.TEXT, value: 'Supported exam Sabbath accommodation for student', notes: 'Successful' },
                { id: 'parl-col2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'parl-col3', label: 'Elders/Church Board', type: FieldType.TEXT, value: 'Involved in letter-writing for workplace cases', notes: 'Effective advocacy' },
                { id: 'parl-col3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'parl-s6-financial',
            title: '5. Financial Accountability (K)',
            isTable: true,
            columns: ['Item', 'Collected', 'Used', 'Balance', 'Notes'],
            fields: [
                { id: 'parl-fin1', label: 'PARL Fund', type: FieldType.NUMBER, value: 1500, notes: '1200,300,Travel, printing letters' },
                { id: 'parl-fin2', label: 'Liberty Magazine Subscriptions', type: FieldType.NUMBER, value: 800, notes: '700,100,30 copies ordered' },
                { id: 'parl-fin3', label: 'Special Donations', type: FieldType.NUMBER, value: 500, notes: '400,100,Civic engagement' },
                { id: 'parl-fin-total', label: 'Total', type: FieldType.NUMBER, value: 2800, notes: '2300,500,' },
            ]
        },
        {
            id: 'parl-s7-challenges',
            title: '6. Challenges & Needs',
            fields: [
                { id: 'parl-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Limited funds to subscribe to more Liberty Magazines.' },
                { id: 'parl-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Some employers resistant to Sabbath accommodation requests.' },
                { id: 'parl-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Need more church member awareness of religious rights.' },
            ]
        },
        {
            id: 'parl-s8-plans',
            title: '7. Plans for Next Quarter',
            fields: [
                { id: 'parl-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Organize community interfaith dialogue on religious freedom.' },
                { id: 'parl-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Train 5 youth as Religious Liberty Ambassadors.' },
                { id: 'parl-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Distribute 50 Liberty Magazines to schools and local leaders.' },
            ]
        },
        {
            id: 'parl-s9-footer',
            title: 'Signatories',
            fields: [
                { id: 'parl-sig1-prep', label: 'Prepared by: Richard Mensah', type: FieldType.TEXT, value: '' },
                { id: 'parl-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-04-13' },
                { id: 'parl-sig2-cm', label: 'Committee Member: Grace Agyeman', type: FieldType.TEXT, value: '' },
                { id: 'parl-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-04-13' },
                { id: 'parl-sig3-recv', label: 'Received by: Pastor David Kelly', type: FieldType.TEXT, value: '' },
                { id: 'parl-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-04-13' },
            ]
        }
    ]
};