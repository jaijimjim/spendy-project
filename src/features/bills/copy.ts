/** Adds the bill texts, which are not part of the first download (see vite.config.ts). */
import copy from 'virtual:bills-copy';
import i18n from '../../i18n';

for (const lang of ['th', 'en'] as const)
  i18n.addResourceBundle(lang, 'translation', { bills: copy[lang] }, true, true);
