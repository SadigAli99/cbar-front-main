import { ApplyContactInterface } from '@/components/Features/ConsumerRightsComponents/ApplyContactUs/models';
import { ApplyFeedbackInterface } from '@/components/Features/ConsumerRightsComponents/ApplyFeedback/models';
import { ProposalsInterface } from '@/components/Features/ConsumerRightsComponents/Proposals/models';
import { ReceptionCitizensInterface } from '@/components/Features/ConsumerRightsComponents/ReceptionCitizens/models';
import { ReviewApplicationInterface } from '@/components/Features/ConsumerRightsComponents/ReviewApplications/models';
import { TerritorialOfficeInterface } from '@/components/Features/ConsumerRightsComponents/TerritorialOffices/models';

export interface ApplyCBInterface {
  reviewApplications: ReviewApplicationInterface[];
  receptionCitizens: ReceptionCitizensInterface[];
  contactUs: ApplyContactInterface[];
  feedback: ApplyFeedbackInterface;
  proposals: ProposalsInterface;
  territorialOffices: TerritorialOfficeInterface[];
}
