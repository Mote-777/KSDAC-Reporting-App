import { branchChurchReportTemplate } from './branchChurchReport';
import { eldersReportTemplate } from './eldersReport';
import { personalMinistriesReportTemplate } from './personalMinistriesReport';
import { possibilityMinistriesReportTemplate } from './possibilityMinistriesReport';
import { childrensMinistriesReportTemplate } from './childrensMinistriesReport';
import { communicationDepartmentReportTemplate } from './communicationDepartmentReport';
import { educationDepartmentReportTemplate } from './educationDepartmentReport';
import { familyMinistriesReportTemplate } from './familyMinistriesReport';
import { healthMinistriesReportTemplate } from './healthMinistriesReport';
import { musicDepartmentReportTemplate } from './musicDepartmentReport';
import { parlReportTemplate } from './parlReport';
import { sabbathSchoolReportTemplate } from './sabbathSchoolReport';
import { adventistMenReportTemplate } from './adventistMenReport';
import { bibleSchoolCoordinatorReportTemplate } from './bibleSchoolCoordinatorReport';
import { acsDorcasReportTemplate } from './acsDorcasReport';
import { sopReportTemplate } from './sopReport';
import { stewardshipDepartmentReportTemplate } from './stewardshipDepartmentReport';
import { womensMinistriesReportTemplate } from './womensMinistriesReport';
import { aymYoungAdultsReportTemplate } from './aymYoungAdultsReport';
import { pcmReportTemplate } from './pcmReport';
import { ambassadorMinistryReportTemplate } from './ambassadorMinistryReport';
import { pathfinderClubReportTemplate } from './pathfinderClubReport';
import { adventurerClubReportTemplate } from './adventurerClubReport';
import { deaconsReportTemplate } from './deaconsReport';
import { deaconessesReportTemplate } from './deaconessesReport';
import { treasuryReportTemplate } from './treasuryReport';
import { churchClerkReportTemplate } from './churchClerkReport';
import { smallGroupReportTemplate } from './smallGroupReport';
import { interestCoordinatorReportTemplate } from './interestCoordinatorReport';
import { Template } from '../types';

const allTemplates: Template[] = [
    branchChurchReportTemplate,
    eldersReportTemplate,
    personalMinistriesReportTemplate,
    possibilityMinistriesReportTemplate,
    childrensMinistriesReportTemplate,
    communicationDepartmentReportTemplate,
    educationDepartmentReportTemplate,
    familyMinistriesReportTemplate,
    healthMinistriesReportTemplate,
    musicDepartmentReportTemplate,
    parlReportTemplate,
    sabbathSchoolReportTemplate,
    adventistMenReportTemplate,
    bibleSchoolCoordinatorReportTemplate,
    acsDorcasReportTemplate,
    sopReportTemplate,
    stewardshipDepartmentReportTemplate,
    womensMinistriesReportTemplate,
    aymYoungAdultsReportTemplate,
    pcmReportTemplate,
    ambassadorMinistryReportTemplate,
    pathfinderClubReportTemplate,
    adventurerClubReportTemplate,
    deaconsReportTemplate,
    deaconessesReportTemplate,
    treasuryReportTemplate,
    churchClerkReportTemplate,
    smallGroupReportTemplate,
    interestCoordinatorReportTemplate,
];

// Sort templates alphabetically by name
allTemplates.sort((a, b) => a.name.localeCompare(b.name));

export const TEMPLATES: Template[] = allTemplates;