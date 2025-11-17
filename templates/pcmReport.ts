import { Template, FieldType } from '../types';

export const pcmReportTemplate: Template = {
    id: 'pcm-report',
    name: "Public Campus Ministries (PCM) Quarterly Report",
    description: "A quarterly report for the PCM department.",
    sections: [
        {
            id: 'pcm-s1-header',
            title: "Public Campus Ministries (PCM) Quarterly Report",
            fields: [
                { id: 'pcm-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'University SDA Church' },
                { id: 'pcm-f2-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Central Papua Conference' },
                { id: 'pcm-f3-quarter', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q2 - 2025' },
            ]
        },
        {
            id: 'pcm-s2-details',
            title: '1. Department Details',
            fields: [
                { id: 'pcm-d1', label: 'PCM Leader/Coordinator', type: FieldType.TEXT, value: 'Brother Michael Wari' },
                { id: 'pcm-d2', label: 'Assistant(s)', type: FieldType.TEXT, value: 'Sister Julie Peni' },
                { id: 'pcm-d3', label: 'Secretary/Treasurer', type: FieldType.TEXT, value: 'Samuel Epa' },
                { id: 'pcm-d4', label: 'Reports To', type: FieldType.TEXT, value: 'Church Board / Personal Ministries' },
            ]
        },
        {
            id: 'pcm-s3-membership',
            title: '2. Membership & Participation',
            isTable: true,
            columns: ['Category', 'Number', 'Notes/Comments'],
            fields: [
                { id: 'pcm-mp1', label: 'Adventist Students on Campus', type: FieldType.NUMBER, value: 85, notes: 'From UPNG & business college' },
                { id: 'pcm-mp2', label: 'Active PCM Members', type: FieldType.NUMBER, value: 52, notes: 'Regular at fellowships' },
                { id: 'pcm-mp3', label: 'New Students Reached This Quarter', type: FieldType.NUMBER, value: 12, notes: 'Mostly first-years' },
                { id: 'pcm-mp4', label: 'PCM Volunteers (faculty/staff/support)', type: FieldType.NUMBER, value: 4, notes: 'Assist in mentoring' },
            ]
        },
        {
            id: 'pcm-s4-spiritual',
            title: '3. Spiritual Nurture & Fellowship',
            isTable: true,
            columns: ['Program/Activity', 'Date(s)', 'Venue/Location', 'Attendance', 'Outcomes'],
            fields: [
                { id: 'pcm-sn1', label: 'Campus Fellowship/Worship', type: FieldType.TEXT, value: 'Weekly Fri', notes: 'Lecture Room B,45 avg,Strong student-led worship' },
                { id: 'pcm-sn1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'pcm-sn2', label: 'Bible Study Groups', type: FieldType.TEXT, value: 'Apr-Jun', notes: '3 dorm rooms,28,Students engaged in SOP studies' },
                { id: 'pcm-sn2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'pcm-sn3', label: 'Prayer Retreat', type: FieldType.TEXT, value: 'Jun 14-15', notes: 'Sogeri Campsite,38,Revival experience' },
                { id: 'pcm-sn3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'pcm-sn4', label: 'Mentorship Circles', type: FieldType.TEXT, value: 'Ongoing', notes: 'Online Zoom,12 pairs,Improved spiritual guidance' },
                { id: 'pcm-sn4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'pcm-s5-evangelism',
            title: '4. Evangelism & Outreach',
            isTable: true,
            columns: ['Activity/Project', 'Date(s)', 'Location', 'Beneficiaries/Impact', 'Remarks'],
            fields: [
                { id: 'pcm-eo1', label: 'Literature Distribution', type: FieldType.TEXT, value: 'Apr 20', notes: 'UPNG Campus,200 tracts given,Positive response' },
                { id: 'pcm-eo1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'pcm-eo2', label: 'Campus Evangelistic Series', type: FieldType.TEXT, value: 'May 10-17', notes: 'Lecture Theatre,"60 nightly, 10 decisions",Led by youth' },
                { id: 'pcm-eo2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'pcm-eo3', label: 'Health Awareness Expo', type: FieldType.TEXT, value: 'Jun 8', notes: 'Campus Grounds,120 students,Involved Adventist doctors' },
                { id: 'pcm-eo3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'pcm-eo4', label: 'Clean-Up Campaign', type: FieldType.TEXT, value: 'May 25', notes: 'University area,50 volunteers,Built goodwill' },
                { id: 'pcm-eo4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'pcm-s6-partnerships',
            title: '5. Collaboration & Partnerships',
            isTable: true,
            columns: ['Partner/Organization', 'Nature of Collaboration', 'Outcomes'],
            fields: [
                { id: 'pcm-cp1', label: 'Adventist Medical Fellowship', type: FieldType.TEXT, value: 'Health expo support', notes: '5 doctors volunteered' },
                { id: 'pcm-cp1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'pcm-cp2', label: 'Dorcas/ACS', type: FieldType.TEXT, value: 'Shared food at retreat', notes: 'Reduced costs' },
                { id: 'pcm-cp2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'pcm-s7-training',
            title: '6. Training & Leadership Development',
            isTable: true,
            columns: ['Training/Workshop', 'Date', 'Facilitator', 'Participants', 'Key Outcomes'],
            fields: [
                { id: 'pcm-tld1', label: 'Campus Leadership Skills', type: FieldType.TEXT, value: 'Apr 27', notes: 'District PCM Leader,20,Students empowered for mission' },
                { id: 'pcm-tld1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'pcm-s8-financial',
            title: '7. Financial Report',
            fields: [
                { id: 'pcm-fin-income', label: 'Income', type: FieldType.TEXTAREA, value: 'Offerings/Donations: K1,000 (Weekly collections)\nFundraising Projects: K600 (Car wash, dinner night)\nConference/District Support: K500 (Subsidy for retreat)\nTotal Income: K2,100' },
                { id: 'pcm-fin-exp', label: 'Expenditure', type: FieldType.TEXTAREA, value: 'Evangelism & Outreach: K900 (Literature, campaign)\nFellowship/Programs: K700 (Retreat, weekly meals)\nTraining/Leadership: K350 (Workshop)\nOther (Stationery): K100 (Forms, flyers)\nTotal Expenditure: K2,050' },
                { id: 'pcm-fin-bal', label: 'Balance Carried Forward', type: FieldType.TEXT, value: 'K50' },
            ]
        },
        {
            id: 'pcm-s9-challenges',
            title: '8. Challenges & Needs',
            fields: [
                { id: 'pcm-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Lack of permanent venue for fellowships on campus.' },
                { id: 'pcm-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Need more mentors for first-year students.' },
            ]
        },
        {
            id: 'pcm-s10-plans',
            title: '9. Plans for Next Quarter',
            fields: [
                { id: 'pcm-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Organize PCM Sabbath with church-wide support.' },
                { id: 'pcm-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Expand digital evangelism through podcasts.' },
                { id: 'pcm-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Launch mentoring program for 20 new freshmen.' },
            ]
        },
        {
            id: 'pcm-s11-recommendations',
            title: '10. Recommendations to Church Board',
            fields: [
                { id: 'pcm-r1', label: 'Recommendation 1', type: FieldType.TEXTAREA, value: 'Allocate funds for purchase of projector (K500).' },
                { id: 'pcm-r2', label: 'Recommendation 2', type: FieldType.TEXTAREA, value: 'Approve transport subsidy for off-campus activities.' },
            ]
        },
        {
            id: 'pcm-s12-footer',
            title: 'Signatories',
            fields: [
                { id: 'pcm-sig1-prep', label: 'Prepared by: Brother Michael Wari', type: FieldType.TEXT, value: '' },
                { id: 'pcm-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-09-13' },
                { id: 'pcm-sig2-sec', label: 'Secretary: Samuel Epa', type: FieldType.TEXT, value: '' },
                { id: 'pcm-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-09-13' },
                { id: 'pcm-sig3-recv', label: 'Received by: Pastor William Timi', type: FieldType.TEXT, value: '' },
                { id: 'pcm-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-09-13' },
            ]
        }
    ]
};