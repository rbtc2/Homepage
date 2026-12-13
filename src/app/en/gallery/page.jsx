import PageHeader from '@/components/PageHeader';
import GalleryGrid from '@/components/gallery/GalleryGrid';
import GalleryFilterBar from '@/components/gallery/GalleryFilterBar';
import {
  getGalleryPage,
  getGalleryYears,
  localizeGalleryPosts,
} from '@/lib/gallery';
import { galleryUi } from '@/lib/gallery-ui';
import { sectionHeader } from '@/lib/page-header';
import { calcTotalPages } from '@/lib/paginate';

export const metadata = { title: 'Gallery | WORLD RIGHTS' };
export const revalidate = 60;

const BASE = '/en/gallery';
const PER_PAGE = 12;
const LOCALE = 'en';

export default async function EnGalleryPage({ searchParams }) {
  const { page: pageParam, year: yearParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);
  const year = yearParam ?? null;
  const ui = galleryUi(LOCALE);

  const [{ items: rawItems, totalCount }, years] = await Promise.all([
    getGalleryPage({ page, year, itemsPerPage: PER_PAGE }),
    getGalleryYears(),
  ]);

  const items = localizeGalleryPosts(rawItems, LOCALE);
  const totalPages = calcTotalPages(totalCount, PER_PAGE);

  return (
    <main role="main">
      <PageHeader {...sectionHeader('gallery', 'en', { title: ui.title })} />

      <div className="gallery-board">
        <div className="gallery-board__inner">
          <GalleryFilterBar
            locale={LOCALE}
            years={years}
            currentYear={year}
            totalCount={totalCount}
            basePath={BASE}
          />
          <GalleryGrid
            locale={LOCALE}
            items={items}
            totalCount={totalCount}
            page={page}
            totalPages={totalPages}
            currentYear={year}
            basePath={BASE}
          />
        </div>
      </div>
    </main>
  );
}
