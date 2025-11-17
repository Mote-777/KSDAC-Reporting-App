import { Template, FieldType } from '../types';

export const branchChurchReportTemplate: Template = {
    id: 'branch-church-report',
    name: "Branch/Cell Church Quarterly Report Format",
    description: "A comprehensive quarterly report summarizing the activities, membership, and finances of a branch or cell church.",
    sections: [
        {
            id: 'bc-s0-header',
            title: "Branch/Cell Quarterly Report Format",
            fields: [
                { id: 'bc-f0-branch-church-name-header', label: 'Branch Church Name', type: FieldType.TEXT, value: 'Hope Branch Sabbath School' },
            ]
        },
        {
            id: 'bc-s1-general-info',
            title: '1. General Information',
            fields: [
                { id: 'bc-gi-mission-conference', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Central Valley Conference' },
                { id: 'bc-gi-mother-church', label: 'Mother Church', type: FieldType.TEXT, value: 'Grace Seventh-day Adventist Church' },
                { id: 'bc-f1-church-name', label: 'Branch Church Name', type: FieldType.TEXT, value: 'Hope Branch Sabbath School' },
                { id: 'bc-gi-reporting-area', label: 'Reporting Area', type: FieldType.TEXT, value: 'East District' },
                { id: 'bc-gi-reporting-quarter', label: 'Reporting Quarter', type: FieldType.TEXT, value: 'Q2 (Apr-Jun)' },
                { id: 'bc-gi-reporting-leader', label: 'Reporting Leader Name', type: FieldType.TEXT, value: 'John Doe' },
                { id: 'bc-gi-position', label: 'Position', type: FieldType.TEXT, value: 'Branch Leader' },
                { id: 'bc-gi-date-submitted', label: 'Date Submitted', type: FieldType.DATE, value: '2025-07-05' },
            ]
        },
        {
            id: 'bc-s2-membership',
            title: '2. General Membership',
            fields: [
                { id: 'bc-gm-total-active', label: 'Total Active Sabbath School Members', type: FieldType.NUMBER, value: 25 },
                { id: 'bc-gm-new-members', label: 'New Members This Quarter', type: FieldType.NUMBER, value: 3 },
                { id: 'bc-gm-inactive', label: 'Inactive Members (reasons if known)', type: FieldType.TEXTAREA, value: 'Two members relocated for work. One member is sick.' },
                { id: 'bc-gm-baptism-candidates', label: 'New Baptism Candidates', type: FieldType.NUMBER, value: 2 },
                { id: 'bc-gm-relocations', label: 'Member Relocations / Transfers', type: FieldType.TEXT, value: 'One member transferred to Main Church.' },
                { id: 'bc-gm-new-interests', label: 'New Interests', type: FieldType.TEXT, value: '4 new interests from recent outreach.' },
            ]
        },
        {
            id: 'bc-s3-youth-program',
            title: "3. Youth and Children's Program",
            isTable: true,
            columns: ['Kids/Youth Activities Conducted', 'Date', 'No. of Involved', 'Number/Details', 'Training Needs - Details'],
            fields: [
                { id: 'bc-yp-act1', label: 'Youth Bible Quiz', type: FieldType.DATE, value: '2025-05-18', notes: '12 youths, Covered Genesis to Exodus, Need for more Bible commentaries for youth leaders' },
                { id: 'bc-yp-act1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'bc-yp-act2', label: "Children's Story Hour", type: FieldType.DATE, value: '2025-06-15', notes: '15 children, Stories of David and Goliath, More visual aids needed' },
                { id: 'bc-yp-act2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'bc-s4-bible-studies',
            title: "4. Bible Studies",
            isTable: true,
            columns: ['Topics Covered', 'Frequency', 'Teacher(s)', 'Attendance'],
            fields: [
                { id: 'bc-bs-study1', label: 'The Sanctuary Service', type: FieldType.TEXT, value: 'Weekly (Wednesdays)', notes: 'Elder Peter, 8-10 people' },
                { id: 'bc-bs-study1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'bc-bs-study2', label: 'Daniel & Revelation', type: FieldType.TEXT, value: 'Weekly (Fridays)', notes: 'Sister Mary, 5-7 people' },
                { id: 'bc-bs-study2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'bc-s5-lay-activities',
            title: "5. Lay Activities (e.g. Branch S. School, Youth Outreach)",
            isTable: true,
            columns: ['Description of Activity', 'Date', 'Participants', 'Results / Impact'],
            fields: [
                { id: 'bc-la-act1', label: 'Community Health Screening', type: FieldType.DATE, value: '2025-06-01', notes: '8 members & 45 community members, 3 interests found' },
                { id: 'bc-la-act1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'bc-la-act2', label: 'Tract Distribution', type: FieldType.DATE, value: '2025-04-12', notes: '10 members, 300 tracts distributed' },
                { id: 'bc-la-act2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'bc-s6-divine-services',
            title: "6. Special Divine Services/Meetings/Highlights",
            isTable: true,
            columns: ['DS Worship/Meetings/Highlights', 'Date', 'Guest Speaker(s) / Highlights'],
            fields: [
                { id: 'bc-ds-act1', label: 'Family Life Emphasis Day', type: FieldType.DATE, value: '2025-05-11', notes: 'Pastor from Main Church' },
                { id: 'bc-ds-act1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                 { id: 'bc-ds-act2', label: 'Youth Emphasis Day', type: FieldType.DATE, value: '2025-06-22', notes: 'Youth Leader / Youth led service' },
                { id: 'bc-ds-act2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'bc-s7-support-visit',
            title: "7. Ministerial & Eldership Support/Visit",
            fields: [
                { id: 'bc-sv-from-main', label: 'Support/Visits received from Main Church', type: FieldType.TEXTAREA, value: 'Monthly visit from the district pastor. Received counsel on leadership.' },
                { id: 'bc-sv-from-branch', label: 'Support/Visits received from Branch Church (This is only to be filled by cell churches)', type: FieldType.TEXTAREA, value: 'N/A' },
                { id: 'bc-sv-ministerial', label: 'Ministerial Visits', type: FieldType.TEXTAREA, value: 'Pastor visited 3 sick members with the branch leader.' },
                { id: 'bc-sv-challenges', label: 'Challenges in spiritual leadership (if any)', type: FieldType.TEXTAREA, value: 'Balancing work and ministry commitments for leaders.' },
            ]
        },
        {
            id: 'bc-s8-visitation',
            title: "8. Visitation Programs",
            isTable: true,
            columns: ['Nature of Visit', 'Date', 'No. of Visits', 'Special Needs / Follow-ups Noted'],
            fields: [
                { id: 'bc-vp-visit1', label: 'Sick & Shut-in Visitation', type: FieldType.DATE, value: '2025-04-20', notes: '5 homes, One member needs regular transport to hospital' },
                { id: 'bc-vp-visit1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'bc-vp-visit2', label: 'New Interest Follow-up', type: FieldType.DATE, value: '2025-05-05', notes: '4 homes, Two families started Bible studies' },
                { id: 'bc-vp-visit2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'bc-s9-prayer-walks',
            title: "9. Prayer Walks Conducted",
            isTable: true,
            columns: ['Location', 'Frequency', 'Participants', 'Outcomes/Testimonies'],
            fields: [
                { id: 'bc-pw-walk1', label: 'East District Community', type: FieldType.TEXT, value: 'Twice a month', notes: '6-8 members, One family requested prayer and is now attending church.' },
                { id: 'bc-pw-walk1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'bc-pw-walk2', label: 'Local Market Area', type: FieldType.TEXT, value: 'First Sunday of the month', notes: '5 members, Prayed for local businesses and community safety.' },
                { id: 'bc-pw-walk2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'bc-s10-womens-ministries',
            title: "10. Women's Ministries Activities",
            isTable: true,
            columns: ['Fellowship Meetings / Outreach Conducted', 'Date', 'Attendance', 'Details'],
            fields: [
                { id: 'bc-wm-act1', label: "Women's Prayer Breakfast", type: FieldType.DATE, value: '2025-06-08', notes: '15 ladies, Shared testimonies and studied the life of Esther.' },
                { id: 'bc-wm-act1-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
                { id: 'bc-wm-act2', label: 'Visit to Orphanage', type: FieldType.DATE, value: '2025-04-27', notes: '10 ladies, Donated clothes and food items.' },
                { id: 'bc-wm-act2-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
            ]
        },
        {
            id: 'bc-s11-finance',
            title: "11. Offerings & Finance",
            fields: [
                { id: 'bc-fin-total', label: 'Total Offerings Collected', type: FieldType.NUMBER, value: 1500 },
                { id: 'bc-fin-transferred-q', label: 'Transferred to Main Church (Yes/No)', type: FieldType.TEXT, value: 'Yes' },
                { id: 'bc-fin-transferred-amount', label: 'If yes, then how much Transferred', type: FieldType.NUMBER, value: 1200 },
                { id: 'bc-fin-projects', label: 'Special Projects/Needs', type: FieldType.TEXTAREA, value: 'Fundraising for new chairs and a small PA system.' },
                { id: 'bc-fin-pledges', label: 'Donations/Pledges Made', type: FieldType.TEXTAREA, value: 'One member pledged 10 chairs.' },
                { id: 'bc-fin-needs-next-q', label: 'Summary of Needs Next Quarter', type: FieldType.TEXTAREA, value: 'Need 20 more chairs, one microphone, and a small speaker.' },
                { id: 'bc-fin-no-offering-reason', label: 'If no normal Offering Collection Indicate reason', type: FieldType.TEXTAREA, value: 'N/A' },
            ]
        },
        {
            id: 'bc-s12-facilities',
            title: "12. Facilities & Logistics",
            fields: [
                { id: 'bc-fac-venue-condition', label: 'Worship Venue Condition', type: FieldType.TEXT, value: 'Good, but space is getting limited.' },
                { id: 'bc-fac-equipment', label: 'Equipment Needs (chairs, tents, etc.)', type: FieldType.TEXTAREA, value: 'Chairs, PA system, children\'s lesson materials.' },
                { id: 'bc-fac-land', label: 'Land or Property Progress', type: FieldType.TEXT, value: 'No progress this quarter. Continuing to pray for a permanent location.' },
                { id: 'bc-fac-challenges', label: 'Challenges in Logistics', type: FieldType.TEXTAREA, value: 'Transporting equipment to and from the rented venue each week.' },
            ]
        },
        {
            id: 'bc-s13-challenges',
            title: "13. Challenges & Recommendations",
            fields: [
                { id: 'bc-cr-main', label: 'Main Challenges', type: FieldType.TEXTAREA, value: 'Limited space for growing membership, especially for children\'s classes.' },
                { id: 'bc-cr-suggestions', label: 'Suggestions for Improvement', type: FieldType.TEXTAREA, value: 'Explore renting a larger venue or having two services.' },
                { id: 'bc-cr-support', label: 'Support needed from Church Board/Ministers', type: FieldType.TEXTAREA, value: 'Guidance on securing a permanent land/property. Assistance with leadership training.' },
            ]
        },
        {
            id: 'bc-s14-acknowledgments',
            title: "14. Acknowledgments",
            fields: [
                { id: 'bc-ack-help', label: 'Recognition of Help Received', type: FieldType.TEXTAREA, value: 'Grateful for the monthly visits and guidance from the district pastor.' },
                { id: 'bc-ack-contributions', label: 'Member Contributions Worth Noting', type: FieldType.TEXTAREA, value: 'Sister Jane for consistently providing refreshments for fellowship.' },
                { id: 'bc-ack-testimonies', label: 'Encouraging Testimonies or Answered Prayers', type: FieldType.TEXTAREA, value: 'A long-prayed-for family has started attending our services regularly.' },
            ]
        },
        {
            id: 'bc-s15-summary-next-steps',
            title: "15. Summary & Next Steps",
            fields: [
                { id: 'bc-sns-spiritual-health', label: 'Summary of Spiritual Health', type: FieldType.TEXTAREA, value: 'The branch is spiritually vibrant and growing. Members are active in outreach.' },
                { id: 'bc-sns-goals', label: 'Goals for Next Quarter', type: FieldType.TEXTAREA, value: 'Start one new small group. Baptize 2 candidates. Purchase 10 new chairs.' },
                { id: 'bc-sns-planned-activities', label: 'Planned Activities', type: FieldType.TEXTAREA, value: 'Community outreach program in August. Branch campout in September.' },
                { id: 'bc-sns-summary-comment', label: 'Summary Comment (optional)', type: FieldType.TEXTAREA, value: 'We are thankful for God\'s leading and look forward to continued growth.' },
            ]
        },
        {
            id: 'bc-treasury-report',
            title: '16. Treasury Report',
            fields: [
                { id: 'tr-sub-1', type: FieldType.SUBHEADER, label: '1. Opening Balance', value: '' },
                { id: 'bc-tr-ob1', label: 'Cash at Bank', type: FieldType.NUMBER, value: 2300.00 },
                { id: 'bc-tr-ob2', label: 'Cash on Hand', type: FieldType.NUMBER, value: 500.00 },
                { id: 'bc-tr-ob3', label: 'Total Opening Balance', type: FieldType.NUMBER, value: 2800.00 },

                { id: 'tr-sub-2', type: FieldType.SUBHEADER, label: '2. Income', value: '', isTable: true, columns: ['Source of Funds', 'Amount (K)'] },
                { id: 'bc-tr-in1', label: 'Tithes', type: FieldType.NUMBER, value: 12450.00 },
                { id: 'bc-tr-in2', label: 'Combined Offerings', type: FieldType.NUMBER, value: 4300.00 },
                { id: 'bc-tr-in3', label: 'Mission Offerings', type: FieldType.NUMBER, value: 1250.00 },
                { id: 'bc-tr-in4', label: 'Sabbath School Offerings', type: FieldType.NUMBER, value: 780.00 },
                { id: 'bc-tr-in5', label: 'Personal Ministries/Ingathering', type: FieldType.NUMBER, value: 2100.00 },
                { id: 'bc-tr-in6', label: 'Departmental Funds (Youth, Dorcas, etc.)', type: FieldType.NUMBER, value: 1950.00 },
                { id: 'bc-tr-in7', label: 'Donations & Special Projects', type: FieldType.NUMBER, value: 3500.00 },
                { id: 'bc-tr-in8', label: 'Other Income (Hall Hire)', type: FieldType.NUMBER, value: 850.00 },
                { id: 'bc-tr-in9', label: 'Total Income', type: FieldType.NUMBER, value: 27180.00 },

                { id: 'tr-sub-3', type: FieldType.SUBHEADER, label: '3. Expenditure', value: '', isTable: true, columns: ['Category', 'Amount (K)'] },
                { id: 'bc-tr-ex1', label: 'Remitted to Conference/Union', type: FieldType.NUMBER, value: 15000.00 },
                { id: 'bc-tr-ex2', label: 'Evangelism & Church Programs', type: FieldType.NUMBER, value: 2500.00 },
                { id: 'bc-tr-ex3', label: 'Departmental Expenses (Youth, Dorcas, etc.)', type: FieldType.NUMBER, value: 2800.00 },
                { id: 'bc-tr-ex4', label: 'Utilities & Maintenance (Power/Water)', type: FieldType.NUMBER, value: 1200.00 },
                { id: 'bc-tr-ex5', label: 'Supplies & Materials', type: FieldType.NUMBER, value: 950.00 },
                { id: 'bc-tr-ex6', label: 'Travel/Transport', type: FieldType.NUMBER, value: 650.00 },
                { id: 'bc-tr-ex7', label: 'Other Expenses (Sound System Repairs)', type: FieldType.NUMBER, value: 1000.00 },
                { id: 'bc-tr-ex8', label: 'Total Expenditure', type: FieldType.NUMBER, value: 24100.00 },

                { id: 'tr-sub-4', type: FieldType.SUBHEADER, label: '4. Balance', value: '' },
                { id: 'bc-tr-bal1', label: 'Total Income', type: FieldType.TEXT, value: 'K 27,180.00' },
                { id: 'bc-tr-bal2', label: 'Total Expenditure', type: FieldType.TEXT, value: 'K 24,100.00' },
                { id: 'bc-tr-bal3', label: 'Closing Balance (Carried Forward)', type: FieldType.TEXT, value: 'K 3,080.00' },

                { id: 'tr-sub-5', type: FieldType.SUBHEADER, label: '5. Bank Reconciliation', value: '' },
                { id: 'bc-tr-br1', label: 'Bank Balance', type: FieldType.TEXT, value: 'K 2,900.00' },
                { id: 'bc-tr-br2', label: 'Outstanding Deposits', type: FieldType.TEXT, value: 'K 200.00' },
                { id: 'bc-tr-br3', label: 'Outstanding Cheques', type: FieldType.TEXT, value: 'K 20.00' },
                { id: 'bc-tr-br4', label: 'Adjusted Bank Balance', type: FieldType.TEXT, value: 'K 3,080.00' },

                { id: 'tr-sub-6', type: FieldType.SUBHEADER, label: '6. Notes/Remarks', value: '' },
                { id: 'bc-tr-rem1', label: 'Remarks', type: FieldType.TEXTAREA, value: '• Evangelism budget slightly exceeded due to tent hire.\n• Some members pledged support for the new church building fund next quarter.' },
            ]
        },
        {
            id: 'bc-clerk-report',
            title: '17. Church Clerk Report',
            fields: [
                { id: 'cc-sub-1', type: FieldType.SUBHEADER, label: "1. Membership Record", value: '', isTable: true, columns: ['Category', 'Male', 'Female', 'Total'] },
                { id: 'bc-cc-mem1', label: 'Membership at Beginning', type: FieldType.NUMBER, value: 120, notes: '135,255' },
                { id: 'bc-cc-mem2', label: 'Baptisms', type: FieldType.NUMBER, value: 8, notes: '12,20' },
                { id: 'bc-cc-mem3', label: 'Professions of Faith', type: FieldType.NUMBER, value: 2, notes: '3,5' },
                { id: 'bc-cc-mem4', label: 'Letters In (Transfers Received)', type: FieldType.NUMBER, value: 4, notes: '5,9' },
                { id: 'bc-cc-mem5', label: 'Letters Out (Transfers Granted)', type: FieldType.NUMBER, value: 3, notes: '2,5' },
                { id: 'bc-cc-mem6', label: 'Deaths', type: FieldType.NUMBER, value: 1, notes: '2,3' },
                { id: 'bc-cc-mem7', label: 'Dropped/Disfellowshipped', type: FieldType.NUMBER, value: 2, notes: '1,3' },
                { id: 'bc-cc-mem8', label: 'Restored', type: FieldType.NUMBER, value: 1, notes: '0,1' },
                { id: 'bc-cc-mem9', label: 'Net Change', type: FieldType.TEXT, value: '+9', notes: '+15,+24' },
                { id: 'bc-cc-mem10', label: 'Membership at End of Quarter', type: FieldType.NUMBER, value: 129, notes: '150,279' },

                { id: 'cc-sub-2', type: FieldType.SUBHEADER, label: "2. Attendance Report", value: '', isTable: true, columns: ['Item', 'Average Attendance'] },
                { id: 'bc-cc-att1', label: 'Divine Service', type: FieldType.NUMBER, value: 220 },
                { id: 'bc-cc-att2', label: 'Sabbath School', type: FieldType.NUMBER, value: 180 },
                { id: 'bc-cc-att3', label: 'Prayer Meeting', type: FieldType.NUMBER, value: 95 },
                { id: 'bc-cc-att4', label: 'Communion Service', type: FieldType.NUMBER, value: 230 },

                { id: 'cc-sub-3', type: FieldType.SUBHEADER, label: "3. Evangelism & Mission Involvement", value: '', isTable: true, columns: ['Activity', 'Number'] },
                { id: 'bc-cc-evan1', label: 'Evangelistic Meetings Conducted', type: FieldType.NUMBER, value: 2 },
                { id: 'bc-cc-evan2', label: 'Number of Baptisms (Verification)', type: FieldType.NUMBER, value: 20 },
                { id: 'bc-cc-evan3', label: 'Missionary Contacts/Visits', type: FieldType.NUMBER, value: 65 },
                { id: 'bc-cc-evan4', label: 'Bible Studies in Progress', type: FieldType.NUMBER, value: 18 },

                { id: 'cc-sub-4', type: FieldType.SUBHEADER, label: "4. Departmental Reports Submitted", value: '' },
                { id: 'bc-cc-dr1', label: 'Sabbath School', type: FieldType.TEXT, value: 'Submitted' },
                { id: 'bc-cc-dr2', label: 'Personal Ministries', type: FieldType.TEXT, value: 'Submitted' },
                { id: 'bc-cc-dr3', label: 'Youth / Pathfinder / Adventurer', type: FieldType.TEXT, value: 'Submitted' },
                { id: 'bc-cc-dr4', label: 'Dorcas / Community Services', type: FieldType.TEXT, value: 'Submitted' },
                { id: 'bc-cc-dr5', label: "Children's Ministries", type: FieldType.TEXT, value: 'Submitted' },
                { id: 'bc-cc-dr6', label: 'Family Life (not submitted)', type: FieldType.TEXT, value: 'Not Submitted' },
                { id: 'bc-cc-dr7', label: 'Health Ministries', type: FieldType.TEXT, value: 'Submitted' },
                
                { id: 'cc-sub-5', type: FieldType.SUBHEADER, label: "5. Remarks/Comments", value: '' },
                { id: 'bc-cc-rem1', label: 'Remarks', type: FieldType.TEXTAREA, value: "• Youth Department very active this quarter with community outreach.\n• Evangelism program brought 20 baptisms – mostly youth and young families.\n• Family Life department report pending due to leadership change." },
            ]
        },
        {
            id: 'bc-s29-leaders',
            title: '18. Main Report Signatures',
            fields: [
                { id: 'bc-lead-elder', label: 'Elder', type: FieldType.TEXT, value: 'James Smith' },
                { id: 'bc-lead-elder-contact', label: 'Contact', type: FieldType.TEXT, value: '123-456-7890' },
                { id: 'bc-lead-submitter', label: 'Report Submitted By', type: FieldType.TEXT, value: 'John Doe' },
                { id: 'bc-lead-submitter-contact', label: 'Contact', type: FieldType.TEXT, value: '098-765-4321' },
            ]
        },
        {
            id: 'bc-s30-other-leaders',
            title: "19. Other Leaders (Indicate Name and Position)",
            isTable: true,
            columns: ['Name', 'Position', 'Contact'],
            fields: [
                { id: 'bc-ol-leader1', label: 'Jane Miller', type: FieldType.TEXT, value: 'Sabbath School Leader', notes: '111-222-3333' },
                { id: 'bc-ol-leader2', label: 'Mark Brown', type: FieldType.TEXT, value: 'Youth Leader', notes: '444-555-6666' },
            ]
        },
    ],
};
