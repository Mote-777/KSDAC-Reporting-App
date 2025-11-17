import { Template, FieldType } from '../types';

export const churchClerkReportTemplate: Template = {
    id: 'church-clerk-report',
    name: "Church Clerk's Office Quarterly Report",
    description: "A detailed membership and records report for the church clerk's office.",
    sections: [
        {
            id: 'cc-s1-header',
            title: "Church Clerk's Quarterly Report",
            fields: [
                { id: 'cc-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Grace Seventh-day Adventist Church' },
                { id: 'cc-f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q3' },
                { id: 'cc-f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
            ]
        },
        {
            id: 'cc-s2-basic-info',
            title: '1. Basic Information',
            fields: [
                { id: 'cc-bi1', label: 'Prepared by', type: FieldType.TEXT, value: 'Mary A. (Church Clerk)' },
                { id: 'cc-bi2', label: 'Date Prepared', type: FieldType.DATE, value: '2025-08-30' },
            ]
        },
        {
            id: 'cc-s3-exec-summary',
            title: '2. Executive Summary',
            fields: [
                { id: 'cc-es1', label: 'Membership Summary', type: FieldType.TEXTAREA, value: '• Total membership (beginning of quarter): 312\n• Baptisms this quarter: 4\n• Transfers in: 3\n• Transfers out: 2\n• Deaths: 1\n• Net membership change: +4\n• Total membership (end of quarter): 316\n\n(Computation: 312 + 4 + 3 - 2 - 1 = 316)' },
            ]
        },
        {
            id: 'cc-s4-membership-stats',
            title: '3. Membership Statistics',
            isTable: true,
            columns: ['Category', 'Current Quarter'],
            fields: [
                { id: 'cc-ms1', label: 'Total Members (Active) - End', type: FieldType.NUMBER, value: 316 },
                { id: 'cc-ms2', label: 'Baptized Members added', type: FieldType.NUMBER, value: 4 },
                { id: 'cc-ms3', label: 'Transfers In', type: FieldType.NUMBER, value: 3 },
                { id: 'cc-ms4', label: 'Transfers Out', type: FieldType.NUMBER, value: 2 },
                { id: 'cc-ms5', label: 'Deaths', type: FieldType.NUMBER, value: 1 },
                { id: 'cc-ms6', label: 'Certificates issued (membership/baptism)', type: FieldType.NUMBER, value: 7 },
            ]
        },
        {
            id: 'cc-s5-membership-changes',
            title: '4. Membership Changes - Ledger Entries',
            isTable: true,
            columns: ['Date', 'Name', 'Change Type', 'From/To', 'Notes / Ref'],
            fields: [
                { id: 'cc-mc1', label: '10-Jul-2025', type: FieldType.TEXT, value: 'Anna K.', notes: 'Baptism,-,Baptized by Pastor J. — Cert #B-2025-07' },
                { id: 'cc-mc1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'cc-mc2', label: '02-Aug-2025', type: FieldType.TEXT, value: 'Peter M.', notes: 'Transfer In, From Westside SDA, Transfer letter received' },
                { id: 'cc-mc2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'cc-mc3', label: '16-Aug-2025', type: FieldType.TEXT, value: 'Samuel T.', notes: 'Transfer Out, To Lakeside SDA, Certificate mailed' },
                { id: 'cc-mc4', label: '18-Sep-2025', type: FieldType.TEXT, value: 'John E.', notes: 'Death,-,Funeral 20-Sep; death cert on file' },
            ]
        },
        {
            id: 'cc-s6-baptisms-candidates',
            title: '5. Baptisms & Candidates',
            fields: [
                { id: 'cc-bc1', label: 'Summary', type: FieldType.TEXTAREA, value: '• Candidates presented for baptism: 5\n• Actual baptisms performed: 4 (listed above).\n• Candidates pending (catechism incomplete): 1 (follow-up scheduled Oct).' },
                { id: 'cc-bc1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'cc-s7-marriages-funerals',
            title: '6. Marriages & Funerals',
            fields: [
                { id: 'cc-mf1', label: 'Summary', type: FieldType.TEXTAREA, value: '• Marriages registered: 1 (12-Jul-2025 — Paul N. & Lydia S. — Cert #M-2025-07)\n• Funerals recorded: 1 (John E. — 20-Sep-2025 — notes filed)' },
            ]
        },
        {
            id: 'cc-s8-records-registers',
            title: '7. Records & Registers',
            fields: [
                { id: 'cc-rr1', label: 'Status', type: FieldType.TEXTAREA, value: '• Membership register: Updated 30-Sep-2025 (electronic & printed).\n• Baptismal register: Updated 30-Sep-2025.\n• Backups: Electronic backup stored in church Google Drive — backup date 30-Sep-2025.' },
            ]
        },
        {
            id: 'cc-s9-attendance',
            title: '8. Attendance & Program Records (Averages)',
            fields: [
                { id: 'cc-a1', label: 'Averages', type: FieldType.TEXTAREA, value: '• Average Sabbath School attendance (quarter): 96\n• Average Divine Service attendance: 220\n• Youth attendance (monthly average): 42' },
            ]
        },
        {
            id: 'cc-s10-correspondence',
            title: '9. Official Correspondence & Submissions',
            fields: [
                { id: 'cc-oc1', label: 'Summary', type: FieldType.TEXTAREA, value: '• Quarterly membership return to Conference filed: 29-Sep-2025 (Receipt #CONF-2025-091).\n• Transfer certificates issued: 3 (copies on file).' },
            ]
        },
        {
            id: 'cc-s11-action-items',
            title: '10. Action Items & Recommendations',
            fields: [
                { id: 'cc-ai1', label: 'Action Items', type: FieldType.TEXTAREA, value: '1. Follow up with one pending baptism candidate (complete class by Oct).\n2. Send remaining transfer documents to receiving church (2 outstanding).\n3. Perform annual backup validation and store an offline copy.\n4. Update the membership register to flag long-inactive members for pastoral contact.' },
            ]
        },
        {
            id: 'cc-s12-footer',
            title: 'Signatories',
            fields: [
              { id: 'cc-sig1', label: 'Prepared by (Church Clerk)', type: FieldType.TEXT, value: 'Mary A.' },
              { id: 'cc-sig2', label: 'Reviewed by (Pastor)', type: FieldType.TEXT, value: '' },
              { id: 'cc-sig3', label: 'Date', type: FieldType.DATE, value: '2025-09-30' },
            ]
        }
    ]
};