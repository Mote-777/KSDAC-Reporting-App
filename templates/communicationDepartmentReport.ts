import { Template, FieldType } from '../types';

export const communicationDepartmentReportTemplate: Template = {
    id: 'communication-dept-report',
    name: "Communication Department Quarterly Report",
    description: "A quarterly report for the Communication Department.",
    sections: [
        {
            id: 'cd-s1-header',
            title: "Communication Department Quarterly Report",
            fields: [
                { id: 'cd-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Grace Seventh-day Adventist Church' },
                { id: 'cd-f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q1 (Jan-Mar)' },
                { id: 'cd-f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
                { id: 'cd-f4-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'CPC' },
            ]
        },
        {
            id: 'cd-s2-general-info',
            title: '1. General Information',
            isTable: true,
            columns: ['Item', 'Details'],
            fields: [
                { id: 'cd-gi1', label: 'Communication Secretary', type: FieldType.TEXT, value: 'Akua Bediako' },
                { id: 'cd-gi2', label: 'Assistant(s)', type: FieldType.TEXT, value: 'Samuel Tetteh' },
                { id: 'cd-gi3', label: 'Committee Members', type: FieldType.NUMBER, value: 3 },
                { id: 'cd-gi4', label: 'Date Submitted', type: FieldType.DATE, value: '2025-04-09' },
            ],
        },
        {
            id: 'cd-s3-media-publicity',
            title: '2. Media & Publicity',
            isTable: true,
            columns: ['Activity', 'Number/Details'],
            fields: [
                { id: 'cd-mp1', label: 'Weekly Announcements Managed', type: FieldType.TEXT, value: '12 Sabbaths' },
                { id: 'cd-mp2', label: 'Church Bulletin/Newsletter Produced', type: FieldType.TEXT, value: '3 issues (monthly)' },
                { id: 'cd-mp3', label: 'Social Media Updates Posted', type: FieldType.TEXT, value: '22 updates on Facebook & WhatsApp' },
                { id: 'cd-mp3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'cd-mp4', label: 'Audio/Visual Support Provided', type: FieldType.TEXT, value: 'Every Sabbath & 2 funerals' },
                { id: 'cd-mp5', label: 'Photography/Videography Coverage', type: FieldType.TEXT, value: '5 events covered' },
                { id: 'cd-mp5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'cd-mp6', label: 'Special Events Publicized', type: FieldType.TEXT, value: 'Pathfinder Induction & Week of Prayer' },
                { id: 'cd-mp6-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'cd-s4-member-comm',
            title: '3. Communication with Church Members & Conference',
            isTable: true,
            columns: ['Activity', 'Number/Details'],
            fields: [
                { id: 'cd-mc1', label: 'Information Shared with Members', type: FieldType.TEXT, value: 'Weekly announcements on WhatsApp (avg. 150 members reached)' },
                { id: 'cd-mc2', label: 'Reports/Updates Sent to District/Conference', type: FieldType.TEXT, value: '2 reports (Pathfinder Induction, Evangelistic Campaign)' },
                { id: 'cd-mc3', label: 'Notices Circulated', type: FieldType.TEXT, value: 'Global Youth Day, Communion Service, Easter Camp Meeting' },
            ]
        },
        {
            id: 'cd-s5-training',
            title: '4. Training & Capacity Building',
            isTable: true,
            columns: ['Activity', 'Number/Details'],
            fields: [
                { id: 'cd-tcb1', label: 'Media/Communication Trainings Conducted', type: FieldType.TEXT, value: '1 training on "Effective Church Media"' },
                { id: 'cd-tcb1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'cd-tcb2', label: 'Volunteers Trained', type: FieldType.TEXT, value: '4 (sound, PowerPoint, camera operations)' },
                { id: 'cd-tcb2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'cd-tcb3', label: 'Equipment Upgrades/Needs', type: FieldType.TEXT, value: 'Need projector & new microphone' },
            ]
        },
        {
            id: 'cd-s6-financial',
            title: '5. Financial Accountability (K)',
            isTable: true,
            columns: ['Item', 'Collected', 'Used', 'Balance', 'Notes'],
            fields: [
                { id: 'cd-fin1', label: 'Communication Fund', type: FieldType.NUMBER, value: 1000, notes: '750, 250, Printing bulletins, internet data' },
                { id: 'cd-fin2', label: 'Media/Technology Support', type: FieldType.NUMBER, value: 2500, notes: '2200, 300, Repairs to speakers, batteries' },
                { id: 'cd-fin3', label: 'Special Donations', type: FieldType.NUMBER, value: 800, notes: '700, 100, Camera maintenance' },
                { id: 'cd-fin-total', label: 'Total', type: FieldType.NUMBER, value: 4300, notes: '3650, 650,' },
            ]
        },
        {
            id: 'cd-s7-challenges',
            title: '6. Challenges & Needs',
            fields: [
                { id: 'cd-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Outdated projector makes presentations difficult.' },
                { id: 'cd-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Limited volunteers for livestreaming services.' },
                { id: 'cd-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Need training in graphic design for bulletins.' },
            ]
        },
        {
            id: 'cd-s8-plans',
            title: '7. Plans for Next Quarter',
            fields: [
                { id: 'cd-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Launch church YouTube channel for livestreaming.' },
                { id: 'cd-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Hold workshop for 10 youths on media & communication.' },
                { id: 'cd-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Acquire new projector and microphone through fundraising.' },
            ]
        },
        {
            id: 'cd-s9-footer',
            title: 'Signatories',
            fields: [
                { id: 'cd-sig1-prep', label: 'Prepared by: Akua Bediako', type: FieldType.TEXT, value: '' },
                { id: 'cd-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-04-09' },
                { id: 'cd-sig2-asst', label: 'Assistant: Samuel Tetteh', type: FieldType.TEXT, value: '' },
                { id: 'cd-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-04-09' },
                { id: 'cd-sig3-recv', label: 'Received by: Pastor Jimmy Kima', type: FieldType.TEXT, value: '' },
                { id: 'cd-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-04-09' },
            ]
        }
    ]
};