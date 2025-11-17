import { Template, FieldType } from '../types';

export const musicDepartmentReportTemplate: Template = {
    id: 'music-dept-report',
    name: "Music Department Quarterly Report",
    description: "A quarterly report for the Music Department.",
    sections: [
        {
            id: 'md-s1-header',
            title: "Music Department Quarterly Report",
            fields: [
                { id: 'md-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Grace Seventh-day Adventist Church' },
                { id: 'md-f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q1 (Jan-Mar)' },
                { id: 'md-f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
                { id: 'md-f4-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Sepik Mission' },
            ]
        },
        {
            id: 'md-s2-general-info',
            title: '1. General Information',
            isTable: true,
            columns: ['Item', 'Details'],
            fields: [
                { id: 'md-gi1', label: 'Music Director', type: FieldType.TEXT, value: 'Brother Michael Owusu' },
                { id: 'md-gi2', label: 'Assistant(s)', type: FieldType.TEXT, value: 'Sister Afia Danquah' },
                { id: 'md-gi3', label: 'Choirs/Groups in Church', type: FieldType.TEXT, value: "Main Choir, Youth Choir, Children's Choir, Praise Team" },
                { id: 'md-gi4', label: 'Date Submitted', type: FieldType.DATE, value: '2025-04-11' },
            ],
        },
        {
            id: 'md-s3-choirs',
            title: '2. Choirs, Groups & Participation',
            isTable: true,
            columns: ['Group', 'Members', 'Frequency of Practice', 'Performances This Quarter', 'Notes'],
            fields: [
                { id: 'md-cg1', label: 'Main Church Choir', type: FieldType.NUMBER, value: 22, notes: 'Twice weekly,12 Sabbaths + Week of Prayer,Strong participation' },
                { id: 'md-cg1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'md-cg2', label: 'Youth Choir', type: FieldType.NUMBER, value: 15, notes: 'Once weekly,8 Sabbaths + Pathfinder Day,Need more male voices' },
                { id: 'md-cg2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'md-cg3', label: "Children's Choir", type: FieldType.NUMBER, value: 18, notes: 'Weekly Sabbath afternoons,3 Sabbaths,Parents supportive' },
                { id: 'md-cg3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'md-cg4', label: 'Praise Team', type: FieldType.NUMBER, value: 10, notes: 'Weekly,Every Sabbath,Rotational leadership' },
                { id: 'md-cg4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'md-cg5', label: 'Quartet & Solos', type: FieldType.TEXT, value: '4 groups', notes: 'Varies,5 special items,Encouraging growth' },
                { id: 'md-cg5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'md-s4-programs',
            title: '3. Programs & Activities Conducted',
            isTable: true,
            columns: ['Activity', 'Theme/Details', 'Attendance/Results'],
            fields: [
                { id: 'md-pa1', label: 'Special Music for Worship', type: FieldType.TEXT, value: 'Choirs & Praise Team provided music each Sabbath', notes: 'Blessed services' },
                { id: 'md-pa1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'md-pa2', label: 'Music Day', type: FieldType.TEXT, value: 'Theme: "Singing with the Spirit" – Feb 22', notes: '250 attendees' },
                { id: 'md-pa2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'md-pa3', label: 'Concert / Outreach', type: FieldType.TEXT, value: 'Youth Choir outreach at local orphanage – Mar 15', notes: '40 children reached' },
                { id: 'md-pa3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'md-pa4', label: 'Music Workshop', type: FieldType.TEXT, value: 'Training on voice techniques – Jan 26', notes: '35 participants' },
                { id: 'md-pa4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'md-pa5', label: 'District/Conference Events', type: FieldType.TEXT, value: 'Main Choir sang at District Camp Meeting', notes: 'Well received' },
                { id: 'md-pa5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'md-s5-development',
            title: '4. Member Development & Training',
            fields: [
                { id: 'md-mdt1', label: 'New Members Recruited', type: FieldType.TEXT, value: '7 (across choirs)' },
                { id: 'md-mdt2', label: 'Training Conducted', type: FieldType.TEXT, value: 'Vocal training workshop' },
                { id: 'md-mdt2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'md-mdt3', label: 'Instruments Available', type: FieldType.TEXT, value: '2 keyboards, 1 drum set, 2 microphones' },
                { id: 'md-mdt4', label: 'Instruments Needed', type: FieldType.TEXT, value: 'Guitar, extra microphones, projector for lyrics' },
            ]
        },
        {
            id: 'md-s6-financial',
            title: '5. Financial Accountability (K)',
            isTable: true,
            columns: ['Item', 'Collected', 'Used', 'Balance', 'Notes'],
            fields: [
                { id: 'md-fin1', label: 'Music Fund', type: FieldType.NUMBER, value: 2200, notes: '1700,500,Uniforms, refreshments' },
                { id: 'md-fin2', label: 'Concert/Outreach Support', type: FieldType.NUMBER, value: 1500, notes: '1200,300,Orphanage outreach' },
                { id: 'md-fin3', label: 'Instrument/Equipment Donations', type: FieldType.NUMBER, value: 1000, notes: '900,100,Microphone repairs' },
                { id: 'md-fin-total', label: 'Total', type: FieldType.NUMBER, value: 4700, notes: '3800,900,' },
            ]
        },
        {
            id: 'md-s7-challenges',
            title: '6. Challenges & Needs',
            fields: [
                { id: 'md-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Shortage of microphones during large services.' },
                { id: 'md-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Youth Choir needs stronger male participation.' },
                { id: 'md-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Need projector for lyrics display to support congregational singing.' },
            ]
        },
        {
            id: 'md-s8-plans',
            title: '7. Plans for Next Quarter',
            fields: [
                { id: 'md-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Organize Joint Choir Concert with two neighbouring SDA churches.' },
                { id: 'md-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Train 5 new youth in instrumental music.' },
                { id: 'md-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Fundraise for new projector & microphones.' },
            ]
        },
        {
            id: 'md-s9-footer',
            title: 'Signatories',
            fields: [
                { id: 'md-sig1-prep', label: 'Prepared by: Michael Owusu', type: FieldType.TEXT, value: '' },
                { id: 'md-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-04-12' },
                { id: 'md-sig2-asst', label: 'Assistant: Afia Danquah', type: FieldType.TEXT, value: '' },
                { id: 'md-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-04-12' },
                { id: 'md-sig3-recv', label: 'Received by: Pastor James Murphy', type: FieldType.TEXT, value: '' },
                { id: 'md-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-04-12' },
            ]
        }
    ]
};