import { Template, FieldType } from '../types';

export const familyMinistriesReportTemplate: Template = {
    id: 'family-ministries-report',
    name: "Family Ministries Quarterly Report",
    description: "A quarterly report for the Family Ministries department.",
    sections: [
        {
            id: 'fm-s1-header',
            title: "Family Ministries Quarterly Report",
            fields: [
                { id: 'fm-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Buin Seventh-day Adventist Church' },
                { id: 'fm-f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q1 (Jan-Mar)' },
                { id: 'fm-f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
                { id: 'fm-f4-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Bougainville Mission' },
            ]
        },
        {
            id: 'fm-s2-general-info',
            title: '1. General Information',
            isTable: true,
            columns: ['Item', 'Details'],
            fields: [
                { id: 'fm-gi1', label: 'Family Ministries Leaders', type: FieldType.TEXT, value: 'Elder & Mrs. Kusi' },
                { id: 'fm-gi2', label: 'Assistant(s) / Committee Members', type: FieldType.NUMBER, value: 3 },
                { id: 'fm-gi3', label: 'Date Submitted', type: FieldType.DATE, value: '2025-04-10' },
            ],
        },
        {
            id: 'fm-s3-programs',
            title: '2. Programs & Activities Conducted',
            isTable: true,
            columns: ['Activity', 'Theme/Details', 'Attendance/Results'],
            fields: [
                { id: 'fm-pa1', label: 'Family Life Sabbath', type: FieldType.TEXT, value: 'Theme: "Christ at the Center of the Home" – March 8', notes: '120 participants' },
                { id: 'fm-pa1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'fm-pa2', label: 'Marriage Enrichment Program', type: FieldType.TEXT, value: 'Workshop: "Strengthening Communication in Marriage" - Feb 15', notes: '25 couples' },
                { id: 'fm-pa2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'fm-pa3', label: 'Parenting Seminar', type: FieldType.TEXT, value: 'Seminar on "Raising Godly Children" – Jan 19', notes: '40 parents' },
                { id: 'fm-pa3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'fm-pa4', label: 'Counseling Sessions', type: FieldType.TEXT, value: '6 private counseling sessions (3 couples, 2 parents, 1 youth)', notes: 'Confidential' },
                { id: 'fm-pa5', label: 'Youth/Young Adult Family Program', type: FieldType.TEXT, value: 'Dialogue: "Preparing for Christian Marriage" – Mar 23', notes: '28 youths' },
                { id: 'fm-pa5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'fm-pa6', label: 'Community/Outreach', type: FieldType.TEXT, value: 'Family outreach to local orphanage with food donation', notes: '15 families participated' },
                { id: 'fm-pa6-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'fm-s4-participation',
            title: '3. Participation & Involvement',
            fields: [
                { id: 'fm-pi1', label: 'Families Reached', type: FieldType.NUMBER, value: 55 },
                { id: 'fm-pi2', label: 'Couples Reached', type: FieldType.NUMBER, value: 25 },
                { id: 'fm-pi3', label: 'Youth/Young Adults Reached', type: FieldType.NUMBER, value: 28 },
                { id: 'fm-pi4', label: 'Volunteers Involved', type: FieldType.NUMBER, value: 10 },
            ]
        },
        {
            id: 'fm-s5-collaboration',
            title: '4. Collaboration with Other Departments',
            isTable: true,
            columns: ['Department', 'Joint Activities', 'Results'],
            fields: [
                { id: 'fm-col1', label: "Children's Ministries", type: FieldType.TEXT, value: 'Joint Parenting Seminar', notes: '40 parents trained' },
                { id: 'fm-col1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'fm-col2', label: 'Youth Ministries', type: FieldType.TEXT, value: 'Youth Family Dialogue', notes: '28 youths engaged' },
                { id: 'fm-col2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'fm-col3', label: 'Elders / Personal Ministries', type: FieldType.TEXT, value: 'Marriage counselling support', notes: '3 couples assisted' },
            ]
        },
        {
            id: 'fm-s6-financial',
            title: '5. Financial Accountability (K)',
            isTable: true,
            columns: ['Item', 'Collected', 'Used', 'Balance', 'Notes'],
            fields: [
                { id: 'fm-fin1', label: 'Family Ministries Fund', type: FieldType.NUMBER, value: 2500, notes: '2000,500,Seminars, food' },
                { id: 'fm-fin2', label: 'Marriage/Parenting Programs', type: FieldType.NUMBER, value: 1800, notes: '1600,200,Materials & honorarium' },
                { id: 'fm-fin3', label: 'Retreats/Conferences', type: FieldType.NUMBER, value: 0, notes: '0,0,Planned for next quarter' },
                { id: 'fm-fin4', label: 'Special Donations', type: FieldType.NUMBER, value: 700, notes: '600,100,Orphanage outreach' },
                { id: 'fm-fin-total', label: 'Total', type: FieldType.NUMBER, value: 5000, notes: '4200,800,' },
            ]
        },
        {
            id: 'fm-s7-challenges',
            title: '6. Challenges & Needs',
            fields: [
                { id: 'fm-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Need for more trained counsellors.' },
                { id: 'fm-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Financial constraints for planned retreats.' },
                { id: 'fm-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Some couples hesitant to seek counselling.' },
            ]
        },
        {
            id: 'fm-s8-plans',
            title: '7. Plans for Next Quarter',
            fields: [
                { id: 'fm-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Organize Marriage Retreat Weekend in June.' },
                { id: 'fm-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Launch Family Bible Study Initiative.' },
                { id: 'fm-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Partner with Health Ministries for wellness program.' },
            ]
        },
        {
            id: 'fm-s9-footer',
            title: 'Signatories',
            fields: [
                { id: 'fm-sig1-prep', label: 'Prepared by: Elder & Mrs. Kusi', type: FieldType.TEXT, value: '' },
                { id: 'fm-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-05-10' },
                { id: 'fm-sig2-cm', label: 'Committee Member: Sister Abigail Owusu', type: FieldType.TEXT, value: '' },
                { id: 'fm-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-04-10' },
                { id: 'fm-sig3-recv', label: 'Received by: Pastor Ken Ryan', type: FieldType.TEXT, value: '' },
                { id: 'fm-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-04-10' },
            ]
        }
    ]
};