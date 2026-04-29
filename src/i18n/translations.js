import commonEn from './common.en.js';
import pagesEn from './pages.en.js';
import commonHi from './common.hi.js';
import pagesHi from './pages/hi/index.js';
import commonMr from './common.mr.js';
import pagesMr from './pages/mr/index.js';

const en = { ...commonEn, ...pagesEn };

export const translations = {
  en,
  hi: { ...en, ...commonHi, ...pagesHi },
  mr: { ...en, ...commonMr, ...pagesMr },
};
