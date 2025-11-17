import { Template, FieldType } from '../types';

export const ambassadorMinistryReportTemplate: Template = {
    id: 'ambassador-ministry-report',
    name: "Ambassador Ministry Quarterly Report",
    description: "A quarterly report for the Ambassador Ministry (16-21 yrs).",
    sections: [
        {
            id: 'amr-s1-header',
            title: "Ambassador Ministry Quarterly Report",
            fields: [
                { id: 'amr-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Warakum SDA Church' },
                { id: 'amr-f2-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Western Highlands Mission' },
                { id: 'amr-f3-quarter', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q2 - 2025' },
            ]
        },
        {
            id: 'amr-s2-details',
            title: '1. Department Details',
            fields: [
                { id: 'amr-d1', label: 'Ambassador Leader/Coordinator', type: FieldType.TEXT, value: 'Alex Tano' },
                { id: 'amr-d2', label: 'Assistant(s)', type: FieldType.TEXT, value: 'Liona Vagi' },
                { id: 'amr-d3', label: 'Secretary/Treasurer', type: FieldType.TEXT, value: 'Junior Peter' },
                { id: 'amr-d4', label: 'Reports To', type: FieldType.TEXT, value: 'AYM Leader / Church Board' },
            ]
        },
        {
            id: 'amr-s3-membership',
            title: '2. Membership & Participation',
            isTable: true,
            columns: ['Category', 'Number', 'Notes/Comments'],
            fields: [
                { id: 'amr-mp1', label: 'Total Ambassadors in Church (16–21 yrs)', type: FieldType.NUMBER, value: 40, notes: 'Includes 12 new high school finishers' },
                { id: 'amr-mp2', label: 'Registered Ambassador Members', type: FieldType.NUMBER, value: 30, notes: 'Officially enrolled' },
                { id: 'amr-mp3', label: 'Active Participants This Quarter', type: FieldType.NUMBER, value: 25, notes: 'Regularly attending programs' },
                { id: 'amr-mp4', label: 'New Members Involved', type: FieldType.NUMBER, value: 8, notes: 'Recent baptism candidates' },
            ]
        },
        {
            id: 'amr-s4-spiritual',
            title: '3. Spiritual Growth & Fellowship',
            isTable: true,
            columns: ['Program/Activity', 'Date(s)', 'Venue/Location', 'Attendance', 'Key Outcomes'],
            fields: [
                { id: 'amr-sg1', label: 'Ambassador Sabbath', type: FieldType.TEXT, value: 'Apr 27', notes: 'Koki SDA,150,Theme: "Stand Firm in Christ"' },
                { id: 'amr-sg1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'amr-sg2', label: 'Bible Study Class (weekly)', type: FieldType.TEXT, value: 'Apr-Jun', notes: 'Church youth hall, 20, Completed lessons on Daniel' },
                { id: 'amr-sg2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'amr-sg3', label: 'Prayer Retreat', type: FieldType.TEXT, value: 'May 18-19', notes: 'Sogeri Campsite, 30, Spiritual revival & bonding' },
                { id: 'amr-sg3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'amr-sg4', label: 'Fellowship Night', type: FieldType.TEXT, value: 'Jun 7', notes: 'Church Hall, 35, Strengthened unity' },
                { id: 'amr-sg4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'amr-s5-evangelism',
            title: '4. Evangelism & Outreach',
            isTable: true,
            columns: ['Activity/Project', 'Date(s)', 'Location', 'Beneficiaries/Impact', 'Remarks'],
            fields: [
                { id: 'amr-eo1', label: 'Street Preaching', type: FieldType.TEXT, value: 'Apr 21', notes: 'Koki Market,200+ reached,Youth shared testimonies' },
                { id: 'amr-eo1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'amr-eo2', label: 'Hospital Visit', type: FieldType.TEXT, value: 'May 25', notes: 'PMGH,45 patients visited,Prayer & food parcels' },
                { id: 'amr-eo2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'amr-eo3', label: 'Literature Distribution', type: FieldType.TEXT, value: 'Weekly', notes: 'Community,300 tracts shared,Follow-up planned' },
                { id: 'amr-eo3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'amr-eo4', label: 'Clean-Up Drive', type: FieldType.TEXT, value: 'Jun 15', notes: 'Beachfront area,40 volunteers,Community appreciation' },
                { id: 'amr-eo4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'amr-s6-leadership',
            title: '5. Leadership & Skill Development',
            isTable: true,
            columns: ['Training/Workshop', 'Date', 'Facilitator', 'Participants', 'Key Outcomes'],
            fields: [
                { id: 'amr-lsd1', label: '"Ambassadors in Mission"', type: FieldType.TEXT, value: 'Apr 30', notes: 'District AYM Leader,18,Learned evangelism skills' },
                { id: 'amr-lsd1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'amr-lsd2', label: 'Public Speaking Workshop', type: FieldType.TEXT, value: 'Jun 2', notes: 'Local Elder,15,Improved confidence' },
                { id: 'amr-lsd2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'amr-s7-financial',
            title: '6. Financial Report',
            fields: [
                { id: 'amr-fin-income', label: 'Income', type: FieldType.TEXTAREA, value: 'Offerings/Donations: K800 (Weekly AY contributions)\nFundraising Projects: K500 (Car wash event)\nConference/District Support: K300 (Leadership training)\nTotal Income: K1,600' },
                { id: 'amr-fin-exp', label: 'Expenditure', type: FieldType.TEXTAREA, value: 'Evangelism & Outreach: K700 (Tracts, hospital visit)\nFellowship/Programs: K500 (Retreat & fellowship)\nTraining & Leadership Dev.: K300 (Workshops)\nOther (Stationery, printing): K50 (Flyers)\nTotal Expenditure: K1,550' },
                { id: 'amr-fin-bal', label: 'Balance Carried Forward', type: FieldType.TEXT, value: 'K50' },
            ]
        },
        {
            id: 'amr-s8-challenges',
            title: '7. Challenges & Needs',
            fields: [
                { id: 'amr-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Some ambassadors disengaged due to school/work pressures.' },
                { id: 'amr-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Lack of transport for outreach activities.' },
            ]
        },
        {
            id: 'amr-s9-plans',
            title: '8. Plans for Next Quarter',
            fields: [
                { id: 'amr-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Launch Ambassadors for Christ youth evangelism week.' },
                { id: 'amr-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Train 10 ambassadors in digital evangelism.' },
                { id: 'amr-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Organize district-level Ambassador rally.' },
            ]
        },
        {
            id: 'amr-s10-recommendations',
            title: '9. Recommendations to Church Board',
            fields: [
                { id: 'amr-r1', label: 'Recommendation 1', type: FieldType.TEXTAREA, value: 'Approve transport subsidy (K400).' },
                { id: 'amr-r2', label: 'Recommendation 2', type: FieldType.TEXTAREA, value: 'Provide projector for ambassador-led evangelism programs.' },
            ]
        },
        {
            id: 'amr-s11-footer',
            title: 'Signatories',
            fields: [
                { id: 'amr-sig1-prep', label: 'Prepared by: Brother Alex Tano', type: FieldType.TEXT, value: '' },
                { id: 'amr-sig1-date', label: 'Date', type: FieldType.DATE, value: '2024-09-03' },
                { id: 'amr-sig2-sec', label: 'Secretary: Junior Peter', type: FieldType.TEXT, value: '' },
                { id: 'amr-sig2-date', label: 'Date', type: FieldType.DATE, value: '2024-09-03' },
                { id: 'amr-sig3-recv', label: 'Received by: Pastor Nathan Buna', type: FieldType.TEXT, value: '' },
                { id: 'amr-sig3-date', label: 'Date', type: FieldType.DATE, value: '2024-09-03' },
            ]
        }
    ]
};