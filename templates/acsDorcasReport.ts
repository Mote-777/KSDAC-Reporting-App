import { Template, FieldType } from '../types';

export const acsDorcasReportTemplate: Template = {
    id: 'acs-dorcas-report',
    name: "Adventist Community Services (ACS) / Dorcas Society Quarterly Report",
    description: "A quarterly report for the ACS/Dorcas Society.",
    sections: [
        {
            id: 'acs-s1-header',
            title: "ACS / Dorcas Society Quarterly Report",
            fields: [
                { id: 'acs-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Koki SDA Church' },
                { id: 'acs-f2-district', label: 'District/Conference', type: FieldType.TEXT, value: 'Central Papua Conference' },
                { id: 'acs-f3-quarter', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q2 - 2025' },
            ]
        },
        {
            id: 'acs-s2-details',
            title: '1. Department Details',
            fields: [
                { id: 'acs-d1', label: 'Leader', type: FieldType.TEXT, value: 'Sister Naomi Epa' },
                { id: 'acs-d2', label: 'Assistant', type: FieldType.TEXT, value: 'Brother Jacob Lohia' },
                { id: 'acs-d3', label: 'Secretary/Treasurer', type: FieldType.TEXT, value: 'Mary Tano' },
                { id: 'acs-d4', label: 'Reports To', type: FieldType.TEXT, value: 'Personal Ministries' },
            ]
        },
        {
            id: 'acs-s3-membership',
            title: '2. Membership & Participation',
            isTable: true,
            columns: ['Category', 'Number', 'Notes/Comments'],
            fields: [
                { id: 'acs-mp1', label: 'Total Registered Members', type: FieldType.NUMBER, value: 45, notes: 'Women + men volunteers' },
                { id: 'acs-mp2', label: 'Active Volunteers This Quarter', type: FieldType.NUMBER, value: 38, notes: 'Mostly engaged in relief work' },
                { id: 'acs-mp3', label: 'New Members Joined', type: FieldType.NUMBER, value: 4, notes: 'Young women joined' },
                { id: 'acs-mp4', label: 'Members Inactive/Excused', type: FieldType.NUMBER, value: 3, notes: 'Illness/travel' },
            ]
        },
        {
            id: 'acs-s4-outreach',
            title: '3. Service & Outreach Activities',
            isTable: true,
            columns: ['Activity/Project', 'Date(s)', 'Location', 'Beneficiaries/Impact', 'Remarks'],
            fields: [
                { id: 'acs-so1', label: 'Food Distribution', type: FieldType.TEXT, value: 'Apr 12', notes: 'Church yard,25 families,Supported by deacons' },
                { id: 'acs-so1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'acs-so2', label: 'Clothing Drive', type: FieldType.TEXT, value: 'May 3', notes: 'Local village,40 households,Community very thankful' },
                { id: 'acs-so2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'acs-so3', label: 'Hospital Visit & Prayer', type: FieldType.TEXT, value: 'May 19', notes: 'City Hospital,35 patients visited,Shared care packages' },
                { id: 'acs-so3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'acs-so4', label: 'Flood Relief Support', type: FieldType.TEXT, value: 'Jun 8-10', notes: 'Settlement area,18 families assisted,Worked with Red Cross' },
                { id: 'acs-so4-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'acs-s5-partnerships',
            title: '4. Partnerships & Collaboration',
            isTable: true,
            columns: ['Organization/Partner', 'Nature of Support', 'Outcomes'],
            fields: [
                { id: 'acs-pc1', label: 'Local Red Cross', type: FieldType.TEXT, value: 'Donated food items', notes: 'Relief packages distributed' },
                { id: 'acs-pc1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'acs-pc2', label: 'Youth Ministry', type: FieldType.TEXT, value: 'Transport support', notes: 'More youth involved' },
                { id: 'acs-pc2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'acs-s6-training',
            title: '5. Training & Capacity Building',
            isTable: true,
            columns: ['Training/Workshop', 'Date', 'Facilitator', 'Participants', 'Key Outcomes'],
            fields: [
                { id: 'acs-tcb1', label: 'Disaster Response Basics', type: FieldType.TEXT, value: 'Apr 21', notes: 'District ACS Coordinator,20,Improved readiness' },
                { id: 'acs-tcb1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'acs-s7-financial',
            title: '6. Financial Report',
            fields: [
                { id: 'acs-fin-income', label: 'Income', type: FieldType.TEXTAREA, value: 'Offerings/Donations: K1,200 (From church members)\nSpecial Projects: K500 (Clothing sale fundraiser)\nConference/District Support: K300 (Relief subsidy)\nTotal Income: K2,000' },
                { id: 'acs-fin-exp', label: 'Expenditure', type: FieldType.TEXTAREA, value: 'Food/Clothing Purchases: K900 (Relief items)\nTransport/Logistics: K600 (Hired vehicles)\nTraining/Workshops: K200 (Materials & meals)\nOther (Stationery): K100 (Records, printing)\nTotal Expenditure: K1,800' },
                { id: 'acs-fin-bal', label: 'Balance Carried Forward', type: FieldType.TEXT, value: 'K200' },
            ]
        },
        {
            id: 'acs-s8-challenges',
            title: '7. Challenges & Needs',
            fields: [
                { id: 'acs-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Insufficient storage space for clothes and food.' },
                { id: 'acs-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: "Need for sewing machines for women's empowerment projects." },
            ]
        },
        {
            id: 'acs-s9-plans',
            title: '8. Plans for Next Quarter',
            fields: [
                { id: 'acs-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Launch small skills training (sewing/cooking).' },
                { id: 'acs-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Organize combined outreach with Pathfinder Club.' },
                { id: 'acs-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Expand relief support through district partnerships.' },
            ]
        },
        {
            id: 'acs-s10-recommendations',
            title: '9. Recommendations to Church Board',
            fields: [
                { id: 'acs-r1', label: 'Recommendation 1', type: FieldType.TEXTAREA, value: 'Approve use of one Sabbath School room as storage.' },
                { id: 'acs-r2', label: 'Recommendation 2', type: FieldType.TEXTAREA, value: "Allocate K300 from church budget for women's livelihood project." },
            ]
        },
        {
            id: 'acs-s11-footer',
            title: 'Signatories',
            fields: [
                { id: 'acs-sig1-prep', label: 'Prepared by: Naomi Epa', type: FieldType.TEXT, value: '' },
                { id: 'acs-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
                { id: 'acs-sig2-sec', label: 'Secretary/Treasurer: Mary Tano', type: FieldType.TEXT, value: '' },
                { id: 'acs-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
                { id: 'acs-sig3-recv', label: 'Received by PM Leader: Jacob Maina', type: FieldType.TEXT, value: '' },
                { id: 'acs-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
            ]
        }
    ]
};