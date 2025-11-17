import { Template, FieldType } from '../types';

export const eldersReportTemplate: Template = {
    id: 'elders-report',
    name: "Elders' Department Quarterly Report",
    description: "A comprehensive report for the Elders' Department.",
    sections: [
      {
        id: 's1-header',
        title: "Elders' Department Quarterly Report",
        fields: [
          { id: 'f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Grace Seventh-day Adventist Church' },
          { id: 'f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q1 (Jan-Mar)' },
          { id: 'f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
        ]
      },
      {
        id: 's2-general-info',
        title: '1. General Information',
        isTable: true,
        columns: ['Item', 'Details'],
        fields: [
          { id: 'gi1', label: 'Church Name', type: FieldType.TEXT, value: 'Grace SDA Church' },
          { id: 'gi2', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Central Valley Conference' },
          { id: 'gi3', label: 'Head Elder', type: FieldType.TEXT, value: 'Elder Walter Amankwah' },
          { id: 'gi4', label: 'Number of Serving Elders', type: FieldType.NUMBER, value: 5 },
          { id: 'gi5', label: 'Date Submitted', type: FieldType.DATE, value: '2025-03-08' },
        ],
      },
      {
        id: 's3-worship-leadership',
        title: '2. Worship & Service Leadership',
        isTable: true,
        columns: ['Activity', 'Number Conducted', 'Notes'],
        fields: [
          { id: 'wsl1', label: 'Sabbath Worship Services Led by Elders', type: FieldType.NUMBER, value: 8, notes: 'Covered when pastor traveled' },
          { id: 'wsl1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
          { id: 'wsl2', label: 'Communion Services Assisted/Conducted', type: FieldType.NUMBER, value: 1, notes: 'Assisted pastor in March' },
          { id: 'wsl2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
          { id: 'wsl3', label: 'Midweek Prayer Meetings Led', type: FieldType.NUMBER, value: 10, notes: 'Rotated among elders' },
          { id: 'wsl3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
          { id: 'wsl4', label: 'Funerals, Weddings, Special Services', type: FieldType.NUMBER, value: 3, notes: '3 funerals, 1 wedding' },
          { id: 'wsl4-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
        ],
      },
      {
        id: 's4-pastoral-care',
        title: '3. Pastoral Care & Visitation',
        isTable: true,
        columns: ['Activity', 'Number/Details'],
        fields: [
          { id: 'pcv1', label: 'Home Visits', type: FieldType.TEXT, value: '22 families visited' },
          { id: 'pcv1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
          { id: 'pcv2', label: 'Hospital/Prison Visits', type: FieldType.TEXT, value: '7 (hospital only)' },
          { id: 'pcv2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
          { id: 'pcv3', label: 'Member Counselling/Prayer Sessions', type: FieldType.TEXT, value: '6 sessions' },
          { id: 'pcv3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
          { id: 'pcv4', label: 'Bible Studies Conducted', type: FieldType.TEXT, value: '12 ongoing' },
          { id: 'pcv4-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
        ],
      },
      {
        id: 's5-leadership-support',
        title: '4. Leadership & Support',
        isTable: true,
        columns: ['Activity', 'Details'],
        fields: [
          { id: 'ls1', label: 'Elders\' Meetings Held', type: FieldType.TEXT, value: '3 (monthly)' },
          { id: 'ls1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
          { id: 'ls2', label: 'Training/Workshops Attended', type: FieldType.TEXT, value: 'District Elders\' Seminar (Feb 15)' },
          { id: 'ls2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
          { id: 'ls3', label: 'Mentoring of Youth Leaders', type: FieldType.TEXT, value: '2 AY leaders being groomed' },
          { id: 'ls3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
          { id: 'ls4', label: 'Support to Other Church Departments', type: FieldType.TEXT, value: 'Helped Sabbath School Rally' },
          { id: 'ls4-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
        ],
      },
       {
        id: 's6-financial',
        title: '5. Financial Accountability (K)',
        isTable: true,
        columns: ['Item', 'Approved Budget (K)', 'Actual Expenditure (K)', 'Balance (K)', 'Notes'],
        fields: [
          { id: 'fin1', label: "Elders' Meetings & Retreats", type: FieldType.NUMBER, value: 2000, notes: "1650,350,Food & transport for 3 meetings" },
          { id: 'fin2', label: 'Visitation & Pastoral Care', type: FieldType.NUMBER, value: 1500, notes: "1200,300,Fuel & welfare packages" },
          { id: 'fin3', label: 'Training & Workshops', type: FieldType.NUMBER, value: 1000, notes: "900,100,3 elders attended seminar" },
          { id: 'fin4', label: 'Evangelism/Support Programs', type: FieldType.NUMBER, value: 2500, notes: "2300,200,Supported Pathfinder Sabbath" },
          { id: 'fin5', label: 'Other (Emergency Support)', type: FieldType.NUMBER, value: 800, notes: "750,50,Assisted bereaved family" },
          { id: 'fin-total', label: 'Total', type: FieldType.NUMBER, value: 7800, notes: "6800,1000," },
        ],
      },
      {
        id: 's7-challenges',
        title: '6. Challenges & Needs',
        fields: [
          { id: 'cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Transport challenges for rural visitation.' },
          { id: 'cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'Limited funds for welfare/visitation packages.' },
          { id: 'cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Some elders balancing work with ministry duties.' },
        ],
      },
      {
        id: 's8-plans',
        title: '7. Plans for Next Quarter',
        fields: [
          { id: 'p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Organize a Family Week of Prayer (May).' },
          { id: 'p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Joint visitations with Deacons/Deaconesses.' },
          { id: 'p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Elders\' Spiritual Retreat (June).' },
        ],
      },
      {
        id: 's9-footer',
        title: 'Signatories',
        fields: [
          { id: 'f4-prepared', label: 'Prepared by', type: FieldType.TEXT, value: 'Elder Joseph Amankwah' },
          { id: 'f5-prep-date', label: 'Date', type: FieldType.DATE, value: '2025-04-06' },
          { id: 'f6-secretary', label: 'Clerk/Secretary (if applicable)', type: FieldType.TEXT, value: 'Elder Mary Kusi' },
          { id: 'f7-sec-date', label: 'Date', type: FieldType.DATE, value: '2025-04-06' },
        ]
      }
    ],
};