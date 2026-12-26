// Data for the Education pavilion (/education/): three bilingual language reading rooms (Japanese, Korean, Mandarin)
// and Computer Workshop for parents and children (ages 8 to 11). Counts read from the local repositories on 2026-12-26.
import type { RepoId } from './site';
import type { Locale } from '@/i18n/config';

export interface LanguageSite {
  id: 'japanese' | 'korean' | 'mandarin';
  repo: RepoId;
  urlEn: string;
  urlPt: string;
  stories: number;
  levels: number;
}

export const languageSites: LanguageSite[] = [
  {
    id: 'japanese',
    repo: 'frankJapanese',
    urlEn: 'https://japanese.akitaonrails.com/',
    urlPt: 'https://japanese.akitaonrails.com/pt-br/',
    stories: 53,
    levels: 4,
  },
  {
    id: 'korean',
    repo: 'frankKorean',
    urlEn: 'https://korean.akitaonrails.com/',
    urlPt: 'https://korean.akitaonrails.com/pt-br/',
    stories: 65,
    levels: 4,
  },
  {
    id: 'mandarin',
    repo: 'frankMandarin',
    urlEn: 'https://mandarin.akitaonrails.com/',
    urlPt: 'https://mandarin.akitaonrails.com/pt-br/',
    stories: 34,
    levels: 4,
  },
];

export const workshop = {
  repo: 'frankWorkshop' as RepoId,
  urlEn: 'https://akitaonrails.github.io/frank-computer-workshop/?lang=en',
  urlPt: 'https://akitaonrails.github.io/frank-computer-workshop/?lang=pt-BR',
  sampleEn: 'https://akitaonrails.github.io/frank-computer-workshop/?lang=en#gates',
  samplePt: 'https://akitaonrails.github.io/frank-computer-workshop/?lang=pt-BR#gates',
  labs: 21,
  minAge: 8,
  maxAge: 11,
};

export const educationStats = {
  languages: languageSites.length,
  stories: languageSites.reduce((sum, s) => sum + s.stories, 0), // 152 illustrated tales
  labs: workshop.labs,
  readOn: '2026-12-26',
};

/** Portuguese readers open the PT-BR edition directly; all other locales open the English edition. */
export const localizedUrl = (urls: { urlEn: string; urlPt: string }, locale: Locale) =>
  locale === 'pt-br' ? urls.urlPt : urls.urlEn;
