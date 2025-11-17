import { Template, FieldType } from '../types';

export const childrensMinistriesReportTemplate: Template = {
    id: 'childrens-ministries-report',
    name: "Children's Ministries Quarterly Report",
    description: "A quarterly report for the Children's Ministries department.",
    sections: [
        {
            id: 'cm-s1-header',
            title: "Children's Ministries Quarterly Report",
            fields: [
                { id: 'cm-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Grace Seventh-day Adventist Church' },
                { id: 'cm-f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q1 (Jan-Mar)' },
                { id: 'cm-f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
                { id: 'cm-f4-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Western Highlands Mission' },
            ]
        },
        {
            id: 'cm-s2-general-info',
            title: '1. General Information',
            isTable: true,
            columns: ['Item', 'Details'],
            fields: [
                { id: 'cm-gi1', label: "Children's Ministries Leader", type: FieldType.TEXT, value: 'Kwame Appiah' },
                { id: 'cm-gi2', label: 'Assistant(s)', type: FieldType.TEXT, value: 'Dora Asante' },
                { id: 'cm-gi3', label: 'Teachers/Volunteers', type: FieldType.NUMBER, value: 6 },
                { id: 'cm-gi4', label: 'Number of Children (0–14 years)', type: FieldType.NUMBER, value: 42 },
                { id: 'cm-gi5', label: 'Date Submitted', type: FieldType.DATE, value: '2025-04-08' },
            ],
        },
        {
            id: 'cm-s3-ss-divisions',
            title: '2. Sabbath School Divisions',
            isTable: true,
            columns: ['Division', 'Number Enrolled', 'Average Attendance', 'Teachers Assigned', 'Notes'],
            fields: [
                { id: 'cm-ssd1', label: 'Beginners (0-2 yrs)', type: FieldType.NUMBER, value: 5, notes: '4,1,Regular attendance' },
                { id: 'cm-ssd2', label: 'Kindergarten (3-5 yrs)', type: FieldType.NUMBER, value: 10, notes: '9,1,Memory verses well learned' },
                { id: 'cm-ssd3', label: 'Primary (6-9 yrs)', type: FieldType.NUMBER, value: 15, notes: '12,2,Active in quizzes' },
                { id: 'cm-ssd4', label: 'Juniors (10-14 yrs)', type: FieldType.NUMBER, value: 12, notes: '11,2,Leading in song & prayer' },
                { id: 'cm-ssd-total', label: 'Total', type: FieldType.NUMBER, value: 42, notes: '36,6,' },
            ]
        },
        {
            id: 'cm-s4-programs',
            title: '3. Programs & Activities Conducted',
            isTable: true,
            columns: ['Activity', 'Details/Results'],
            fields: [
                { id: 'cm-pa1', label: "Weekly Children's Sabbath School Classes", type: FieldType.TEXT, value: 'Held every Sabbath with lesson study and singing' },
                { id: 'cm-pa1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'cm-pa2', label: 'Vacation Bible School', type: FieldType.TEXT, value: 'Not held this quarter' },
                { id: 'cm-pa2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'cm-pa3', label: "Children's Sabbath / Special Days", type: FieldType.TEXT, value: 'Children led entire worship service in March' },
                { id: 'cm-pa3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'cm-pa4', label: 'Bible Quiz/Story Programs', type: FieldType.TEXT, value: 'Bible Quiz on Daniel held in February (8 winners awarded)' },
                { id: 'cm-pa4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'cm-pa5', label: 'Outreach/Mission Projects', type: FieldType.TEXT, value: 'Children visited local orphanage with 25 food packages' },
                { id: 'cm-pa5-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'cm-s5-participation',
            title: '4. Participation & Involvement',
            fields: [
                { id: 'cm-pi1', label: 'Average Weekly Attendance', type: FieldType.NUMBER, value: 36 },
                { id: 'cm-pi2', label: 'Active Teachers/Volunteers', type: FieldType.NUMBER, value: 6 },
                { id: 'cm-pi3', label: 'Parent Involvement', type: FieldType.TEXTAREA, value: '12 parents helped during orphanage visitation' },
            ]
        },
        {
            id: 'cm-s6-financial',
            title: '5. Financial Accountability (K)',
            isTable: true,
            columns: ['Item', 'Collected', 'Used', 'Balance', 'Notes'],
            fields: [
                { id: 'cm-fin1', label: "Children's Ministries Fund", type: FieldType.NUMBER, value: 1200, notes: '900,300,Lesson materials, quiz prizes' },
                { id: 'cm-fin2', label: 'Vacation Bible School Fund', type: FieldType.NUMBER, value: 0, notes: '0,0,Planned for next quarter' },
                { id: 'cm-fin3', label: 'Special Donations', type: FieldType.NUMBER, value: 400, notes: '350,50,Orphanage outreach' },
                { id: 'cm-fin-total', label: 'Total', type: FieldType.NUMBER, value: 1600, notes: '1250,350,' },
            ]
        },
        {
            id: 'cm-s7-challenges',
            title: '6. Challenges & Needs',
            fields: [
                { id: 'cm-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: "Limited supply of illustrated children's lesson guides." },
                { id: 'cm-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: "No permanent instruments for children's music." },
                { id: 'cm-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Need more training for new volunteer teachers.' },
            ]
        },
        {
            id: 'cm-s8-plans',
            title: '7. Plans for Next Quarter',
            fields: [
                { id: 'cm-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Organize Vacation Bible School in June.' },
                { id: 'cm-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: "Hold Children's Campout for Juniors." },
                { id: 'cm-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: "Launch a Children's Choir for Sabbath worship." },
            ]
        },
        {
            id: 'cm-s9-footer',
            title: 'Signatories',
            fields: [
                { id: 'cm-sig1-prep', label: 'Prepared by: Kwame Appiah', type: FieldType.TEXT, value: '' },
                { id: 'cm-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-04-08' },
                { id: 'cm-sig2-asst', label: 'Assistant: Dora Asante', type: FieldType.TEXT, value: '' },
                { id: 'cm-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-04-08' },
                { id: 'cm-sig3-recv', label: 'Received by: Clerk Gina Rani', type: FieldType.TEXT, value: '' },
                { id: 'cm-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-04-08' },
            ]
        }
    ]
};