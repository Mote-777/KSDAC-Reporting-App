import { Template, FieldType } from '../types';

export const sabbathSchoolReportTemplate: Template = {
    id: 'sabbath-school-report',
    name: "Sabbath School Quarterly Report",
    description: "A quarterly report for the Sabbath School department.",
    sections: [
        {
            id: 'ss-s1-header',
            title: "Sabbath School Quarterly Report",
            fields: [
                { id: 'ss-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Makana Seventh-day Adventist Church' },
                { id: 'ss-f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q1 (Jan-Mar)' },
                { id: 'ss-f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
                { id: 'ss-f4-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'CPC' },
            ]
        },
        {
            id: 'ss-s2-general-info',
            title: '1. General Information',
            isTable: true,
            columns: ['Item', 'Details'],
            fields: [
                { id: 'ss-gi1', label: 'Sabbath School Superintendent', type: FieldType.TEXT, value: 'Sister Lydia Owusu' },
                { id: 'ss-gi2', label: 'Assistant(s)', type: FieldType.TEXT, value: 'Elder Daniel Boateng' },
                { id: 'ss-gi3', label: 'Secretary', type: FieldType.TEXT, value: 'Brother Samuel Adjei' },
                { id: 'ss-gi4', label: 'Teachers/Facilitators', type: FieldType.NUMBER, value: 12 },
                { id: 'ss-gi5', label: 'Date Submitted', type: FieldType.DATE, value: '2025-04-14' },
            ],
        },
        {
            id: 'ss-s3-divisions',
            title: '2. Sabbath School Divisions',
            isTable: true,
            columns: ['Division', 'Enrolled', 'Average Attendance', 'Teachers Assigned', 'Notes'],
            fields: [
                { id: 'ss-div1', label: 'Beginners (0-2 yrs)', type: FieldType.NUMBER, value: 6, notes: '5,1,Parents involved' },
                { id: 'ss-div2', label: 'Kindergarten (3-5 yrs)', type: FieldType.NUMBER, value: 10, notes: '9,1,Good participation' },
                { id: 'ss-div3', label: 'Primary (6-9 yrs)', type: FieldType.NUMBER, value: 14, notes: '12,2,Active in memory verses' },
                { id: 'ss-div4', label: 'Juniors (10-14 yrs)', type: FieldType.NUMBER, value: 11, notes: '10,2,Helped lead mission story' },
                { id: 'ss-div5', label: 'Youth / Young Adults', type: FieldType.NUMBER, value: 18, notes: '15,3,Strong discussion groups' },
                { id: 'ss-div6', label: 'Adults', type: FieldType.NUMBER, value: 55, notes: '45,3,Good attendance' },
                { id: 'ss-div-total', label: 'Total', type: FieldType.NUMBER, value: 114, notes: '96,12,' },
            ]
        },
        {
            id: 'ss-s4-programs',
            title: '3. Weekly Programs Conducted',
            isTable: true,
            columns: ['Activity', 'Frequency', 'Notes'],
            fields: [
                { id: 'ss-wp1', label: 'Opening Exercises', type: FieldType.TEXT, value: 'Every Sabbath', notes: 'Led by superintendent team' },
                { id: 'ss-wp1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ss-wp2', label: 'Lesson Study', type: FieldType.TEXT, value: 'Every Sabbath', notes: 'Divisions well attended' },
                { id: 'ss-wp2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ss-wp3', label: 'Mission Story / Offering', type: FieldType.TEXT, value: 'Every Sabbath', notes: 'Children often presented' },
                { id: 'ss-wp3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ss-wp4', label: 'Special Programs', type: FieldType.TEXT, value: 'Global Youth Day (Mar 15)', notes: 'Excellent youth involvement' },
                { id: 'ss-wp4-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'ss-s5-outreach',
            title: '4. Outreach & Mission Activities',
            isTable: true,
            columns: ['Activity', 'Details', 'Results'],
            fields: [
                { id: 'ss-om1', label: 'Sabbath School Action Units', type: FieldType.TEXT, value: '4 care groups active', notes: '2 Bible studies ongoing' },
                { id: 'ss-om1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ss-om2', label: 'Community Outreach', type: FieldType.TEXT, value: 'Visited local hospital – Feb 23', notes: '30 patients prayed for, food donated' },
                { id: 'ss-om2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ss-om3', label: 'Mission Offering Promotion', type: FieldType.TEXT, value: 'Mission spotlight presented weekly', notes: 'K 2,300 raised' },
                { id: 'ss-om4', label: 'Bible Studies', type: FieldType.TEXT, value: 'Juniors assisting in 1 evangelistic study', notes: '3 interests identified' },
                { id: 'ss-om4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'ss-s6-financial',
            title: '5. Financial Accountability (K)',
            isTable: true,
            columns: ['Item', 'Collected', 'Used', 'Balance', 'Notes'],
            fields: [
                { id: 'ss-fin1', label: 'Sabbath School Offerings', type: FieldType.NUMBER, value: 4000, notes: '3500,500,Lesson supplies, mission support' },
                { id: 'ss-fin2', label: 'Mission Offerings', type: FieldType.NUMBER, value: 2300, notes: '2300,0,Forwarded to Conference' },
                { id: 'ss-fin3', label: 'Special Donations', type: FieldType.NUMBER, value: 600, notes: '500,100,Hospital outreach' },
                { id: 'ss-fin-total', label: 'Total', type: FieldType.NUMBER, value: 6900, notes: '6300,600,' },
            ]
        },
        {
            id: 'ss-s7-challenges',
            title: '6. Challenges & Needs',
            fields: [
                { id: 'ss-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Some divisions lack enough illustrated lesson materials.' },
                { id: 'ss-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: "Limited classroom space for children's divisions." },
                { id: 'ss-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Care group participation needs strengthening.' },
            ]
        },
        {
            id: 'ss-s8-plans',
            title: '7. Plans for Next Quarter',
            fields: [
                { id: 'ss-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Organize Sabbath School Teachers Training Workshop.' },
                { id: 'ss-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Conduct joint outreach with Youth Department.' },
                { id: 'ss-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: "Fundraise for additional children's lesson supplies." },
            ]
        },
        {
            id: 'ss-s9-footer',
            title: 'Signatories',
            fields: [
                { id: 'ss-sig1-prep', label: 'Prepared by: Lydia Owusu', type: FieldType.TEXT, value: '' },
                { id: 'ss-sig1-date', label: 'Date', type: FieldType.DATE, value: '' },
                { id: 'ss-sig2-sec', label: 'Secretary: Samuel Adjei', type: FieldType.TEXT, value: '' },
                { id: 'ss-sig2-date', label: 'Date', type: FieldType.DATE, value: '' },
                { id: 'ss-sig3-recv', label: 'Received by: Pastor Hudson Kem', type: FieldType.TEXT, value: '' },
                { id: 'ss-sig3-date', label: 'Date', type: FieldType.DATE, value: '' },
            ]
        }
    ]
};