import { Template, FieldType } from '../types';

export const educationDepartmentReportTemplate: Template = {
    id: 'education-dept-report',
    name: "Education Department Quarterly Report",
    description: "A quarterly report for the Education Department.",
    sections: [
        {
            id: 'ed-s1-header',
            title: "Education Department Quarterly Report",
            fields: [
                { id: 'ed-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Kabiufa Seventh-day Adventist Church' },
                { id: 'ed-f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q2 (Jan-Mar)' },
                { id: 'ed-f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
                { id: 'ed-f4-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Eastern Highlands Simbu Mission' },
            ]
        },
        {
            id: 'ed-s2-general-info',
            title: '1. General Information',
            isTable: true,
            columns: ['Item', 'Details'],
            fields: [
                { id: 'ed-gi1', label: 'Education Secretary', type: FieldType.TEXT, value: 'Elder Stephen Ofori' },
                { id: 'ed-gi2', label: 'Assistant/Committee Members', type: FieldType.NUMBER, value: 2 },
                { id: 'ed-gi3', label: 'Home & School Association Active?', type: FieldType.TEXT, value: 'Yes' },
                { id: 'ed-gi4', label: 'Date Submitted', type: FieldType.DATE, value: '2025-04-09' },
            ],
        },
        {
            id: 'ed-s3-programs',
            title: '2. Programs & Activities Conducted',
            isTable: true,
            columns: ['Activity', 'Details/Results'],
            fields: [
                { id: 'ed-pa1', label: 'Education Sabbath', type: FieldType.TEXT, value: 'Held on Feb 8, theme: "True Education"' },
                { id: 'ed-pa1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ed-pa2', label: 'Promotion of Adventist Education', type: FieldType.TEXT, value: '2-week campaign encouraging parents to enrol children in Adventist schools' },
                { id: 'ed-pa2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ed-pa3', label: 'Support to Adventist Schools', type: FieldType.TEXT, value: 'Donated books to Valley View Basic SDA School' },
                { id: 'ed-pa3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ed-pa4', label: 'Scholarships/Bursaries', type: FieldType.TEXT, value: '3 students supported (K 500 each)' },
                { id: 'ed-pa5', label: 'Home & School Association', type: FieldType.TEXT, value: 'Parent-Teacher Fellowship on child discipline' },
                { id: 'ed-pa5-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ed-pa6', label: 'Career Guidance', type: FieldType.TEXT, value: 'Workshop for 20 secondary school students on career choices' },
                { id: 'ed-pa6-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'ed-s4-involvement',
            title: '3. Students & Teachers Involvement',
            isTable: true,
            columns: ['Item', 'Number/Details'],
            fields: [
                { id: 'ed-sti1', label: 'Adventist Teachers in Church', type: FieldType.NUMBER, value: 8 },
                { id: 'ed-sti2', label: 'Students in Adventist Schools', type: FieldType.NUMBER, value: 32 },
                { id: 'ed-sti3', label: 'Students in Public/Other Schools', type: FieldType.NUMBER, value: 47 },
                { id: 'ed-sti4', label: 'Mentorship/Support Programs Conducted', type: FieldType.TEXT, value: 'Peer mentoring program started for 10 students' },
            ]
        },
        {
            id: 'ed-s5-training',
            title: '4. Training & Capacity Building',
            isTable: true,
            columns: ['Activity', 'Details'],
            fields: [
                { id: 'ed-tcb1', label: 'Teacher/Parent Seminars', type: FieldType.TEXT, value: '"Raising Godly Children" (Feb 22)' },
                { id: 'ed-tcb1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'ed-tcb2', label: 'Student Leadership Training', type: FieldType.TEXT, value: 'None this quarter' },
                { id: 'ed-tcb2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ed-tcb3', label: 'Youth Education Workshops', type: FieldType.TEXT, value: 'Career Guidance Workshop (Mar 15)' },
                { id: 'ed-tcb3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'ed-tcb4', label: 'Other', type: FieldType.TEXT, value: 'Sponsored 2 teachers for District Education Training' },
            ]
        },
        {
            id: 'ed-s6-financial',
            title: '5. Financial Accountability (K)',
            isTable: true,
            columns: ['Item', 'Collected', 'Used', 'Balance', 'Notes'],
            fields: [
                { id: 'ed-fin1', label: 'Education Department Fund', type: FieldType.NUMBER, value: 2000, notes: '1500,500,Books & Education Sabbath' },
                { id: 'ed-fin2', label: 'Scholarship/Bursary Fund', type: FieldType.NUMBER, value: 2000, notes: '1500,500,Support to 3 students' },
                { id: 'ed-fin3', label: 'Special Donations', type: FieldType.NUMBER, value: 1200, notes: '1000,200,Parent contributions' },
                { id: 'ed-fin-total', label: 'Total', type: FieldType.NUMBER, value: 5200, notes: '4000,1200,' },
            ]
        },
        {
            id: 'ed-s7-challenges',
            title: '6. Challenges & Needs',
            fields: [
                { id: 'ed-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'More scholarship requests than funds available.' },
                { id: 'ed-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Some parents reluctant to consider Adventist schools due to fees.' },
                { id: 'ed-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Limited teaching aids in Adventist schools nearby.' },
            ]
        },
        {
            id: 'ed-s8-plans',
            title: '7. Plans for Next Quarter',
            fields: [
                { id: 'ed-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Organize Student Leadership Training workshop.' },
                { id: 'ed-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Raise K 5,000 for scholarship fund.' },
                { id: 'ed-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Launch annual "Adventist Education Awareness Day."' },
            ]
        },
        {
            id: 'ed-s9-footer',
            title: 'Signatories',
            fields: [
                { id: 'ed-sig1-prep', label: 'Prepared by: Stephen Ofori', type: FieldType.TEXT, value: '' },
                { id: 'ed-sig1-date', label: 'Date', type: FieldType.DATE, value: '2025-04-09' },
                { id: 'ed-sig2-cm', label: 'Committee Member: Ama Danso', type: FieldType.TEXT, value: '' },
                { id: 'ed-sig2-date', label: 'Date', type: FieldType.DATE, value: '2025-04-09' },
                { id: 'ed-sig3-recv', label: 'Received by: Pastor Lenny John', type: FieldType.TEXT, value: '' },
                { id: 'ed-sig3-date', label: 'Date', type: FieldType.DATE, value: '2025-04-09' },
            ]
        }
    ]
};