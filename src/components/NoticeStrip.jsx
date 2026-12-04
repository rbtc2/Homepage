import Link from 'next/link';
import { getPinnedNotices, localizeNotices } from '@/lib/notices';
import { canReadNavSection } from '@/lib/nav-access';

const HOME_PINNED_LIMIT = 2;

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
}

function ArrowIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function NoticeStrip({ locale = 'ko' }) {
  if (!(await canReadNavSection('/notices'))) return null;
  let pinnedNotices = [];
  try {
    const pinned = localizeNotices(await getPinnedNotices(), locale);
    pinnedNotices = pinned
      .filter((n) => !n.isSecret)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, HOME_PINNED_LIMIT);
  } catch (err) {
    console.error('[NoticeStrip]', err);
    return null;
  }

  if (pinnedNotices.length === 0) return null;

  const listPath = locale === 'en' ? '/en/notices' : '/notices';
  const isEn = locale === 'en';

  return (
    <section className="ns" aria-label={isEn ? 'Notices' : '주요 공지사항'}>
      <div className="ns__inner">

        {/* 헤더: eyebrow + rule + 전체보기 */}
        <div className="ns__head">
          <p className="ns__eyebrow">{isEn ? 'Notices' : '공지사항'}</p>
          <hr className="ns__rule" />
          <Link href={listPath} className="ns__more" aria-label={isEn ? 'View all notices' : '공지사항 전체보기'}>
            {isEn ? 'View all' : '전체보기'}
            <ArrowIcon />
          </Link>
        </div>

        {/* 공지 목록 */}
        <ul className="ns__list" role="list">
          {pinnedNotices.map((notice) => (
            <li key={notice.id} className="ns__item">
              <Link href={`${listPath}/${notice.id}`} className="ns__link">
                <time className="ns__date" dateTime={notice.createdAt}>
                  {formatDate(notice.createdAt)}
                </time>
                <span className="ns__badge" aria-label={isEn ? 'Pinned notice' : '고정 공지'}>Notice</span>
                <span className="ns__title">{notice.title}</span>
                <span className="ns__arrow" aria-hidden="true">
                  <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
