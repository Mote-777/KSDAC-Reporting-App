import { Template, FieldType } from '../types';

export const sopReportTemplate: Template = {
    id: 'sop-report',
    name: "Spirit of Prophecy (SOP) Writings Department Quarterly Report",
    description: "A quarterly report for the SOP Writings Department.",
    sections: [
        {
            id: 'sop-s1-header',
            title: "SOP Writings Department Quarterly Report",
            fields: [
                { id: 'sop-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Lae Town SDA Church' },
                { id: 'sop-f2-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Morobe Mission' },
                { id: 'sop-f3-quarter', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q2 - 2025' },
            ]
        },
        {
            id: 'sop-s2-details',
            title: '1. Department Details',
            fields: [
                { id: 'sop-d1', label: 'Coordinator', type: FieldType.TEXT, value: 'Elder Samuel Karo' },
                { id: 'sop-d2', label: 'Assistant', type: FieldType.TEXT, value: 'Ruth Gire' },
                { id: 'sop-d3', label: 'Secretary', type: FieldType.TEXT, value: 'None appointed' },
                { id: 'sop-d4', label: 'Reports To', type: FieldType.TEXT, value: 'Personal Ministries' },
            ]
        },
        {
            id: 'sop-s3-membership',
            title: '2. Membership & Participation',
            isTable: true,
            columns: ['Category', 'Number', 'Notes/Comments'],
            fields: [
                { id: 'sop-mp1', label: 'Active SOP Committee Members', type: FieldType.NUMBER, value: 6, notes: 'Regularly meet once a month' },
                { id: 'sop-mp2', label: 'Volunteers Supporting Activities', type: FieldType.NUMBER, value: 12, notes: 'Assist in literature distribution' },
                { id: 'sop-mp3', label: 'New Members Involved this Quarter', type: FieldType.NUMBER, value: 3, notes: 'Youth assisting with online sharing' },
            ]
        },
        {
            id: 'sop-s4-distribution',
            title: '3. Distribution & Promotion of SOP Literature',
            isTable: true,
            columns: ['Type of Material Distributed', 'Quantity Distributed', 'Target Group/Location', 'Remarks'],
            fields: [
                { id: 'sop-dp1', label: 'Books (Steps to Christ)', type: FieldType.NUMBER, value: 120, notes: 'Market & Hospital,Well received' },
                { id: 'sop-dp1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'sop-dp2', label: 'Great Controversy', type: FieldType.NUMBER, value: 50, notes: 'Community & contacts,Many requested Bible studies' },
                { id: 'sop-dp2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'sop-dp3', label: 'Pamphlets/Tracts', type: FieldType.NUMBER, value: 300, notes: 'Door-to-door outreach,Shared with prayer cards' },
                { id: 'sop-dp3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'sop-dp4', label: 'Digital Resources (PDFs, audio)', type: FieldType.TEXT, value: '25 shared online', notes: 'WhatsApp groups,Youth-driven' },
                { id: 'sop-dp4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'sop-s5-programs',
            title: '4. Programs & Activities',
            isTable: true,
            columns: ['Program/Activity', 'Date(s)', 'Venue/Location', 'Attendance/Impact', 'Remarks'],
            fields: [
                { id: 'sop-pa1', label: 'SOP Reading Campaign (Desire of Ages)', type: FieldType.TEXT, value: 'Apr-Jun', notes: 'Church families,25 families,Reports submitted weekly' },
                { id: 'sop-pa1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'sop-pa2', label: 'Seminar: Spirit of Prophecy & End-Time', type: FieldType.TEXT, value: 'May 18', notes: 'Church,75 attendees,Strong interest from young adults' },
                { id: 'sop-pa2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'sop-pa3', label: 'SOP Promotion Sabbath', type: FieldType.TEXT, value: 'Jun 15', notes: 'Lae Town Church,180,Theme: "Hold Fast the Testimony of Jesus"' },
                { id: 'sop-pa3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'sop-s6-collaboration',
            title: '5. Collaboration & Support',
            isTable: true,
            columns: ['Partner (Dept./Group)', 'Activity', 'Outcomes'],
            fields: [
                { id: 'sop-cs1', label: 'Adventist Youth', type: FieldType.TEXT, value: 'Assisted with digital distribution', notes: 'Wider reach on social media' },
                { id: 'sop-cs1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'sop-cs2', label: 'Dorcas/ACS', type: FieldType.TEXT, value: 'Shared SOP tracts during food distribution', notes: 'Combined witness' },
                { id: 'sop-cs2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'sop-s7-financial',
            title: '6. Financial Report',
            fields: [
                { id: 'sop-fin-income', label: 'Income', type: FieldType.TEXTAREA, value: 'Offerings/Donations: K600 (Collected during SOP Sabbath)\nLiterature Sales: K300 (Subsidized EGW books)\nConference Support: K200 (Literature subsidy)\nTotal Income: K1,100' },
                { id: 'sop-fin-exp', label: 'Expenditure', type: FieldType.TEXTAREA, value: 'Literature Purchase: K700 (200 books)\nPromotion/Printing: K200 (Flyers, posters)\nTraining/Programs: K100 (Seminar speaker)\nOther (Stationery): K50 (Recording sheets)\nTotal Expenditure: K1,050' },
                { id: 'sop-fin-bal', label: 'Balance Carried Forward', type: FieldType.TEXT, value: 'K50' },
            ]
        },
        {
            id: 'sop-s8-challenges',
            title: '7. Challenges & Needs',
            fields: [
                { id: 'sop-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Some families still lack personal EGW books.' },
                { id: 'sop-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Need projector for SOP seminars.' },
            ]
        },
        {
            id: 'sop-s9-plans',
            title: '8. Plans for Next Quarter',
            fields: [
                { id: 'sop-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Launch Ministry of Healing reading challenge.' },
                { id: 'sop-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Print and distribute SOP youth devotionals.' },
                { id: 'sop-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Conduct combined district-wide SOP rally.' },
            ]
        },
        {
            id: 'sop-s10-recommendations',
            title: '9. Recommendations to Church Board',
            fields: [
                { id: 'sop-r1', label: 'Recommendation 1', type: FieldType.TEXTAREA, value: 'Approve budget support for projector (K400).' },
                { id: 'sop-r2', label: 'Recommendation 2', type: FieldType.TEXTAREA, value: 'Encourage elders to use SOP books in Sabbath sermons.' },
            ]
        },
        {
            id: 'sop-s11-footer',
            title: 'Signatories',
            fields: [
                { id: 'sop-sig1-prep', label: 'Prepared by: Elder Samuel Karo', type: FieldType.TEXT, value: '' },
                { id: 'sop-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-09-23' },
                { id: 'sop-sig2-asst', label: 'Assistant: Sister Ruth Gire', type: FieldType.TEXT, value: '' },
                { id: 'sop-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-09-23' },
                { id: 'sop-sig3-recv', label: 'Received by Church Clerk: Viambu Fana', type: FieldType.TEXT, value: '' },
                { id: 'sop-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-09-23' },
            ]
        }
    ]
};