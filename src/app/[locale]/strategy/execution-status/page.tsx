import React from 'react';

import ExecutionStatus from '@/components/PageSections/StrategySection/ExecutionStatus/ExecutionStatus';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('strategyExecutionStatus');
}
export default function Page() {
  return <ExecutionStatus />;
}
