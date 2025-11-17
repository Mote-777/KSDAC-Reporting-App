import { Template, FieldType } from '../types';

export const womensMinistriesReportTemplate: Template = {
    id: 'womens-ministries-report',
    name: "Women's Ministries Quarterly Report",
    description: "A quarterly report for the Women's Ministries department.",
    sections: [
        {
            id: 'wm-s1-header',
            title: "Women's Ministries Quarterly Report",
            fields: [
                { id: 'wm-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Pomio SDA Church' },
                { id: 'wm-f2-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'New Britain New Ireland Mission' },
                { id: 'wm-f3-quarter', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q2 - 2025' },
            ]
        },
        {
            id: 'wm-s2-details',
            title: '1. Department Details',
            fields: [
                { id: 'wm-d1', label: "Women's Ministries Leader", type: FieldType.TEXT, value: 'Sister Janet Moa' },
                { id: 'wm-d2', label: 'Assistant', type: FieldType.TEXT, value: 'Sister Lydia Tano' },
                { id: 'wm-d3', label: 'Secretary/Treasurer', type: FieldType.TEXT, value: 'Mary Ipo' },
                { id: 'wm-d4', label: 'Reports To', type: FieldType.TEXT, value: 'Church Board' },
            ]
        },
        {
            id: 'wm-s3-membership',
            title: '2. Membership & Participation',
            isTable: true,
            columns: ['Category', 'Number', 'Notes/Comments'],
            fields: [
                { id: 'wm-mp1', label: 'Total Women in Church', type: FieldType.NUMBER, value: 120, notes: 'Includes youth and seniors' },
                { id: 'wm-mp2', label: "Registered Women's Ministries Members", type: FieldType.NUMBER, value: 85, notes: 'Active roster' },
                { id: 'wm-mp3', label: 'Active Participants This Quarter', type: FieldType.NUMBER, value: 72, notes: 'Engaged in programs' },
                { id: 'wm-mp4', label: 'New Members Involved', type: FieldType.NUMBER, value: 6, notes: 'Mostly young mothers' },
            ]
        },
        {
            id: 'wm-s4-programs',
            title: '3. Programs & Activities',
            isTable: true,
            columns: ['Program/Activity', 'Date(s)', 'Venue/Location', 'Attendance', 'Key Outcomes'],
            fields: [
                { id: 'wm-pa1', label: "Women's Ministries Sabbath", type: FieldType.TEXT, value: 'Apr 20', notes: 'Ela Beach SDA,150,Theme: "Women of Prayer"' },
                { id: 'wm-pa1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'wm-pa2', label: 'Small Group Bible Study Evangelism Campaign Support', type: FieldType.TEXT, value: 'Weekly May 5-12', notes: '4 homes,45,Strengthened faith' },
                { id: 'wm-pa2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'wm-pa3', label: "Women's Retreat", type: FieldType.TEXT, value: 'Jun 21-23', notes: 'Sogeri Camp,60,Focus on leadership and discipleship' },
                { id: 'wm-pa3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'wm-pa4', label: 'Family Enrichment Workshop', type: FieldType.TEXT, value: 'Jun 30', notes: 'Church Hall,35 couples,Promoted healthy marriages' },
                { id: 'wm-pa4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'wm-s5-outreach',
            title: '4. Outreach & Community Service',
            isTable: true,
            columns: ['Activity/Project', 'Date(s)', 'Location', 'Beneficiaries/Impact', 'Remarks'],
            fields: [
                { id: 'wm-ocs1', label: 'Food Distribution', type: FieldType.TEXT, value: 'Apr 27', notes: 'Village Settlement,25 families,Positive feedback' },
                { id: 'wm-ocs1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'wm-ocs2', label: 'Hospital Visit & Care Packages', type: FieldType.TEXT, value: 'May 18', notes: 'Port Moresby General,40 patients,Encouragement given' },
                { id: 'wm-ocs2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'wm-ocs3', label: 'Clothing Drive', type: FieldType.TEXT, value: 'Jun 15', notes: 'Community,30 households,Partnership with Dorcas' },
                { id: 'wm-ocs3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'wm-s6-leadership',
            title: '5. Leadership Development & Training',
            isTable: true,
            columns: ['Training/Workshop', 'Date', 'Facilitator', 'Participants', 'Outcomes'],
            fields: [
                { id: 'wm-ldt1', label: 'Leadership & Communication', type: FieldType.TEXT, value: 'May 25', notes: 'District WM Leader,22,Women trained in leading groups' },
                { id: 'wm-ldt1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'wm-s7-financial',
            title: '6. Financial Report',
            fields: [
                { id: 'wm-fin-income', label: 'Income', type: FieldType.TEXTAREA, value: 'Offerings/Donations: K1,200 (Collected during WM Sabbath)\nFundraising Projects: K900 (Dinner night fundraiser)\nConference Support: K400 (For retreat)\nTotal Income: K2,500' },
                { id: 'wm-fin-exp', label: 'Expenditure', type: FieldType.TEXTAREA, value: 'Evangelism & Outreach: K700 (Materials & transport)\nTraining & Seminars: K800 (Retreat costs)\nCommunity Service Projects: K600 (Food & hospital packages)\nOther (Stationery, printing): K200 (Flyers, records)\nTotal Expenditure: K2,300' },
                { id: 'wm-fin-bal', label: 'Balance Carried Forward', type: FieldType.TEXT, value: 'K200' },
            ]
        },
        {
            id: 'wm-s8-challenges',
            title: '7. Challenges & Needs',
            fields: [
                { id: 'wm-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Limited transport for outreach activities.' },
                { id: 'wm-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Need for more involvement from younger women.' },
            ]
        },
        {
            id: 'wm-s9-plans',
            title: '8. Plans for Next Quarter',
            fields: [
                { id: 'wm-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: "Organize district-wide Women's Sabbath." },
                { id: 'wm-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Launch mentorship program for young women.' },
                { id: 'wm-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Conduct cooking & skills workshop for community outreach.' },
            ]
        },
        {
            id: 'wm-s10-recommendations',
            title: '9. Recommendations to Church Board',
            fields: [
                { id: 'wm-r1', label: 'Recommendation 1', type: FieldType.TEXTAREA, value: 'Approve K300 for transport subsidy.' },
                { id: 'wm-r2', label: 'Recommendation 2', type: FieldType.TEXTAREA, value: 'Encourage pastors/elders to include women in Sabbath preaching schedules.' },
            ]
        },
        {
            id: 'wm-s11-footer',
            title: 'Signatories',
            fields: [
                { id: 'wm-sig1-prep', label: 'Prepared by: Sister Janet Moa', type: FieldType.TEXT, value: '' },
                { id: 'wm-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-06-31' }, // Note: 31 is invalid, should be 30. Assume typo in original.
                { id: 'wm-sig2-sec', label: 'Secretary: Mary Ipo', type: FieldType.TEXT, value: '' },
                { id: 'wm-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-06-31' },
                { id: 'wm-sig3-recv', label: 'Received by Church Clerk: Oswald Chris', type: FieldType.TEXT, value: '' },
                { id: 'wm-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-06-31' },
            ]
        }
    ]
};