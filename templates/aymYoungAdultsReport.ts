import { Template, FieldType } from '../types';

export const aymYoungAdultsReportTemplate: Template = {
    id: 'aym-young-adults-report',
    name: "Adventist Youth Ministries (Young Adults) Quarterly Report",
    description: "A quarterly report for the AYM (Young Adults) department.",
    sections: [
        {
            id: 'aym-s1-header',
            title: "AYM (Young Adults) Quarterly Report",
            fields: [
                { id: 'aym-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Korobosea SDA Church' },
                { id: 'aym-f2-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Central Papua Conference' },
                { id: 'aym-f3-quarter', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q3 - 2025' },
            ]
        },
        {
            id: 'aym-s2-details',
            title: '1. Department Details',
            fields: [
                { id: 'aym-d1', label: 'AYM Leader', type: FieldType.TEXT, value: 'David Kila' },
                { id: 'aym-d2', label: 'Young Adults Coordinator', type: FieldType.TEXT, value: 'Helen Wagi' },
                { id: 'aym-d3', label: 'Assistant', type: FieldType.TEXT, value: 'Anthony Sape' },
                { id: 'aym-d4', label: 'Secretary/Treasurer', type: FieldType.TEXT, value: 'Maria Tau' },
                { id: 'aym-d5', label: 'Reports To', type: FieldType.TEXT, value: 'Church Board' },
            ]
        },
        {
            id: 'aym-s3-membership',
            title: '2. Membership & Participation',
            isTable: true,
            columns: ['Category', 'Number', 'Notes/Comments'],
            fields: [
                { id: 'aym-mp1', label: 'Total Young Adults in Church', type: FieldType.NUMBER, value: 85, notes: 'Ages 21-35' },
                { id: 'aym-mp2', label: 'Registered Members', type: FieldType.NUMBER, value: 60, notes: 'Core group' },
                { id: 'aym-mp3', label: 'Active Participants This Quarter', type: FieldType.NUMBER, value: 48, notes: 'Regular in programs' },
                { id: 'aym-mp4', label: 'New Members Involved', type: FieldType.NUMBER, value: 5, notes: 'Recent baptism' },
            ]
        },
        {
            id: 'aym-s4-spiritual',
            title: '3. Spiritual Nurture & Fellowship',
            isTable: true,
            columns: ['Program/Activity', 'Date(s)', 'Venue/Location', 'Attendance', 'Outcomes'],
            fields: [
                { id: 'aym-sn1', label: 'Young Adult Sabbath', type: FieldType.TEXT, value: 'Apr 20', notes: 'KSDAC,120,Theme: "Anchored in Christ"' },
                { id: 'aym-sn1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'aym-sn2', label: 'Bible Study Fellowship', type: FieldType.TEXT, value: 'Weekly', notes: '5 homes,35,Good engagement' },
                { id: 'aym-sn2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'aym-sn3', label: 'Prayer Retreat', type: FieldType.TEXT, value: 'May 24-26', notes: 'Sogeri Campsite,42,Spiritual revival testimonies' },
                { id: 'aym-sn3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'aym-sn4', label: 'Social Night', type: FieldType.TEXT, value: 'Jun 8', notes: 'Church Hall,55,Promoted unity' },
                { id: 'aym-sn4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'aym-s5-evangelism',
            title: '4. Evangelism & Outreach',
            isTable: true,
            columns: ['Activity/Project', 'Date(s)', 'Location', 'Beneficiaries/Impact', 'Remarks'],
            fields: [
                { id: 'aym-eo1', label: 'Evangelism Support', type: FieldType.TEXT, value: 'May 5-12', notes: 'Town Crusade,"12 YA involved, 8 decisions",Youth-led singing' },
                { id: 'aym-eo1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'aym-eo2', label: 'Hospital Visit', type: FieldType.TEXT, value: 'Jun 14', notes: 'Port Moresby General,30 patients encouraged,Shared tracts' },
                { id: 'aym-eo2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'aym-eo3', label: 'Literature Distribution', type: FieldType.TEXT, value: 'Ongoing', notes: 'Boroko Market,150 tracts shared,Planned follow-up' },
                { id: 'aym-eo3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'aym-eo4', label: 'Digital Evangelism', type: FieldType.TEXT, value: 'Apr-Jun', notes: 'Facebook/WhatsApp,20 Bible study requests,"Managed by YA media team"' },
            ]
        },
        {
            id: 'aym-s6-training',
            title: '5. Training & Leadership Development',
            isTable: true,
            columns: ['Training/Workshop', 'Date', 'Facilitator', 'Participants', 'Key Outcomes'],
            fields: [
                { id: 'aym-tld1', label: '"Leading Small Groups"', type: FieldType.TEXT, value: 'Apr 28', notes: 'District AYM Leader,18,Better group facilitators' },
                { id: 'aym-tld1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'aym-s7-financial',
            title: '6. Financial Report',
            fields: [
                { id: 'aym-fin-income', label: 'Income', type: FieldType.TEXTAREA, value: 'Offerings/Donations: K1,000 (Weekly AY collections)\nFundraising Projects: K750 (Dinner night)\nConference/District Support: K500 (Retreat subsidy)\nTotal Income: K2,250' },
                { id: 'aym-fin-exp', label: 'Expenditure', type: FieldType.TEXTAREA, value: 'Evangelism & Outreach: K800 (Tracts, transport)\nRetreats/Fellowship Programs: K900 (Camp fees)\nTraining & Leadership Dev.: K350 (Workshop)\nOther (Stationery, printing): K100 (Forms, flyers)\nTotal Expenditure: K2,150' },
                { id: 'aym-fin-bal', label: 'Balance Carried Forward', type: FieldType.TEXT, value: 'K100' },
            ]
        },
        {
            id: 'aym-s8-challenges',
            title: '7. Challenges & Needs',
            fields: [
                { id: 'aym-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Some young adults still disengaged due to work commitments.' },
                { id: 'aym-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Need more media equipment for digital evangelism.' },
            ]
        },
        {
            id: 'aym-s9-plans',
            title: '8. Plans for Next Quarter',
            fields: [
                { id: 'aym-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Launch podcast ministry for young adults.' },
                { id: 'aym-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Organize district-wide young adult rally.' },
                { id: 'aym-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Expand hospital ministry with care packages.' },
            ]
        },
        {
            id: 'aym-s10-recommendations',
            title: '9. Recommendations to Church Board',
            fields: [
                { id: 'aym-r1', label: 'Recommendation 1', type: FieldType.TEXTAREA, value: 'Approve purchase of projector & microphone set (K600).' },
                { id: 'aym-r2', label: 'Recommendation 2', type: FieldType.TEXTAREA, value: 'Encourage integration of young adults in Sabbath service leadership.' },
            ]
        },
        {
            id: 'aym-s11-footer',
            title: 'Signatories',
            fields: [
                { id: 'aym-sig1-prep', label: 'Prepared by: Brother David Kila', type: FieldType.TEXT, value: '' },
                { id: 'aym-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-06-31' }, // Note: 31 is invalid, should be 30. Assume typo in original.
                { id: 'aym-sig2-sec', label: 'Secretary: Maria Tau', type: FieldType.TEXT, value: '' },
                { id: 'aym-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-06-31' },
                { id: 'aym-sig3-recv', label: 'Received by: Pastor Tony Sape', type: FieldType.TEXT, value: '' },
                { id: 'aym-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-06-31' },
            ]
        }
    ]
};