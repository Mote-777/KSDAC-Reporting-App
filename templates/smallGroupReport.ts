import { Template, FieldType } from '../types';

export const smallGroupReportTemplate: Template = {
    id: 'small-group-report',
    name: "Small Group Quarterly Report",
    description: "A report for tracking the activities and growth of small groups.",
    sections: [
        {
            id: 'sg-s1-header',
            title: "Small Group Quarterly Report",
            fields: [
                { id: 'sg-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Kainantu Central SDA Church' },
                { id: 'sg-f2-district', label: 'District', type: FieldType.TEXT, value: 'Kainantu District' },
                { id: 'sg-f3-quarter', label: 'Quarter', type: FieldType.TEXT, value: '2nd' },
                { id: 'sg-f4-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
                { id: 'sg-f5-group-name', label: 'Small Group Name', type: FieldType.TEXT, value: 'Hope Ambassadors Small Group' },
                { id: 'sg-f6-leader', label: 'Small Group Leader', type: FieldType.TEXT, value: 'Bro. Michael Aige' },
                { id: 'sg-f7-contact', label: 'Contact / Phone', type: FieldType.TEXT, value: '7362 5412' },
            ]
        },
        {
            id: 'sg-s2-attendance',
            title: 'A. Attendance Summary',
            isTable: true,
            columns: ['Category', 'Male', 'Female', 'Total'],
            fields: [
                { id: 'sg-as1', label: 'Regular Members', type: FieldType.NUMBER, value: 9, notes: '11,20' },
                { id: 'sg-as2', label: 'New Members Joined This Quarter', type: FieldType.NUMBER, value: 2, notes: '1,3' },
                { id: 'sg-as3', label: 'Average Weekly Attendance', type: FieldType.NUMBER, value: 12, notes: '10,22' },
                { id: 'sg-as4', label: 'Visitors Attending Regularly', type: FieldType.NUMBER, value: 3, notes: '2,5' },
            ]
        },
        {
            id: 'sg-s3-activities',
            title: 'B. Activities Conducted This Quarter',
            isTable: true,
            columns: ['Activity Type', 'Number of Events', 'Remarks'],
            fields: [
                { id: 'sg-ac1', label: 'Bible Study Meetings', type: FieldType.NUMBER, value: 10, notes: 'Met every Sabbath afternoon' },
                { id: 'sg-ac1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'sg-ac2', label: 'Prayer Meetings', type: FieldType.NUMBER, value: 6, notes: 'Held every Wednesday night' },
                { id: 'sg-ac2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'sg-ac3', label: 'Outreach / Evangelistic Visits', type: FieldType.NUMBER, value: 4, notes: 'Visited nearby community in Yonki area' },
                { id: 'sg-ac3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'sg-ac4', label: 'Community Service / Acts of Kindness', type: FieldType.NUMBER, value: 3, notes: 'Cleaned market area & prayed with vendors' },
                { id: 'sg-ac4-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'sg-ac5', label: 'Health / Family / Youth Programs', type: FieldType.NUMBER, value: 2, notes: 'Health talk on diet; family fellowship program' },
                { id: 'sg-ac5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'sg-ac6', label: 'Fellowship / Social Gatherings', type: FieldType.NUMBER, value: 2, notes: 'Sabbath closing and meal fellowship' },
                { id: 'sg-ac6-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'sg-s4-souls-interests',
            title: 'C. Souls and Interests',
            isTable: true,
            columns: ['Description', 'Number', 'Remarks'],
            fields: [
                { id: 'sg-si1', label: 'New Bible Study Interests Found', type: FieldType.NUMBER, value: 8, notes: 'Most from Yonki area' },
                { id: 'sg-si2', label: 'Bible Studies Conducted', type: FieldType.NUMBER, value: 12, notes: 'Weekly home studies' },
                { id: 'sg-si3', label: 'Baptisms Resulting from Group', type: FieldType.NUMBER, value: 2, notes: 'Baptized during district camp' },
                { id: 'sg-si4', label: 'Backsliders Reclaimed', type: FieldType.NUMBER, value: 1, notes: 'Rejoined fellowship after 2 years away' },
                { id: 'sg-si5', label: 'Members Preparing for Baptism', type: FieldType.NUMBER, value: 4, notes: 'Attending baptismal class weekly' },
            ]
        },
        {
            id: 'sg-s5-growth',
            title: 'D. Spiritual and Leadership Growth',
            isTable: true,
            columns: ['Indicator', 'Response / Remarks'],
            fields: [
                { id: 'sg-g1', label: 'How often does your group meet?', type: FieldType.TEXT, value: 'Every Sabbath and midweek prayer' },
                { id: 'sg-g2', label: 'Are members actively involved in church ministries?', type: FieldType.TEXT, value: 'Yes, several serve in Deacon, Youth, and Dorcas ministries' },
                { id: 'sg-g3', label: 'How many group members are trained in witnessing or leadership?', type: FieldType.TEXT, value: '7 trained through Lay Evangelism Seminar' },
                { id: 'sg-g4', label: 'Challenges faced this quarter', type: FieldType.TEXT, value: 'Distance to outreach area; transport cost' },
                { id: 'sg-g5', label: 'Success stories / Testimonies', type: FieldType.TEXT, value: 'One family accepted Sabbath truth after group visit' },
            ]
        },
        {
            id: 'sg-s6-financial',
            title: 'E. Financial Contribution (PNG Kina)',
            isTable: true,
            columns: ['Category', 'Amount (K)', 'Remarks'],
            fields: [
                { id: 'sg-fin1', label: 'Mission / Offering Support', type: FieldType.NUMBER, value: 250.00, notes: 'Given through church treasury' },
                { id: 'sg-fin2', label: 'Community Project Funds', type: FieldType.NUMBER, value: 120.00, notes: 'Used to buy cleaning tools for outreach' },
                { id: 'sg-fin3', label: 'Other Contributions', type: FieldType.NUMBER, value: 60.00, notes: 'For group fellowship and transport support' },
            ]
        },
        {
            id: 'sg-s7-plans',
            title: 'F. Plans for Next Quarter',
            fields: [
                { id: 'sg-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Conduct small evangelistic series in Yonki area' },
                { id: 'sg-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Strengthen family prayer meetings' },
                { id: 'sg-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Support youth outreach and church health expo' },
            ]
        },
        {
            id: 'sg-s8-footer',
            title: 'Signatories',
            fields: [
                { id: 'sg-sig1', label: 'Report Submitted By', type: FieldType.TEXT, value: 'Bro. Michael Aige' },
                { id: 'sg-sig2', label: 'Date Submitted', type: FieldType.DATE, value: '2025-06-30' },
            ]
        }
    ]
};