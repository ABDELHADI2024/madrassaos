import { createSupabaseServerClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { manageSaasLifecycle } from './ph4-actions';
import { redirect } from 'next/navigation';
import { PLATFORM_SWITCHES } from '@sms-pro/types';
import { formatMoneyCents } from '@sms-pro/ui';
import { computePlatformKpis, filterAndPaginateSchools } from '@/lib/platform-utils';
import {
   createPlatformSchool,
   togglePlatformSchoolStatus,
   updateSchoolEnabledModules,
   createSaasSubscription,
   recordSaasPayment,
   updateProspectStage,
   updateSaasProspectDetails,
   createSaasProspect,
   activatePlatformSchool,
   prepareOwnerInvitation,
   sendOwnerInvitation,
   revokeOwnerInvitation,
   createCommercialAgreement,
   validateCommercialAgreement,
   convertProspectToSchool,
   createSchoolGroup,
   assignSchoolToGroup,
   updateSupportTicketStatus,
} from './actions';