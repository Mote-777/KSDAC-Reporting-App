import { Template, FieldType } from '../types';

export const bibleSchoolCoordinatorReportTemplate: Template = {
    id: 'bible-school-coord-report',
    name: "Bible School Coordinator Quarterly Report",
    description: "A quarterly report for the Bible School Coordinator.",
    sections: [
        {
            id: 'bsc-s1-header',
            title: "Bible School Coordinator Quarterly Report",
            fields: [
                { id: 'bsc-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Kimininga SDA Church' },
                { id: 'bsc-f2-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'WHM' },
                { id: 'bsc-f3-quarter', label: 'Quarter/Year', type: FieldType.TEXT, value: 'Q2 - 2025' },
            ]
        },
        {
            id: 'bsc-s2-details',
            title: '1. Department Details',
            fields: [
                { id: 'bsc-d1', label: 'Coordinator', type: FieldType.TEXT, value: 'Maria Kuri' },
                { id: 'bsc-d2', label: 'Assistant', type: FieldType.TEXT, value: 'David Noki' },
                { id: 'bsc-d3', label: 'Secretary', type: FieldType.TEXT, value: 'Anna Mero' },
                { id: 'bsc-d4', label: 'Reports To', type: FieldType.TEXT, value: 'Personal Ministries Department' },
            ]
        },
        {
            id: 'bsc-s3-enrollment',
            title: '2. Enrolment & Participation',
            isTable: true,
            columns: ['Category', 'Number', 'Notes/Comments'],
            fields: [
                { id: 'bsc-ep1', label: 'Total Students Enrolled (to date)', type: FieldType.NUMBER, value: 112, notes: 'Cumulative since 2023' },
                { id: 'bsc-ep2', label: 'New Students This Quarter', type: FieldType.NUMBER, value: 25, notes: 'From recent crusade' },
                { id: 'bsc-ep3', label: 'Active Students', type: FieldType.NUMBER, value: 68, notes: 'Returning lessons regularly' },
                { id: 'bsc-ep4', label: 'Inactive/Unresponsive Students', type: FieldType.NUMBER, value: 12, notes: 'Need visitation' },
                { id: 'bsc-ep5', label: 'Students Completed Full Course', type: FieldType.NUMBER, value: 9, notes: 'Ready for baptismal class' },
            ]
        },
        {
            id: 'bsc-s4-lessons',
            title: '3. Lessons Distribution & Returns',
            isTable: true,
            columns: ['Lesson Series Distributed', 'No. of Sets Given', 'No. Returned/Completed', 'Remarks'],
            fields: [
                { id: 'bsc-ld1', label: 'Discover Bible Guides', type: FieldType.NUMBER, value: 60, notes: '35,Some delayed returns' },
                { id: 'bsc-ld2', label: 'Focus on Prophecy', type: FieldType.NUMBER, value: 15, notes: '9,Positive feedback' },
                { id: 'bsc-ld3', label: 'Junior Bible Lessons', type: FieldType.NUMBER, value: 20, notes: '12,Targeting youth' },
            ]
        },
        {
            id: 'bsc-s5-baptismal',
            title: '4. Baptismal Interests & Decisions',
            isTable: true,
            columns: ['Student Name/Group', 'Lessons Completed', 'Decision/Interest', 'Follow-up Plan'],
            fields: [
                { id: 'bsc-bi1', label: 'Peter A.', type: FieldType.TEXT, value: '20/25', notes: 'Wants baptism,Join baptismal class' },
                { id: 'bsc-bi2', label: 'Mary K.', type: FieldType.TEXT, value: '12/25', notes: 'Attending church,Continued studies' },
                { id: 'bsc-bi3', label: 'Youth group (5 members)', type: FieldType.TEXT, value: '10/15', notes: 'Interested,Weekly PM follow-up' },
            ]
        },
        {
            id: 'bsc-s6-outreach',
            title: '5. Outreach & Support Activities',
            isTable: true,
            columns: ['Activity/Initiative', 'Date(s)', 'Location', 'Attendance/Impact', 'Remarks'],
            fields: [
                { id: 'bsc-os1', label: 'Bible School Promotion', type: FieldType.TEXT, value: 'Apr 7', notes: 'Bethel Church,80+ attendees,Promoted during PM Sabbath' },
                { id: 'bsc-os1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'bsc-os2', label: 'Home Visits/Follow-up', type: FieldType.TEXT, value: 'Apr-Jun', notes: '10 homes,25 students,Encouraging' },
                { id: 'bsc-os2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'bsc-os3', label: 'Combined Evangelism', type: FieldType.TEXT, value: 'May 15-20', notes: 'City Center,300+ attended, 15 interests,Shared Bible guides' },
                { id: 'bsc-os3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'bsc-s7-financial',
            title: '6. Financial Report',
            fields: [
                { id: 'bsc-fin-income', label: 'Income', type: FieldType.TEXTAREA, value: 'Offerings/Donations: K450 (Collected from members)\nConference Support: K300 (Quarterly subsidy)\nOther (Love Offerings): K100 (Individual support)\nTotal Income: K850' },
                { id: 'bsc-fin-exp', label: 'Expenditure', type: FieldType.TEXTAREA, value: 'Lesson Materials/Printing: K400 (Guides & tracts)\nTransport/Follow-up Visits: K250 (Local visits)\nOther (Stationery): K100 (Record keeping)\nTotal Expenditure: K750' },
                { id: 'bsc-fin-bal', label: 'Balance Carried Forward', type: FieldType.TEXT, value: 'K100' },
            ]
        },
        {
            id: 'bsc-s8-challenges',
            title: '7. Challenges & Needs',
            fields: [
                { id: 'bsc-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Some inactive students due to distance/transport challenges.' },
                { id: 'bsc-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Need for more youth-targeted Bible study series.' },
            ]
        },
        {
            id: 'bsc-s9-plans',
            title: '8. Plans for Next Quarter',
            fields: [
                { id: 'bsc-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Launch Focus on Daniel & Revelation series.' },
                { id: 'bsc-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Expand Bible school enrolment through youth meetings.' },
                { id: 'bsc-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Organize a graduation Sabbath for students completing the course.' },
            ]
        },
        {
            id: 'bsc-s10-recommendations',
            title: '9. Recommendations to Church Board',
            fields: [
                { id: 'bsc-r1', label: 'Recommendation 1', type: FieldType.TEXTAREA, value: 'Approve budget for transport allowance (K200).' },
                { id: 'bsc-r2', label: 'Recommendation 2', type: FieldType.TEXTAREA, value: 'Support Bible School Promotion Day during divine service.' },
            ]
        },
        {
            id: 'bsc-s11-footer',
            title: 'Signatories',
            fields: [
                { id: 'bsc-sig1-prep', label: 'Prepared by: Sister Maria Kuri', type: FieldType.TEXT, value: '' },
                { id: 'bsc-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-05-23' },
                { id: 'bsc-sig2-sec', label: 'Secretary: Anna Mero', type: FieldType.TEXT, value: '' },
                { id: 'bsc-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-05-23' },
                { id: 'bsc-sig3-recv', label: 'Received by PM Leader: Francis Namenzi', type: FieldType.TEXT, value: '' },
                { id: 'bsc-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-05-23' },
            ]
        }
    ]
};