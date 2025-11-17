import { Template, FieldType } from '../types';

export const adventistMenReportTemplate: Template = {
    id: 'adventist-men-report',
    name: "Adventist Men Department Quarterly Report",
    description: "A quarterly report for the Adventist Men department.",
    sections: [
        {
            id: 'am-s1-header',
            title: "Adventist Men Department Quarterly Report",
            fields: [
                { id: 'am-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Mt. Zion SDA Church' },
                { id: 'am-f2-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Central Papua Conference' },
                { id: 'am-f3-quarter', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q2 - 2025' },
            ]
        },
        {
            id: 'am-s2-details',
            title: '1. Department Details',
            fields: [
                { id: 'am-d1', label: 'Department Leader', type: FieldType.TEXT, value: 'Brother John Kila' },
                { id: 'am-d2', label: 'Assistant Leader', type: FieldType.TEXT, value: 'Elder Mark Tano' },
                { id: 'am-d3', label: 'Secretary/Clerk', type: FieldType.TEXT, value: 'Peter Oa' },
                { id: 'am-d4', label: 'Reports To', type: FieldType.TEXT, value: 'Personal Ministries Department' },
            ]
        },
        {
            id: 'am-s3-membership',
            title: '2. Membership & Participation',
            isTable: true,
            columns: ['Category', 'Number', 'Notes/Comments'],
            fields: [
                { id: 'am-mp1', label: 'Total Baptized Men in Church', type: FieldType.NUMBER, value: 85, notes: '-' },
                { id: 'am-mp2', label: 'Registered Adventist Men Members', type: FieldType.NUMBER, value: 62, notes: '-' },
                { id: 'am-mp3', label: 'Active Participants this Quarter', type: FieldType.NUMBER, value: 54, notes: '' },
                { id: 'am-mp4', label: 'New Members Joined', type: FieldType.NUMBER, value: 3, notes: 'Young adults recently baptized' },
                { id: 'am-mp5', label: 'Members Lost/Inactive', type: FieldType.NUMBER, value: 2, notes: 'Travel/work relocation' },
            ]
        },
        {
            id: 'am-s4-evangelism',
            title: '3. Evangelism & Outreach',
            isTable: true,
            columns: ['Activity/Program', 'Date(s)', 'Venue/Location', 'Attendance/Impact', 'Remarks'],
            fields: [
                { id: 'am-eo1', label: 'Evangelistic Crusade', type: FieldType.TEXT, value: 'Apr 10-20', notes: 'Koki Market,250+ attended, 9 baptisms,Supported by men\'s choir' },
                { id: 'am-eo1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'am-eo2', label: 'Bible Study Groups', type: FieldType.TEXT, value: 'Weekly', notes: '5 homes,40+ participants,Growth in spiritual interest' },
                { id: 'am-eo2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'am-eo3', label: 'Community Service (Cleanup)', type: FieldType.TEXT, value: 'May 5', notes: 'Local village,30 volunteers,Positive feedback from community' },
                { id: 'am-eo3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'am-eo4', label: 'Prison Ministry', type: FieldType.TEXT, value: 'Jun 12', notes: 'Bomana Prison,12 inmates attended,Shared Bibles and food parcels' },
                { id: 'am-eo4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'am-s5-fellowship',
            title: '4. Fellowship & Spiritual Growth',
            isTable: true,
            columns: ['Event/Activity', 'Date(s)', 'Attendance', 'Key Outcomes'],
            fields: [
                { id: 'am-fsg1', label: "Men's Sunrise Prayer", type: FieldType.TEXT, value: 'Every Sat 5am', notes: 'Avg. 20 men,Strengthened unity' },
                { id: 'am-fsg1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'am-fsg2', label: 'Family Enrichment Sabbath', type: FieldType.TEXT, value: 'May 18', notes: '45 families,Promoted stronger marriages' },
                { id: 'am-fsg2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'am-fsg3', label: "Regional Men's Camp", type: FieldType.TEXT, value: 'Jun 21-23', notes: '70 men,Focus on discipleship & leadership' },
                { id: 'am-fsg3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'am-s6-training',
            title: '5. Training & Capacity Building',
            isTable: true,
            columns: ['Training/Workshop', 'Date(s)', 'Facilitator', 'Participants', 'Outcomes'],
            fields: [
                { id: 'am-tcb1', label: 'Leadership & Evangelism', type: FieldType.TEXT, value: 'May 11', notes: 'Pastor Kepa,25,Men equipped to lead Bible studies' },
                { id: 'am-tcb1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'am-s7-financial',
            title: '6. Financial Report',
            fields: [
                { id: 'am-fin-income', label: 'Income', type: FieldType.TEXTAREA, value: 'Offerings/Donations: K1,200 (Regular Sabbath giving)\nSpecial Projects: K800 (Camp fundraising)\nConference/District Support: K500 (For outreach)\nTotal Income: K2,500' },
                { id: 'am-fin-exp', label: 'Expenditure', type: FieldType.TEXTAREA, value: 'Evangelism & Outreach: K1,000 (Crusade expenses)\nFellowship/Retreats: K900 (Regional camp)\nTraining: K300 (Workshop)\nOther (Materials): K200 (Bibles, tracts)\nTotal Expenditure: K2,400' },
                { id: 'am-fin-bal', label: 'Balance Carried Forward', type: FieldType.TEXT, value: 'K100' },
            ]
        },
        {
            id: 'am-s8-challenges',
            title: '7. Challenges & Needs',
            fields: [
                { id: 'am-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Need for more transport support during outreach.' },
                { id: 'am-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'More training for young men to take leadership roles.' },
            ]
        },
        {
            id: 'am-s9-plans',
            title: '8. Plans for Next Quarter',
            fields: [
                { id: 'am-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Organize hospital visitation program.' },
                { id: 'am-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: "Hold men's revival Sabbath." },
                { id: 'am-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Expand Bible study groups to two new areas.' },
            ]
        },
        {
            id: 'am-s10-recommendations',
            title: '9. Recommendations to Church Board',
            fields: [
                { id: 'am-r1', label: 'Recommendation 1', type: FieldType.TEXTAREA, value: 'Approve budget support for transport (K300).' },
                { id: 'am-r2', label: 'Recommendation 2', type: FieldType.TEXTAREA, value: 'Encourage more men to be active in PM evangelistic programs.' },
            ]
        },
        {
            id: 'am-s11-footer',
            title: 'Signatories',
            fields: [
                { id: 'am-sig1-prep', label: 'Prepared by: Brother John Kila', type: FieldType.TEXT, value: '' },
                { id: 'am-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-05-15' },
                { id: 'am-sig2-sec', label: 'Secretary: Peter Yaki', type: FieldType.TEXT, value: '' },
                { id: 'am-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-05-15' },
                { id: 'am-sig3-recv', label: 'Received by PM Leader: Sammy Menda', type: FieldType.TEXT, value: '' },
                { id: 'am-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-05-15' },
            ]
        }
    ]
};