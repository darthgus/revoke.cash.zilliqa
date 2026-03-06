'use client';

import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import AddressNavigationTab from './AddressNavigationTab';

const AddressNavigation = () => {
  const { addressOrName } = useParams() as { addressOrName: string };
  const t = useTranslations();

  const basePath = `/address/${addressOrName}`;
  const historyPath = `${basePath}/history`;

  return (
    <div className="flex overflow-x-scroll scrollbar-hide overflow-y-hidden w-full">
      <nav className="flex gap-4">
        <AddressNavigationTab name={t('address.navigation.allowances')} href={basePath} />
        <AddressNavigationTab name={t('address.navigation.history')} href={historyPath} />
      </nav>
    </div>
  );
};

export default AddressNavigation;
