import { Template, FieldType } from '../types';

export const adventurerClubReportTemplate: Template = {
    id: 'adventurer-club-report',
    name: "Adventurer Club Quarterly Report",
    description: "A quarterly report for the Adventurer Club.",
    sections: [
        {
            id: 'adv-s1-info',
            title: 'Section 1: General Information',
            isTable: true,
            columns: ['Field', 'Details'],
            fields: [
                { id: 'adv-gi1', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Madang Manus Mission' },
                { id: 'adv-gi2', label: 'Church Name', type: FieldType.TEXT, value: 'Lorengau SDA Church' },
                { id: 'adv-gi3', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q2 - 2025' },
                { id: 'adv-gi4', label: 'Adventurer Club Name', type: FieldType.TEXT, value: 'Bethel Little Lights Adventurer Club' },
                { id: 'adv-gi5', label: 'Club Director', type: FieldType.TEXT, value: 'Sister Mary John' },
                { id: 'adv-gi6', label: 'Deputy Directors', type: FieldType.TEXT, value: 'Bro. Peter Paul, Sis. Lillian Saka' },
                { id: 'adv-gi7', label: 'Number of Adventurers Enrolled', type: FieldType.NUMBER, value: 28 },
                { id: 'adv-gi8', label: 'Number of Parents/Staff Involved', type: FieldType.NUMBER, value: 12 },
                { id: 'adv-gi9', label: 'Prepared By', type: FieldType.TEXT, value: 'Mary John' },
                { id: 'adv-gi10', label: 'Date Submitted', type: FieldType.DATE, value: '2025-06-30' },
            ]
        },
        {
            id: 'adv-s2-membership',
            title: 'Section 2: Membership Report',
            isTable: true,
            columns: ['Item', 'Number'],
            fields: [
                { id: 'adv-mr1', label: 'Total Members Last Quarter', type: FieldType.NUMBER, value: 25 },
                { id: 'adv-mr2', label: 'New Members Enrolled', type: FieldType.NUMBER, value: 3 },
                { id: 'adv-mr3', label: 'Members Transferred In', type: FieldType.NUMBER, value: 0 },
                { id: 'adv-mr4', label: 'Members Transferred Out', type: FieldType.NUMBER, value: 0 },
                { id: 'adv-mr5', label: 'Inactive/Dropped Members', type: FieldType.NUMBER, value: 0 },
                { id: 'adv-mr6', label: 'Current Active Membership', type: FieldType.NUMBER, value: 28 },
            ]
        },
        {
            id: 'adv-s3-activities',
            title: 'Section 3: Club Program & Activities',
            isTable: true,
            columns: ['Activity Type', 'Number Held', 'Attendance', 'Remarks'],
            fields: [
                { id: 'adv-act1', label: 'Spiritual Programs (devotionals, Bible lessons)', type: FieldType.NUMBER, value: 12, notes: 'Avg. 25 Adventurers,"Weekly meetings included singing, memory verses, and Bible lessons"' },
                { id: 'adv-act1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'adv-act2', label: 'Family-Based Activities', type: FieldType.NUMBER, value: 2, notes: '20 families,"Family fun day and parents\' training workshop"' },
                { id: 'adv-act2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'adv-act3', label: 'Nature/Outdoor Activities', type: FieldType.NUMBER, value: 1, notes: '27 Adventurers,"Half-day nature walk, children learned about plants and insects"' },
                { id: 'adv-act3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'adv-act4', label: 'Health & Skills Development', type: FieldType.NUMBER, value: 3, notes: 'Avg. 23 Adventurers,Taught hygiene, first aid basics, and healthy eating' },
                { id: 'adv-act4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'adv-act5', label: 'Service Projects', type: FieldType.NUMBER, value: 1, notes: '18 Adventurers + 8 parents,"Visited elderly members, cleaned yards, and sang songs"' },
                { id: 'adv-act5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'adv-act6', label: 'Social/Fellowship Activities', type: FieldType.NUMBER, value: 1, notes: '30 participants,Club picnic with parents' },
                { id: 'adv-act6-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'adv-s4-outreach',
            title: 'Section 4: Outreach & Mission',
            isTable: true,
            columns: ['Outreach Activity', 'Date', 'Participation', 'Impact/Remarks'],
            fields: [
                { id: 'adv-om1', label: 'Community Service Project – Elderly Visitation', type: FieldType.TEXT, value: '14 May 2025', notes: '26 participants,"Strengthened children\'s compassion and church-community connection"' },
                { id: 'adv-om1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'adv-om2', label: "Church Involvement - Children's Sabbath", type: FieldType.TEXT, value: '25 May 2025', notes: 'All Adventurers,"Children led divine service and afternoon program"' },
                { id: 'adv-om2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'adv-om3', label: 'Family/Neighbourhood Outreach', type: FieldType.TEXT, value: 'Ongoing', notes: 'Parents & children,"Families visited neighbours together, shared Bible stories"' },
                { id: 'adv-om3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'adv-s5-training',
            title: 'Section 5: Training & Achievement',
            fields: [
                { id: 'adv-ta1', label: 'Awards Earned (Stars, Chips, Awards)', type: FieldType.TEXTAREA, value: '10 Adventurers earned Busy Bee Awards, 5 earned Sunbeam Awards' },
                { id: 'adv-ta1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'adv-ta2', label: 'Parent Workshops Conducted', type: FieldType.TEXTAREA, value: '1 (topic: "Raising Adventurers in the Faith")' },
                { id: 'adv-ta2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'adv-ta3', label: 'Staff Training Conducted', type: FieldType.TEXTAREA, value: '1 staff orientation with 12 staff present' },
                { id: 'adv-ta3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'adv-ta4', label: 'Investitures Planned/Held', type: FieldType.TEXTAREA, value: 'Investiture planned for Q3' },
                { id: 'adv-ta4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'adv-s6-financial',
            title: 'Section 6: Financial Acquittals',
            isTable: true,
            columns: ['Item/Activity', 'Budget Approved', 'Amount Spent', 'Balance', 'Remarks'],
            fields: [
                { id: 'adv-fin1', label: 'Uniforms & Insignia', type: FieldType.NUMBER, value: 500, notes: '480,20,5 new uniforms purchased' },
                { id: 'adv-fin2', label: 'Program Materials & Supplies', type: FieldType.NUMBER, value: 300, notes: '280,20,Bible story books and activity sheets' },
                { id: 'adv-fin3', label: 'Family Fellowship Activities', type: FieldType.NUMBER, value: 200, notes: '190,10,Family fun day food & logistics' },
                { id: 'adv-fin4', label: 'Outings/Field Trips', type: FieldType.NUMBER, value: 400, notes: '380,20,Nature walk & transport' },
                { id: 'adv-fin5', label: 'Other (specify)', type: FieldType.TEXT, value: '—', notes: '—,—,—' },
                { id: 'adv-fin-total', label: 'TOTAL', type: FieldType.NUMBER, value: 1400, notes: '1330,70,All acquitted' },
            ]
        },
        {
            id: 'adv-s7-challenges',
            title: 'Section 7: Challenges & Needs',
            fields: [
                { id: 'adv-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Need more parental involvement in regular meetings.' },
                { id: 'adv-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Limited funds for outdoor activities.' },
                { id: 'adv-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Some children struggle with regular attendance due to distance.' },
            ]
        },
        {
            id: 'adv-s8-goals',
            title: 'Section 8: Goals & Recommendations',
            fields: [
                { id: 'adv-gr1', label: 'Goal/Recommendation 1', type: FieldType.TEXTAREA, value: 'Plan for Adventurer Investiture in Q3.' },
                { id: 'adv-gr2', label: 'Goal/Recommendation 2', type: FieldType.TEXTAREA, value: 'Strengthen parental workshops to improve engagement.' },
                { id: 'adv-gr3', label: 'Goal/Recommendation 3', type: FieldType.TEXTAREA, value: 'Request additional budget for community outreach projects.' },
            ]
        },
        {
            id: 'adv-s9-footer',
            title: 'Signatories',
            fields: [
                { id: 'adv-sig1-prep', label: 'Prepared by: Mary John', type: FieldType.TEXT, value: '' },
                { id: 'adv-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
                { id: 'adv-sig2-male', label: 'Deputy Director Male: Peter Paul', type: FieldType.TEXT, value: '' },
                { id: 'adv-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
                { id: 'adv-sig3-female', label: 'Deputy Director Female: Sis. Lillian Saka', type: FieldType.TEXT, value: '' },
                { id: 'adv-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-06-30' },
                { id: 'adv-sig4-recv', label: 'Received by Church Clerk: Daniel Naaman', type: FieldType.TEXT, value: '' },
                { id: 'adv-sig4-date', label: 'Date', type: FieldType.DATE, value: '2025-07-01' },
            ]
        }
    ]
};