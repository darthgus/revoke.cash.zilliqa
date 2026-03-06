import Divider from 'components/common/Divider';
import Href from 'components/common/Href';
import ColorThemeSelect from 'components/footer/ColorThemeSelect';
import { DISCORD_URL, DONATION_ADDRESS, GITHUB_URL, TWITTER_URL } from 'lib/constants';
import { shortenAddress } from 'lib/utils/formatting';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import LanguageSelect from './LanguageSelect';

const Footer = () => {
  const t = useTranslations();

  return (
    <footer className="bg-black dark:bg-zinc-900 mt-24">
      <h2 className="sr-only">Footer</h2>

      <div className="mx-auto max-w-7xl px-8">
        <div className="my-16 flex flex-col md:flex-row items-center gap-4 justify-between">
          <div className="flex flex-col gap-px text-center md:text-left">
            <div className="leading-5 text-zinc-100 dark:text-zinc-100">&copy; 2025 Revoke.cash</div>
            <ul className="flex justify-center md:justify-start items-center gap-1">
              <FooterLink href="/acknowledgements">{t('common.footer.acknowledgements')}</FooterLink>
              <span className="text-zinc-400 dark:text-zinc-400 visited:text-zinc-400">•</span>
              <FooterLink href="/privacy-policy">{t('common.footer.privacy')}</FooterLink>
              <span className="text-zinc-400 dark:text-zinc-400 visited:text-zinc-400">•</span>
              <FooterLink href="/terms">{t('common.footer.terms')}</FooterLink>
            </ul>
            <div className="flex justify-center md:justify-start items-center gap-1 text-zinc-400 dark:text-zinc-400 visited:text-zinc-400 text-sm">
              {t('common.footer.donations')}:
              <FooterLink href={`https://etherscan.io/address/${DONATION_ADDRESS}`} external>
                {shortenAddress(DONATION_ADDRESS)}
              </FooterLink>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <LanguageSelect />
            <ColorThemeSelect />
          </div>
        </div>
      </div>
    </footer>
  );
};

interface FooterSectionProps {
  heading: string;
  children: ReactNode;
}

const FooterSection = ({ heading, children }: FooterSectionProps) => {
  return (
    <div className="mt-8 flex flex-col gap-4">
      <h3 className="text-sm font-semibold leading-6 text-zinc-100">{heading}</h3>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
};

interface FooterLinkProps {
  href: string;
  children: ReactNode;
  router?: boolean;
  external?: boolean;
}

const FooterLink = ({ href, children, router, external }: FooterLinkProps) => {
  return (
    <li key={href} className="list-none">
      <Href
        href={href}
        underline="hover"
        className="text-sm text-zinc-400 dark:text-zinc-400 visited:text-zinc-400"
        router={router}
        external={external}
      >
        {children}
      </Href>
    </li>
  );
};

export default Footer;
