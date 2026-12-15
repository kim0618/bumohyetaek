import type { ContentItem } from '@/types/content';

import dementiaCareCenter from './dementia-care-center';
import homeVisitingCare from './home-visiting-care';
import healthInsuranceLimit from './health-insurance-limit';
import seniorHearingAid from './senior-hearing-aid';
import seniorFallPrevention from './senior-fall-prevention';
import seniorDiabetesManagement from './senior-diabetes-management';
import hospicePalliativeCare from './hospice-palliative-care';
import rehabilitationInsurance from './rehabilitation-insurance';
import seniorKneeSurgery from './senior-knee-surgery';
import caregiverCertification from './caregiver-certification';
import seniorAssistiveDevice from './senior-assistive-device';
import seniorPneumoniaPrevention from './senior-pneumonia-prevention';
import criticalIllnessCopayReduction from './critical-illness-copay-reduction';
import dementiaFamilyActionPlan from './dementia-family-action-plan';
import seniorCheckupSurgeryGuide from './senior-checkup-surgery-guide';
import seniorChronicDiseaseGuide from './senior-chronic-disease-guide';
import seniorEmergencyHealthGuide from './senior-emergency-health-guide';
import parentCarePreparationGuide from './parent-care-preparation-guide';
import shingles from './shingles-vaccine-local-government-support';
import nursingHospitalMonthlyCost from './nursing-hospital-monthly-cost-guide';
import nursingCareIntegratedWard from './nursing-care-integrated-ward-guide';

export const healthCareArticles: ContentItem[] = [
  dementiaCareCenter,
  homeVisitingCare,
  healthInsuranceLimit,
  seniorHearingAid,
  seniorFallPrevention,
  seniorDiabetesManagement,
  hospicePalliativeCare,
  rehabilitationInsurance,
  seniorKneeSurgery,
  caregiverCertification,
  seniorAssistiveDevice,
  seniorPneumoniaPrevention,
  criticalIllnessCopayReduction,
  dementiaFamilyActionPlan,
  seniorCheckupSurgeryGuide,
  seniorChronicDiseaseGuide,
  seniorEmergencyHealthGuide,
  parentCarePreparationGuide,
  shingles,
  nursingHospitalMonthlyCost,
  nursingCareIntegratedWard,
];
