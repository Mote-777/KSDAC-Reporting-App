import { Template, FieldType } from '../types';

export const treasuryReportTemplate: Template = {
    id: 'treasury-report',
    name: "Treasury Department Quarterly Report",
    description: "A detailed financial report for the church treasury, including summaries, reconciliations, and analysis.",
    sections: [
        {
            id: 'tr-s1-header',
            title: "Treasury Department Quarterly Report",
            fields: [
                { id: 'tr-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Grace Seventh-day Adventist Church' },
                { id: 'tr-f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q3' },
                { id: 'tr-f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
                { id: 'tr-f4-period', label: 'Period', type: FieldType.TEXT, value: '1 Jul 2025 - 30 Sep 2025' },
            ]
        },
        {
            id: 'tr-s2-basic-info',
            title: '1. Basic Information',
            fields: [
                { id: 'tr-bi1', label: 'Prepared by', type: FieldType.TEXT, value: 'John M. (Treasurer)' },
                { id: 'tr-bi2', label: 'Date Prepared', type: FieldType.DATE, value: '2025-09-30' },
                { id: 'tr-bi3', label: 'Currency', type: FieldType.TEXT, value: 'Papua New Guinea Kina (K)' },
            ]
        },
        {
            id: 'tr-s3-exec-summary',
            title: '2. Executive Summary',
            fields: [
                { id: 'tr-es1', label: 'Summary', type: FieldType.TEXTAREA, value: '• Opening cash balance (01-Jul-2025): K12,450.00\n• Total receipts this quarter: K27,520.00\n• Total disbursements this quarter: K20,720.00\n• Net change in cash: +K6,800.00\n• Closing cash balance (30-Sep-2025): K19,250.00\n\n(All arithmetic checked: K12,450 + K27,520 = K39,970; K39,970 – K20,720 = K19,250; receipts - disbursements = K6,800.)' },
            ]
        },
        {
            id: 'tr-s4-financial-summary',
            title: '3. Comparative Financial Summary',
            isTable: true,
            columns: ['Category', 'Current Quarter (K)'],
            fields: [
                { id: 'tr-fs1', label: 'Tithe Received', type: FieldType.TEXT, value: '18,200.00' },
                { id: 'tr-fs2', label: 'Local Church Budget (LCB)', type: FieldType.TEXT, value: '6,400.00' },
                { id: 'tr-fs3', label: 'Sabbath School Offering', type: FieldType.TEXT, value: '820.00' },
                { id: 'tr-fs4', label: 'Mission Offerings', type: FieldType.TEXT, value: '1,150.00' },
                { id: 'tr-fs5', label: 'Total Receipts', type: FieldType.TEXT, value: '27,520.00' },
                { id: 'tr-fs6', label: 'Salaries & Benefits', type: FieldType.TEXT, value: '10,500.00' },
                { id: 'tr-fs7', label: 'Missions & Conference Apportionments', type: FieldType.TEXT, value: '4,000.00' },
                { id: 'tr-fs8', label: 'Total Disbursements', type: FieldType.TEXT, value: '20,720.00' },
                { id: 'tr-fs9', label: 'Net Surplus / (Deficit)', type: FieldType.TEXT, value: '6,800.00' },
            ]
        },
        {
            id: 'tr-s5-receipts',
            title: '4. Receipts - Detailed Sample',
            isTable: true,
            columns: ['Date', 'Source', 'Amount (K)', 'Ref'],
            fields: [
                { id: 'tr-r1', label: '03-Jul', type: FieldType.TEXT, value: 'Tithe - Envelopes', notes: '3,800.00,Dep# 2025-07-03' },
                { id: 'tr-r2', label: '10-Aug', type: FieldType.TEXT, value: 'LCB - Sunday fundraiser', notes: '2,100.00,Dep# 2025-08-10' },
                { id: 'tr-r3', label: '17-Aug', type: FieldType.TEXT, value: 'Rent (hall)', notes: '350.00,Dep# 2025-08-17' },
                { id: 'tr-r4', label: '30-Sep', type: FieldType.TEXT, value: 'Monthly bank deposits', notes: '21,270.00,Dep# 2025-09-30' },
            ]
        },
        {
            id: 'tr-s6-disbursements',
            title: '5. Disbursements - Detailed Sample',
            isTable: true,
            columns: ['Date', 'Payee / Purpose', 'Amount (K)', 'Check/EFT'],
            fields: [
                { id: 'tr-d1', label: '05-Jul', type: FieldType.TEXT, value: 'Pastor salary (Jul)', notes: '3,500.00,EFT 6201' },
                { id: 'tr-d2', label: '12-Aug', type: FieldType.TEXT, value: 'Electric bill (Aug)', notes: '620.00,Chq 301' },
                { id: 'tr-d3', label: '20-Jul', type: FieldType.TEXT, value: 'Conference apportionment remittance', notes: '3,000.00,EFT 6300' },
                { id: 'tr-d4', label: '28-Sep', type: FieldType.TEXT, value: 'Loan payment (monthly)', notes: '1,200.00,EFT 6312' },
            ]
        },
        {
            id: 'tr-s7-reconciliation',
            title: '6. Bank & Cash Reconciliation',
            fields: [
                { id: 'tr-rec1', label: 'Summary', type: FieldType.TEXTAREA, value: '• Book (Treasurer) closing balance: K19,250.00\n• Bank statement balance (30-Sep-2025): K18,900.00\n• Deposits in transit: K550.00\n• Outstanding checks: K200.00\n• Bank adjusted balance: K18,900 + K550 – K200 = K19,250.00 → Matches book balance.' },
            ]
        },
        {
            id: 'tr-s8-remittances',
            title: '7. Remittances & Apportionments',
            isTable: true,
            columns: ['Recipient', 'Amount Due (K)', 'Amount Remitted (K)', 'Date Remitted', 'Balance Due (K)'],
            fields: [
                { id: 'tr-rem1', label: 'Conference Apportionment', type: FieldType.TEXT, value: '4,000.00', notes: '3,000.00,20-Aug-2025,1,000.00' },
                { id: 'tr-rem2', label: 'World Mission / Adventist Mission', type: FieldType.TEXT, value: '1,150.00', notes: '1,150.00,05-Sep-2025,0.00' },
            ]
        },
        {
            id: 'tr-s9-funds-investments',
            title: '8. Funds & Investments (Sample)',
            fields: [
                { id: 'tr-fi1', label: 'Summary', type: FieldType.TEXTAREA, value: '• Building Fund — Opening K7,200.00; Receipts K1,500.00; Disbursements K500.00; Closing K8,200.00.\n• Savings (Reserve account) – Closing balance K6,100.00.\n• Loan: Adventist Credit Union — Original K50,000.00; Current balance K28,400.00.' },
                { id: 'tr-fi1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ]
        },
        {
            id: 'tr-s10-notes-recommendations',
            title: '9. Notes / Variance Analysis & Recommendations',
            fields: [
                { id: 'tr-nr1', label: 'Notes & Recommendations', type: FieldType.TEXTAREA, value: '• Conference apportionment short by K1,000 due to timing; prioritize remittance next month.\n• Building fund receipts trending up; consider earmarking extra for emergency repairs.\n• Recommendation: move petty cash reconciliation to monthly rather than quarterly.' },
            ]
        },
        {
            id: 'tr-s11-footer',
            title: 'Signatories',
            fields: [
              { id: 'tr-sig1', label: 'Prepared by (Treasurer)', type: FieldType.TEXT, value: 'John M.' },
              { id: 'tr-sig2', label: 'Reviewed by (Finance Chair)', type: FieldType.TEXT, value: '' },
              { id: 'tr-sig3', label: 'Date', type: FieldType.DATE, value: '2025-09-30' },
            ]
        }
    ]
};
