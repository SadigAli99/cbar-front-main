'use client';

import React from 'react';
import { Breadcrumb } from 'antd';
import type { ItemType } from 'antd/es/breadcrumb/Breadcrumb';

const BreadcrumbWrapper: React.FC<{ menu: ItemType[] }> = ({ menu }) => {
  return <Breadcrumb items={menu} />;
};

export default BreadcrumbWrapper;
