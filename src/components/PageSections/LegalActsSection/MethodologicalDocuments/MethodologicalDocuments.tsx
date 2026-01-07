import React from 'react';

import GeneralLegalActsInner from '@/components/Features/LegalActsComponents/GeneralLegalActsInner/GeneralLegalActsInner';
import { GeneralLegalActInnerProps } from '@/components/Features/LegalActsComponents/GeneralLegalActsInner/models';

const MethodologicalDocuments: React.FC<GeneralLegalActInnerProps> = ({
  dataInner,
  breadcrumbItems,
  title,
}) => {
  return (
    <GeneralLegalActsInner dataInner={dataInner} breadcrumbItems={breadcrumbItems} title={title} />
  );
};

export default MethodologicalDocuments;
