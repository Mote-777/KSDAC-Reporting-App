import { Template, FieldType } from '../types';

export const possibilityMinistriesReportTemplate: Template = {
    id: 'possibility-ministries-report',
    name: 'Adventist Possibility Ministries Quarterly Report',
    description: 'A specialized report for Adventist Possibility Ministries.',
    sections: [
        {
            id: 'apm-s1-header',
            title: "Adventist Possibility Ministries Quarterly Report",
            fields: [
              { id: 'apm-f1-church-name', label: 'Church Name', type: FieldType.TEXT, value: 'Grace Seventh-day Adventist Church' },
              { id: 'apm-f2-quarter', label: 'Quarter', type: FieldType.TEXT, value: 'Q1 (Jan-Mar)' },
              { id: 'apm-f3-year', label: 'Year', type: FieldType.NUMBER, value: 2025 },
              { id: 'apm-f4-mission', label: 'Mission/Conference', type: FieldType.TEXT, value: 'Morobe Mission' },
            ]
        },
        {
            id: 'apm-s2-general-info',
            title: '1. General Information',
            isTable: true,
            columns: ['Item', 'Details'],
            fields: [
                { id: 'apm-gi1', label: 'APM Leader', type: FieldType.TEXT, value: 'Sister Eunice Mensah' },
                { id: 'apm-gi2', label: 'Assistant/Secretary', type: FieldType.TEXT, value: 'Brother Kwaku Addai' },
                { id: 'apm-gi3', label: 'Committee Members', type: FieldType.NUMBER, value: 4 },
                { id: 'apm-gi4', label: 'Date Submitted', type: FieldType.DATE, value: '2025-04-08' },
            ],
        },
        {
            id: 'apm-s3-ministry-areas',
            title: '2. Core Ministry Areas & Activities',
            isTable: true,
            columns: ['Area of Ministry', 'Activities Conducted', 'Number/Details'],
            fields: [
                { id: 'apm-cma1', label: 'Ministry to the Blind/Visually Impaired', type: FieldType.TEXT, value: 'Supplied Braille hymnals and audio Bible recordings', notes: '3 members supported' },
                { id: 'apm-cma1-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'apm-cma2', label: 'Ministry to the Deaf/Hearing Impaired', type: FieldType.TEXT, value: 'Interpreter provided during Divine Service', notes: 'Average 2 members weekly' },
                { id: 'apm-cma2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'apm-cma3', label: 'Ministry to the Physically Challenged', type: FieldType.TEXT, value: 'Transportation assistance to church', notes: '2 members supported' },
                { id: 'apm-cma3-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'apm-cma4', label: 'Ministry to Orphans & Vulnerable Children', type: FieldType.TEXT, value: 'School supplies distributed', notes: '12 children' },
                { id: 'apm-cma4-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'apm-cma5', label: 'Ministry to Widows/Widowers & Single Parents', type: FieldType.TEXT, value: 'Monthly fellowship & prayer support', notes: '15 widows attended' },
                { id: 'apm-cma5-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'apm-cma6', label: 'Ministry to the Elderly', type: FieldType.TEXT, value: 'Home visitation with food packages', notes: '9 elderly visited' },
                { id: 'apm-cma6-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'apm-cma7', label: 'Awareness/Sensitization Programs', type: FieldType.TEXT, value: 'Disability Awareness Sabbath in March', notes: 'Whole church participation' },
                { id: 'apm-cma7-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
            ],
        },
        {
            id: 'apm-s4-participation',
            title: '3. Participation & Support',
            fields: [
                { id: 'apm-ps1', label: 'Volunteers Involved', type: FieldType.NUMBER, value: 14 },
                { id: 'apm-ps2', label: 'Training Conducted', type: FieldType.TEXTAREA, value: '1 (on inclusive ministry)' },
                { id: 'apm-ps2-photos', label: 'Photos', type: FieldType.PHOTOS, value: []},
                { id: 'apm-ps3', label: 'Families/Individuals Assisted', type: FieldType.NUMBER, value: 40 },
            ]
        },
        {
            id: 'apm-s5-financial',
            title: '4. Financial Accountability (K)',
            isTable: true,
            columns: ['Item', 'Collected', 'Used', 'Balance', 'Notes'],
            fields: [
                { id: 'apm-fin1', label: 'APM Offerings', type: FieldType.NUMBER, value: 1500, notes: '1200,300,Food packages, transport' },
                { id: 'apm-fin2', label: 'Welfare/Support Funds', type: FieldType.NUMBER, value: 2000, notes: '1800,200,School supplies for orphans' },
                { id: 'apm-fin3', label: 'Special Donations', type: FieldType.NUMBER, value: 500, notes: '400,100,Audio Bibles' },
                { id: 'apm-fin-total', label: 'Total', type: FieldType.NUMBER, value: 4000, notes: '3400,600,' },
            ]
        },
        {
            id: 'apm-s6-challenges',
            title: '5. Challenges & Needs',
            fields: [
                { id: 'apm-cn1', label: 'Challenge/Need 1', type: FieldType.TEXTAREA, value: 'Lack of permanent sign language interpreter.' },
                { id: 'apm-cn2', label: 'Challenge/Need 2', type: FieldType.TEXTAREA, value: 'High demand for welfare support exceeding funds.' },
                { id: 'apm-cn3', label: 'Challenge/Need 3', type: FieldType.TEXTAREA, value: 'Some elderly members isolated in rural areas.' },
            ]
        },
        {
            id: 'apm-s7-plans',
            title: '6. Plans for Next Quarter',
            fields: [
                { id: 'apm-p1', label: 'Plan 1', type: FieldType.TEXTAREA, value: 'Launch training for youth in sign language.' },
                { id: 'apm-p2', label: 'Plan 2', type: FieldType.TEXTAREA, value: 'Start quarterly fellowship for the elderly.' },
                { id: 'apm-p3', label: 'Plan 3', type: FieldType.TEXTAREA, value: 'Fundraise for mobility aids (wheelchairs, walking sticks).' },
            ]
        },
         {
            id: 'apm-s8-footer',
            title: 'Signatories',
            fields: [
              { id: 'apm-f5-prepared', label: 'Prepared by', type: FieldType.TEXT, value: 'Eunice Mensah' },
              { id: 'apm-f6-prep-date', label: 'Date', type: FieldType.DATE, value: '2025-04-08' },
              { id: 'apm-f7-secretary', label: 'Secretary (if applicable)', type: FieldType.TEXT, value: 'Kwaku Addai' },
              { id: 'apm-f8-sec-date', label: 'Date', type: FieldType.DATE, value: '2025-04-08' },
            ]
        }
    ]
};