import { Template, FieldType } from '../types';

export const personalMinistriesReportTemplate: Template = {
    id: 'personal-ministries-report',
    name: 'Personal Ministries Quarterly Report',
    description: 'A detailed report for the Personal Ministries department.',
    sections: [
       {
        id: 'pm-s1-header',
        title: "Personal Ministries Quarterly Report",
        fields: [
          { id: 'pm-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Grace Seventh-day Adventist Church' },
          { id: 'pm-f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q1' },
          { id: 'pm-f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
        ]
      },
      {
        id: 'pm-s2-general-info',
        title: '1. General Information',
        isTable: true,
        columns: ['Item', 'Details'],
        fields: [
            { id: 'pm-gi1', label: 'Church Name', type: FieldType.TEXT, value: 'Grace SDA Church' },
            { id: 'pm-gi2', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Central Valley Conference' },
            { id: 'pm-gi3', label: 'Personal Ministries Leader', type: FieldType.TEXT, value: 'Sis. Lydia Nkrumah' },
            { id: 'pm-gi4', label: 'Assistant/Secretary', type: FieldType.TEXT, value: 'Bro. Daniel Owusu' },
            { id: 'pm-gi5', label: 'Date Submitted', type: FieldType.DATE, value: '2025-04-08' },
        ],
      },
      {
          id: 'pm-s3-evangelism',
          title: '2. Core Evangelism & Outreach',
          isTable: true,
          columns: ['Activity', 'Number/Details'],
          fields: [
              { id: 'pm-ceo1', label: 'Bible Studies Given', type: FieldType.TEXT, value: '35 (23 completed, 12 ongoing)' },
              { id: 'pm-ceo1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
              { id: 'pm-ceo2', label: 'Missionary Contacts Made', type: FieldType.NUMBER, value: 420 },
              { id: 'pm-ceo3', label: 'Baptisms/Professions of Faith Resulting', type: FieldType.TEXT, value: '6 baptisms, 3 professions' },
              { id: 'pm-ceo3-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
              { id: 'pm-ceo4', label: 'Tracts/Books Distributed', type: FieldType.TEXT, value: '1,200 tracts, 150 books' },
              { id: 'pm-ceo4-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
              { id: 'pm-ceo5', label: 'Evangelistic Meetings/Crusades Held', type: FieldType.TEXT, value: '1-week revival (March)' },
              { id: 'pm-ceo5-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
              { id: 'pm-ceo6', label: 'Interest Coordinator Follow-ups', type: FieldType.TEXT, value: '38 interests followed up' },
          ]
      },
      {
          id: 'pm-s4-subdivisions',
          title: '3. Departmental Subdivisions Activity Report',
          fields: [
              { id: 'pm-dsa1', label: 'A. Bible Study Ministry / Lay Instructors', type: FieldType.TEXTAREA, value: 'Active Instructors: 5\nNew Studies: 18\nCompletions: 23\nChallenges: 2 instructors need transportation support.' },
              { id: 'pm-dsa1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
              { id: 'pm-dsa2', label: 'B. Small Groups / Cell Ministry', type: FieldType.TEXTAREA, value: 'Active Groups: 4 (weekly)\nAvg Attendance: 8-12 per group\nDiscipleship Focus: "Steps to Christ" series\nNew Members Integrated: 4' },
              { id: 'pm-dsa2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
              { id: 'pm-dsa3', label: 'C. Literature Evangelism / Missionary Volunteers', type: FieldType.TEXTAREA, value: 'Members Involved: 17\nTracts Distributed: 1,200\nBooks Shared: 150 ("The Great Controversy", "Hope Beyond Tomorrow")\nResponse: 19 people requested Bible studies' },
              { id: 'pm-dsa3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
              { id: 'pm-dsa4', label: 'D. Community Services / Dorcas', type: FieldType.TEXTAREA, value: 'Projects: Clothing and food donation drive\nServed: 35 families\nPartnerships: Local clinic & 2 schools\nEmergency Aid: Assisted 3 members in crisis' },
              { id: 'pm-dsa4-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
              { id: 'pm-dsa5', label: 'E. Adventist Men', type: FieldType.TEXTAREA, value: 'Projects: Assisted in widow home repair project\nEvangelism: Led 1 men\'s prayer breakfast\nParticipants: 12 men actively involved' },
              { id: 'pm-dsa5-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
              { id: 'pm-dsa6', label: 'F. Spirit of Prophecy Promotion', type: FieldType.TEXTAREA, value: 'Books Shared: 40 SOP books\nReading Plan: Desire of Ages weekly discussion (in 2 groups)\nEngagement: 28 members joined the plan' },
              { id: 'pm-dsa6-photos', label: 'Photos', type: FieldType.PHOTOS, value: [] },
          ]
      },
      {
          id: 'pm-s5-training',
          title: '4. Training & Member Involvement',
          isTable: true,
          columns: ['Activity', 'Details/Numbers'],
          fields: [
              { id: 'pm-tmi1', label: 'Training Seminars Held', type: FieldType.TEXT, value: 'Lay Bible Instructor Training (Feb 15)' },
              { id: 'pm-tmi1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
              { id: 'pm-tmi2', label: 'Members Trained', type: FieldType.NUMBER, value: 25 },
              { id: 'pm-tmi3', label: 'Outreach Participation Rate', type: FieldType.TEXT, value: '~60% of active members' },
              { id: 'pm-tmi4', label: 'Special Days Observed', type: FieldType.TEXT, value: 'Global Youth Day (Mar 16), Lay Evangelism Day' },
              { id: 'pm-tmi4-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
          ]
      },
      {
          id: 'pm-s6-financial',
          title: '5. Financial Accountability (K)',
          isTable: true,
          columns: ['Item', 'Collected', 'Used', 'Balance', 'Notes'],
          fields: [
              { id: 'pm-fin1', label: 'Personal Ministries Offerings', type: FieldType.NUMBER, value: 3200, notes: '2800,400,Tracts, Bibles, transport' },
              { id: 'pm-fin2', label: 'Evangelism Fund', type: FieldType.NUMBER, value: 5000, notes: '4700,300,Crusade in March' },
              { id: 'pm-fin3', label: 'Community Services Fund', type: FieldType.NUMBER, value: 2500, notes: '2200,300,Food & clothing distribution' },
              { id: 'pm-fin4', label: 'Special Donations', type: FieldType.NUMBER, value: 1200, notes: '1000,200,SOP & Great Controversy distribution' },
              { id: 'pm-fin-total', label: 'Total', type: FieldType.NUMBER, value: 11900, notes: '10700,1200,' },
          ]
      },
      {
          id: 'pm-s7-challenges',
          title: '6. Challenges & Needs',
          fields: [
              { id: 'pm-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Limited supply of Bible study guides' },
              { id: 'pm-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Lack of transport support for visitation' },
              { id: 'pm-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Few trained male leaders in literature evangelism' },
          ]
      },
      {
          id: 'pm-s8-plans',
          title: '7. Plans for Next Quarter',
          fields: [
              { id: 'pm-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Evangelistic Crusade in June' },
              { id: 'pm-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Open 2 new small groups in the east district' },
              { id: 'pm-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Print/distribute 2,000 more tracts' },
              { id: 'pm-p4', label: 'Plan 4', type: FieldType.TEXTAREA, value: 'Train 10 new literature evangelists' },
          ]
      },
       {
        id: 'pm-s9-footer',
        title: 'Signatories',
        fields: [
          { id: 'pm-f4-prepared', label: 'Prepared by', type: FieldType.TEXT, value: 'Lydia Nkrumah' },
          { id: 'pm-f5-prep-date', label: 'Date', type: FieldType.DATE, value: '2025-04-08' },
          { id: 'pm-f6-secretary', label: 'Clerk/Secretary (if applicable)', type: FieldType.TEXT, value: 'Daniel Owusu' },
          { id: 'pm-f7-sec-date', label: 'Date', type: FieldType.DATE, value: '2025-04-07' },
        ]
      }
    ]
};