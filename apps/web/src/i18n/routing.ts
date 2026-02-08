import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  localePrefix: 'always',
  
  locales: ['cs', 'en'],
 
  defaultLocale: 'cs',

  pathnames: {
    "/" : {
        cs: "/domovska-stranka",
        en: "/homepage",
    },

    "/AboutUS" : {
        cs: "/o-nas",
        en: "/about-us",
    }

  }

  
});