import { Template, FieldType } from '../types';

export const pathfinderClubReportTemplate: Template = {
    id: 'pathfinder-club-report',
    name: "Pathfinder Club Quarterly Report",
    description: "A quarterly report for the Pathfinder Club.",
    sections: [
        {
            id: 'pf-s1-info',
            title: 'Section 1: General Information',
            isTable: true,
            columns: ['Field', 'Details'],
            fields: [
                { id: 'pf-gi1', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Northen Milne Mission' },
                { id: 'pf-gi2', label: 'Church Name', type: FieldType.TEXT, value: 'Bango SDA Church' },
                { id: 'pf-gi3', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q2 - 2025' },
                { id: 'pf-gi4', label: 'Pathfinder Club Name', type: FieldType.TEXT, value: 'Bethel Flame-bearers Pathfinder Club' },
                { id: 'pf-gi5', label: 'Club Director', type: FieldType.TEXT, value: 'Brother David Masi' },
                { id: 'pf-gi6', label: 'Deputy Directors', type: FieldType.TEXT, value: 'Sis. Ruth Kila, Bro. Joseph Kari' },
                { id: 'pf-gi7', label: 'Number of Pathfinders Enrolled', type: FieldType.NUMBER, value: 42 },
                { id: 'pf-gi8', label: 'Number of Counsellors/Staff', type: FieldType.NUMBER, value: 10 },
                { id: 'pf-gi9', label: 'Prepared By', type: FieldType.TEXT, value: 'David Masi' },
                { id: 'pf-gi10', label: 'Date Submitted', type: FieldType.DATE, value: '2025-06-30' },
            ]
        },
        {
            id: 'pf-s2-membership',
            title: 'Section 2: Membership Report',
            isTable: true,
            columns: ['Item', 'Number'],
            fields: [
                { id: 'pf-mr1', label: 'Total Members Last Quarter', type: FieldType.NUMBER, value: 40 },
                { id: 'pf-mr2', label: 'New Members Enrolled', type: FieldType.NUMBER, value: 4 },
                { id: 'pf-mr3', label: 'Members Transferred In', type: FieldType.NUMBER, value: 0 },
                { id: 'pf-mr4', label: 'Members Transferred Out', type: FieldType.NUMBER, value: 2 },
                { id: 'pf-mr5', label: 'Inactive/Dropped Members', type: FieldType.NUMBER, value: 0 },
                { id: 'pf-mr6', label: 'Current Active Membership', type: FieldType.NUMBER, value: 42 },
            ]
        },
        {
            id: 'pf-s3-activities',
            title: 'Section 3: Club Meetings & Activities',
            isTable: true,
            columns: ['Activity Type', 'Number Held', 'Attendance', 'Remarks'],
            fields: [
                { id: 'pf-act1', label: 'Regular Club Meetings', type: FieldType.NUMBER, value: 10, notes: 'Avg. 38 Pathfinders,Weekly meetings with marching, drilling & devotions' },
                { id: 'pf-act1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'pf-act2', label: 'Classwork Sessions (honors, AY classes)', type: FieldType.NUMBER, value: 8, notes: 'Avg. 35 Pathfinders,Working on Friend and Companion classes' },
                { id: 'pf-act2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'pf-act3', label: 'Campouts/Outdoor Activities', type: FieldType.NUMBER, value: 1, notes: '41,Weekend camp on “Christian Leadership & Survival Skills"' },
                { id: 'pf-act3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'pf-act4', label: 'Marching & Drilling Sessions', type: FieldType.NUMBER, value: 6, notes: 'Avg. 37,Prepared for Pathfinder Day parade' },
                { id: 'pf-act4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'pf-act5', label: 'Pathfinder Day/AYM Involvement', type: FieldType.NUMBER, value: 1, notes: 'All,Led divine service, afternoon AY, and marched' },
                { id: 'pf-act5-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'pf-act6', label: 'Other Activities', type: FieldType.NUMBER, value: 0, notes: '—' },
            ]
        },
        {
            id: 'pf-s4-outreach',
            title: 'Section 4: Outreach & Mission',
            isTable: true,
            columns: ['Outreach Activity', 'Date', 'Participation', 'Impact/Remarks'],
            fields: [
                { id: 'pf-om1', label: 'Community Clean-up (market & roadside)', type: FieldType.TEXT, value: '11 May 2025', notes: '35 Pathfinders,Gained positive attention from community' },
                { id: 'pf-om1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'pf-om2', label: 'Hospital Visit – Singing & Distribution', type: FieldType.TEXT, value: '25 May 2025', notes: '30 Pathfinders,Encouraged patients, shared food packs' },
                { id: 'pf-om2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'pf-om3', label: 'Church Involvement - Pathfinder Day', type: FieldType.TEXT, value: '1 June 2025', notes: 'All,Strengthened church-Pathfinder relationship' },
                { id: 'pf-om3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'pf-s5-training',
            title: 'Section 5: Training & Development',
            fields: [
                { id: 'pf-td1', label: 'Staff Leadership Training', type: FieldType.TEXTAREA, value: 'Number Conducted: 1\nParticipants: 10 staff\nRemarks: Covered mentoring & discipline' },
                { id: 'pf-td1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'pf-td2', label: 'Pathfinder Classwork Progress', type: FieldType.TEXTAREA, value: 'Ongoing\nParticipants: 42\nRemarks: 60% completed Friend/Companion requirements' },
                { id: 'pf-td2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'pf-td3', label: 'Honors Earned', type: FieldType.TEXTAREA, value: '15 Pathfinders earned Knot Tying, 12 earned Nature Study' },
                { id: 'pf-td3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'pf-td4', label: 'Investitures Held/Planned', type: FieldType.TEXTAREA, value: 'Planned for Q4 2025' },
                { id: 'pf-td4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'pf-s6-financial',
            title: 'Section 6: Financial Acquittals',
            isTable: true,
            columns: ['Item/Activity', 'Budget Approved', 'Amount Spent', 'Balance', 'Remarks'],
            fields: [
                { id: 'pf-fin1', label: 'Uniforms & Insignia', type: FieldType.NUMBER, value: 1000, notes: '950,50,Purchased scarves & belts' },
                { id: 'pf-fin2', label: 'Campouts/Field Trips', type: FieldType.NUMBER, value: 1200, notes: '1150,50,Venue, transport, food' },
                { id: 'pf-fin3', label: 'Supplies & Equipment', type: FieldType.NUMBER, value: 600, notes: '580,20,First aid kits, ropes' },
                { id: 'pf-fin4', label: 'Community Service Projects', type: FieldType.NUMBER, value: 400, notes: '380,20,Hospital visit supplies, food packs' },
                { id: 'pf-fin5', label: 'Other (specify)', type: FieldType.TEXT, value: '—', notes: '—,—,—' },
                { id: 'pf-fin-total', label: 'TOTAL', type: FieldType.NUMBER, value: 3200, notes: '3060,140,All acquitted' },
            ]
        },
        {
            id: 'pf-s7-challenges',
            title: 'Section 7: Challenges & Needs',
            fields: [
                { id: 'pf-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Some Pathfinders do not have full uniforms.' },
                { id: 'pf-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Limited camping gear (tents, cooking equipment).' },
                { id: 'pf-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Transport challenges for community outreach.' },
            ]
        },
        {
            id: 'pf-s8-goals',
            title: 'Section 8: Goals & Recommendations',
            fields: [
                { id: 'pf-gr1', label: 'Goal/Recommendation 1', type: FieldType.TEXTAREA, value: 'Conduct investiture in Q4.' },
                { id: 'pf-gr2', label: 'Goal/Recommendation 2', type: FieldType.TEXTAREA, value: 'Purchase 5 additional tents for outdoor activities.' },
                { id: 'pf-gr3', label: 'Goal/Recommendation 3', type: FieldType.TEXTAREA, value: 'Organize joint activity with nearby Pathfinder Clubs (District level).' },
                { id: 'pf-gr4', label: 'Goal/Recommendation 4', type: FieldType.TEXTAREA, value: 'Request additional budget support for uniforms & evangelism projects.' },
            ]
        },
        {
            id: 'pf-s9-footer',
            title: 'Signatories',
            fields: [
                { id: 'pf-sig1-prep', label: 'Prepared by: David Masi', type: FieldType.TEXT, value: '' },
                { id: 'pf-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
                { id: 'pf-sig2-male', label: 'Deputy Director Male: Joseph Kari', type: FieldType.TEXT, value: '' },
                { id: 'pf-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
                { id: 'pf-sig3-female', label: 'Deputy Director Female: Ruth Kila', type: FieldType.TEXT, value: '' },
                { id: 'pf-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
                { id: 'pf-sig4-recv', label: 'Received by: Pastor Peter Arron', type: FieldType.TEXT, value: '' },
                { id: 'pf-sig4-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
            ]
        }
    ]
};