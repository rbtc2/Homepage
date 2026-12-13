import Link from 'next/link';
import { getSiteFooterSettings } from '@/lib/site-settings';
import { EN_OFFICE_ADDRESS, FOOTER_UI, homeHref } from '@/lib/i18n';

export default async function Footer({ locale = 'ko' }) {
  const { officeAddress, representativeName, mainPhone, faxNumber } = await getSiteFooterSettings();
  const ui = FOOTER_UI[locale] ?? FOOTER_UI.ko;
  const address = locale === 'en' ? EN_OFFICE_ADDRESS : officeAddress;

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        <Link href={homeHref(locale)} className="footer__brand" aria-label={ui.homeAria}>
          <img
            className="footer__logo"
            src="/images/ci-logo.svg"
            width="329"
            height="51"
            alt=""
            decoding="async"
          />
        </Link>
        <div className="footer__meta">
          <div className="footer__sns">
            <span className="footer__sns-label">SNS LINK</span>
            <div className="footer__sns-icons" aria-label={ui.snsGroup}>
              <a
                className="footer__sns-icon"
                href="https://www.instagram.com/worldrights_official?igsh=MTJjcDFlN2Z2Z3Voeg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ui.instagramAria}
              >
                <img
                  className="footer__sns-img"
                  src="/images/instagram.svg"
                  width="18"
                  height="18"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <a
                className="footer__sns-icon"
                href="https://www.facebook.com/worldrightsofficial"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ui.facebookAria}
              >
                <img
                  className="footer__sns-img"
                  src="/images/facebook.svg"
                  width="18"
                  height="18"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
          </div>
          <p className="footer__line">
            {ui.office} {address}
          </p>
          <p className="footer__line">
            {ui.representative} {representativeName}
            <span className="footer__sep">|</span>
            {ui.phone} {mainPhone}
            <span className="footer__sep">|</span>
            {ui.fax} {faxNumber}
          </p>
          <p className="footer__line">ⓒ WORLD RIGHTS. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
}
