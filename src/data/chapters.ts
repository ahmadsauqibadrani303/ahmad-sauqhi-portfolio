export type ChapterId = 'cover' | 'about' | 'works' | 'fieldlog' | 'experience' | 'contact';

export interface ChapterMeta {
  id: ChapterId;
  num: string;
  label: string;
  sideLabel: string;
  discLabel: string;
  accent: string;
  isMistBackdrop: boolean;
}

export const PORTFOLIO_CHAPTERS: ChapterMeta[] = [
  {
    id: 'cover',
    num: '01',
    label: 'Cover',
    sideLabel: 'SIDE A · COVER',
    discLabel: 'SAFRONS',
    accent: '#c6d6e4',
    isMistBackdrop: true,
  },
  {
    id: 'about',
    num: '02',
    label: 'About Me',
    sideLabel: 'SIDE B · PROFILE',
    discLabel: 'SAUQHI',
    accent: '#dce8f2',
    isMistBackdrop: true,
  },
  {
    id: 'works',
    num: '03',
    label: 'Works',
    sideLabel: 'SIDE A · TRACKLIST',
    discLabel: 'PROJECTS',
    accent: '#b8c9d9',
    isMistBackdrop: false,
  },
  {
    id: 'fieldlog',
    num: '04',
    label: 'Field Log',
    sideLabel: 'SIDE C · ARCHIVE',
    discLabel: 'FIELD LOG',
    accent: '#d8c7b8',
    isMistBackdrop: false,
  },
  {
    id: 'experience',
    num: '05',
    label: 'Experience',
    sideLabel: 'SIDE D · CREDITS',
    discLabel: 'CREDITS',
    accent: '#b8c9d9',
    isMistBackdrop: false,
  },
  {
    id: 'contact',
    num: '06',
    label: 'Contact',
    sideLabel: 'SIDE D · OUTRO',
    discLabel: 'CONNECT',
    accent: '#dce7f0',
    isMistBackdrop: false,
  },
];
