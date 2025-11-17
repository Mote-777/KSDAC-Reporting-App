import { Template, FieldType } from '../types';

export const stewardshipDepartmentReportTemplate: Template = {
    id: 'stewardship-dept-report',
    name: "Stewardship Department Quarterly Report",
    description: "A quarterly report for the Stewardship Department.",
    sections: [
        {
            id: 'sd-s1-header',
            title: "Stewardship Department Quarterly Report",
            fields: [
                { id: 'sd-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Madang Town SDA Church' },
                { id: 'sd-f2-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Madang Manus Mission' },
                { id: 'sd-f3-quarter', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q3 - 2025' },
            ]
        },
        {
            id: 'sd-s2-details',
            title: '1. Department Details',
            fields: [
                { id: 'sd-d1', label: 'Stewardship Leader', type: FieldType.TEXT, value: 'Elder Joseph Manoa' },
                { id: 'sd-d2', label: 'Assistant', type: FieldType.TEXT, value: 'Lisa Kuri' },
                { id: 'sd-d3', label: 'Reports To', type: FieldType.TEXT, value: 'Church Board' },
            ]
        },
        {
            id: 'sd-s3-summary',
            title: '2. Tithes & Offerings Summary',
            isTable: true,
            columns: ['Category', 'This Quarter', 'Previous Quarter', 'Change (%)', 'Remarks'],
            fields: [
                { id: 'sd-tos1', label: 'Total Tithes Remitted', type: FieldType.TEXT, value: 'K52,000', notes: 'K48,500,+7%,Growth in consistency' },
                { id: 'sd-tos2', label: 'Local Church Budget Offerings', type: FieldType.TEXT, value: 'K8,200', notes: 'K7,100,+15%,More pledges received' },
                { id: 'sd-tos3', label: 'Sabbath School Offerings', type: FieldType.TEXT, value: 'K3,500', notes: 'K3,200,+9%,Encouraging trend' },
                { id: 'sd-tos4', label: 'Mission Offerings', type: FieldType.TEXT, value: 'K1,900', notes: 'K2,100,-10%,Needs promotion' },
                { id: 'sd-tos5', label: 'Special Projects Offerings', type: FieldType.TEXT, value: 'K2,700', notes: 'K2,000,+35%,Camp meeting support' },
            ]
        },
        {
            id: 'sd-s4-education',
            title: '3. Stewardship Education & Programs',
            isTable: true,
            columns: ['Program/Activity', 'Date(s)', 'Venue/Location', 'Attendance', 'Key Outcomes'],
            fields: [
                { id: 'sd-ep1', label: 'Stewardship Sabbath', type: FieldType.TEXT, value: 'Apr 13', notes: 'Boroko SDA,280,Strong sermon focus on faithfulness' },
                { id: 'sd-ep1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'sd-ep2', label: 'Seminar: Biblical Finance', type: FieldType.TEXT, value: 'May 11', notes: 'Church Hall,65,Members learned budgeting skills' },
                { id: 'sd-ep2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'sd-ep3', label: 'Small Group Studies', type: FieldType.TEXT, value: 'Weekly', notes: '6 homes,40+,Positive testimonies' },
                { id: 'sd-ep3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'sd-ep4', label: 'Youth Stewardship Sabbath', type: FieldType.TEXT, value: 'Jun 15', notes: 'Boroko SDA,70,Youth pledged systematic giving' },
                { id: 'sd-ep4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'sd-s5-participation',
            title: '4. Member Participation & Commitment',
            isTable: true,
            columns: ['Category', 'Number/Percentage', 'Notes'],
            fields: [
                { id: 'sd-mpc1', label: 'Members Returning Tithe Regularly', type: FieldType.TEXT, value: '210 (78%)', notes: 'Some still irregular' },
                { id: 'sd-mpc2', label: 'Members Contributing to Local Budget', type: FieldType.TEXT, value: '180 (67%)', notes: 'Gradual improvement' },
                { id: 'sd-mpc3', label: 'Members Involved in Stewardship Programs', type: FieldType.NUMBER, value: 95, notes: 'Active in workshops' },
            ]
        },
        {
            id: 'sd-s6-financial-ed',
            title: '5. Financial Education Initiatives',
            isTable: true,
            columns: ['Training/Workshop', 'Date', 'Facilitator', 'Participants', 'Outcomes'],
            fields: [
                { id: 'sd-fei1', label: 'Budgeting & Debt Management', type: FieldType.TEXT, value: 'May 25', notes: 'Pastor Kalai,30,Improved family budgeting awareness' },
                { id: 'sd-fei1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'sd-s7-financial-report',
            title: '6. Financial Report (Departmental)',
            fields: [
                { id: 'sd-fin-income', label: 'Income', type: FieldType.TEXTAREA, value: 'Offerings/Donations: K800 (Collected during Stewardship Sabbath)\nConference/District Support: K400 (For seminar)\nOther (Book Sales): K150 (Stewardship devotional)\nTotal Income: K1,350' },
                { id: 'sd-fin-exp', label: 'Expenditure', type: FieldType.TEXTAREA, value: 'Stewardship Materials: K500 (Devotional guides)\nSeminars/Workshops: K600 (Food, materials)\nPromotion/Printing: K150 (Posters, flyers)\nTotal Expenditure: K1,250' },
                { id: 'sd-fin-bal', label: 'Balance Carried Forward', type: FieldType.TEXT, value: 'K100' },
            ]
        },
        {
            id: 'sd-s8-challenges',
            title: '7. Challenges & Needs',
            fields: [
                { id: 'sd-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Some members not consistent in systematic giving.' },
                { id: 'sd-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Need more stewardship education for youth and new believers.' },
            ]
        },
        {
            id: 'sd-s9-plans',
            title: '8. Plans for Next Quarter',
            fields: [
                { id: 'sd-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Organize Stewardship Week of Revival.' },
                { id: 'sd-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Launch family budgeting series.' },
                { id: 'sd-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Increase mission offering promotion.' },
            ]
        },
        {
            id: 'sd-s10-recommendations',
            title: '9. Recommendations to Church Board',
            fields: [
                { id: 'sd-r1', label: 'Recommendation 1', type: FieldType.TEXTAREA, value: 'Approve funds for printing stewardship pledge cards.' },
                { id: 'sd-r2', label: 'Recommendation 2', type: FieldType.TEXTAREA, value: 'Encourage Sabbath sermons to integrate stewardship themes once per month.' },
            ]
        },
        {
            id: 'sd-s11-footer',
            title: 'Signatories',
            fields: [
                { id: 'sd-sig1-prep', label: 'Prepared by: Elder Joseph Manoa', type: FieldType.TEXT, value: '' },
                { id: 'sd-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-05-25' },
                { id: 'sd-sig2-asst', label: 'Assistant: Lisa Kuri', type: FieldType.TEXT, value: '' },
                { id: 'sd-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-05-25' },
                { id: 'sd-sig3-recv', label: 'Received by: Pastor Mathew Pangi', type: FieldType.TEXT, value: '' },
                { id: 'sd-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-05-25' },
            ]
        }
    ]
};