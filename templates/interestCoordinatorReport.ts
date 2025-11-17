import { Template, FieldType } from '../types';

export const interestCoordinatorReportTemplate: Template = {
    id: 'interest-coordinator-report',
    name: "Interest Coordinator Quarterly Report",
    description: "A report for tracking new interests, follow-ups, and evangelistic efforts.",
    sections: [
        {
            id: 'ic-s1-header',
            title: "Interest Coordinator Quarterly Report",
            fields: [
                { id: 'ic-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Goroka Central SDA Church' },
                { id: 'ic-f2-district', label: 'District', type: FieldType.TEXT, value: 'Goroka District' },
                { id: 'ic-f3-quarter', label: 'Quarter', type: FieldType.TEXT, value: '2nd' },
                { id: 'ic-f4-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
                { id: 'ic-f5-coordinator', label: 'Interest Coordinator', type: FieldType.TEXT, value: 'Sis. Mary Amos' },
                { id: 'ic-f6-contact', label: 'Contact / Phone', type: FieldType.TEXT, value: '7284 0932' },
            ]
        },
        {
            id: 'ic-s2-summary',
            title: 'A. Summary of Interests for the Quarter',
            isTable: true,
            columns: ['Category', 'Male', 'Female', 'Total'],
            fields: [
                { id: 'ic-sum1', label: 'New Interests Registered This Quarter', type: FieldType.NUMBER, value: 14, notes: '11,25' },
                { id: 'ic-sum2', label: 'Ongoing Bible Study Interests', type: FieldType.NUMBER, value: 10, notes: '8,18' },
                { id: 'ic-sum3', label: 'Interests Completed Bible Studies', type: FieldType.NUMBER, value: 5, notes: '3,8' },
                { id: 'ic-sum4', label: 'Interests Ready for Baptism', type: FieldType.NUMBER, value: 4, notes: '3,7' },
                { id: 'ic-sum5', label: 'Interests Baptized This Quarter', type: FieldType.NUMBER, value: 3, notes: '2,5' },
                { id: 'ic-sum6', label: 'Backsliders Reclaimed', type: FieldType.NUMBER, value: 2, notes: '1,3' },
                { id: 'ic-sum7', label: 'Total Active Interests', type: FieldType.NUMBER, value: 18, notes: '14,32' },
            ]
        },
        {
            id: 'ic-s3-source',
            title: 'B. Source of Interests',
            isTable: true,
            columns: ['Source', 'Number', 'Remarks'],
            fields: [
                { id: 'ic-src1', label: 'Evangelistic Crusades', type: FieldType.NUMBER, value: 7, notes: 'April 2025 Easter Crusade – 5 interests remained active' },
                { id: 'ic-src2', label: 'Small Groups / Care Groups', type: FieldType.NUMBER, value: 9, notes: 'From Hope Ambassadors & Family Light Groups' },
                { id: 'ic-src3', label: 'Sabbath School / Church Members', type: FieldType.NUMBER, value: 4, notes: 'Brought by members through personal witness' },
                { id: 'ic-src4', label: 'Community Outreach / Health Ministry', type: FieldType.NUMBER, value: 3, notes: 'From health expo and family seminar' },
                { id: 'ic-src5', label: 'Literature Evangelism / Voice of Prophecy', type: FieldType.NUMBER, value: 2, notes: 'Received VOP Bible lessons' },
                { id: 'ic-src6', label: 'Others (specify)', type: FieldType.TEXT, value: '', notes: '' },
            ]
        },
        {
            id: 'ic-s4-activities',
            title: 'C. Follow-Up and Visitation Activities',
            isTable: true,
            columns: ['Activity Type', 'Number Conducted', 'Remarks'],
            fields: [
                { id: 'ic-act1', label: 'Home Visits Made', type: FieldType.NUMBER, value: 22, notes: 'Weekly visits done by small group leaders' },
                { id: 'ic-act1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ic-act2', label: 'Bible Studies Conducted', type: FieldType.NUMBER, value: 15, notes: 'Combination of home and Zoom sessions' },
                { id: 'ic-act2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ic-act3', label: 'Prayer Sessions with Interests', type: FieldType.NUMBER, value: 10, notes: 'Every Sabbath afternoon' },
                { id: 'ic-act3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ic-act4', label: 'Transport/Support Provided', type: FieldType.NUMBER, value: 4, notes: 'K80 spent on PMV transport for follow-up' },
                { id: 'ic-act4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ic-act5', label: 'Interests Attending Church Regularly', type: FieldType.NUMBER, value: 12, notes: 'Attend divine service weekly' },
                { id: 'ic-act5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'ic-s5-cooperation',
            title: 'D. Cooperation with Other Church Departments',
            isTable: true,
            columns: ['Department', 'Type of Support Given / Received', 'Remarks'],
            fields: [
                { id: 'ic-coop1', label: 'Personal Ministries', type: FieldType.TEXT, value: 'Shared reports and coordinated visits', notes: 'Strong teamwork' },
                { id: 'ic-coop1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ic-coop2', label: 'Sabbath School', type: FieldType.TEXT, value: 'Provided lesson pamphlets for interests', notes: 'Supportive' },
                { id: 'ic-coop2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ic-coop3', label: 'Youth / AY', type: FieldType.TEXT, value: 'Assisted in singing and follow-up visits', notes: 'Excellent support' },
                { id: 'ic-coop3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ic-coop4', label: "Women's / Dorcas", type: FieldType.TEXT, value: 'Helped with food and prayer ministry', notes: 'Very active' },
                { id: 'ic-coop4-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ic-coop5', label: 'Health / Community Services', type: FieldType.TEXT, value: 'Linked interests from health expo', notes: 'Coordinated well' },
                { id: 'ic-coop5-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ic-coop6', label: 'Evangelism / Ministerial', type: FieldType.TEXT, value: 'Conducted Bible study training', notes: 'Encouraging cooperation' },
                { id: 'ic-coop6-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'ic-s6-challenges',
            title: 'E. Challenges and Needs',
            fields: [
                { id: 'ic-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Transport difficulties when visiting distant interests' },
                { id: 'ic-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Lack of Bible study guides for new interests' },
                { id: 'ic-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Need for training materials and follow-up forms' },
            ]
        },
        {
            id: 'ic-s7-success',
            title: 'F. Success Stories / Testimonies',
            fields: [
                { id: 'ic-ss1', label: 'Success Story 1', type: FieldType.TEXTAREA, value: 'One interest family in West Goroka started keeping Sabbath after two Bible studies' },
                { id: 'ic-ss1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ic-ss2', label: 'Success Story 2', type: FieldType.TEXTAREA, value: 'A backslider who left church for 5 years was reclaimed and now attending regularly' },
                { id: 'ic-ss2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ic-ss3', label: 'Success Story 3', type: FieldType.TEXTAREA, value: 'Two youth interests decided to join Pathfinder Club after health seminar visit' },
                { id: 'ic-ss3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'ic-s8-financial',
            title: 'G. Financial Report (PNG Kina)',
            isTable: true,
            columns: ['Category', 'Amount (K)', 'Remarks'],
            fields: [
                { id: 'ic-fin1', label: 'Interest Follow-up Expenses', type: FieldType.NUMBER, value: 80.00, notes: 'PMV transport and refreshments' },
                { id: 'ic-fin2', label: 'Transport / Materials', type: FieldType.NUMBER, value: 45.00, notes: 'Printing and photocopying Bible guides' },
                { id: 'ic-fin3', label: 'Donations / Support Received', type: FieldType.NUMBER, value: 100.00, notes: 'Support from Dorcas and Small Groups' },
                { id: 'ic-fin4', label: 'Balance Carried Forward', type: FieldType.TEXT, value: 'K75.00', notes: 'From previous quarter funds' },
            ]
        },
        {
            id: 'ic-s9-plans',
            title: 'H. Plans for Next Quarter',
            fields: [
                { id: 'ic-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Conduct Interest Bible Class on Sabbath afternoons' },
                { id: 'ic-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Organize combined visitation with PM and Dorcas teams' },
                { id: 'ic-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Prepare at least 5 interests for baptism during camp meeting' },
            ]
        },
        {
            id: 'ic-s10-footer',
            title: 'Signatories',
            fields: [
                { id: 'ic-sig1', label: 'Report Prepared By', type: FieldType.TEXT, value: 'Sis. Mary Amos' },
                { id: 'ic-sig2', label: 'Signature', type: FieldType.TEXT, value: '' },
                { id: 'ic-sig3', label: 'Date Submitted', type: FieldType.DATE, value: '2025-06-30' },
            ]
        }
    ]
};