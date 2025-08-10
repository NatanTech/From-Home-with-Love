import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      startPackage: 'Start Your Package',
      contact: 'Contact',
      payments: 'Payments',
      testimonials: 'Testimonials',
      homeTagline: 'From Home with Love – Everything They Need, Waiting in Their Room.',
      homeSub: 'Your child will feel at home from day one.',
      readyMade: 'Ready-made Packages',
      shopByCategory: 'Shop by Category',
      benefits: {
        fast: 'Fast Delivery in Israel',
        quality: 'Premium Quality Products',
        touch: 'Personal Touch'
      },
      recommended: 'Recommended',
      allItems: 'All Items',
      budget: 'Budget',
      premium: 'Premium',
      yourPackage: 'Your Package',
      checkout: 'Checkout',
      clear: 'Clear',
      viewCart: 'View Cart',
      reviewCart: 'Review Cart'
      ,
      trust: {
        love: 'From caring parents to happy students',
        fast: 'Fast local delivery',
        quality: 'Curated, premium items',
        israel: 'Packed and delivered in Israel'
      },
      how: {
        title: 'How it works',
        choose: 'Choose a bundle',
        chooseDesc: 'Start with our popular bundles or build your own',
        personalize: 'Personalize',
        personalizeDesc: 'Add a name tag or a blessing from home',
        deliver: 'We deliver',
        deliverDesc: 'Your child receives everything in their room'
      },
      cta: {
        title: 'Ready to give them a warm start?',
        subtitle: 'Build a package that feels like home'
      }
    }
  },
  he: {
    translation: {
      startPackage: 'התחילו לבנות חבילה',
      contact: 'יצירת קשר',
      payments: 'אמצעי תשלום',
      testimonials: 'המלצות',
      homeTagline: 'מהבית באהבה – כל מה שהם צריכים, מחכה להם בחדר.',
      homeSub: 'הילד שלכם ירגיש בבית מהיום הראשון.',
      readyMade: 'חבילות מוכנות',
      shopByCategory: 'קנייה לפי קטגוריה',
      benefits: {
        fast: 'משלוח מהיר בישראל',
        quality: 'מוצרים איכותיים',
        touch: 'מגע אישי'
      },
      recommended: 'מומלץ',
      allItems: 'כל המוצרים',
      budget: 'חסכוני',
      premium: 'פרימיום',
      yourPackage: 'החבילה שלי',
      checkout: 'לתשלום',
      clear: 'נקה',
      viewCart: 'צפו בסל',
      reviewCart: 'סקירת סל',
      trust: {
        love: 'מהורים אוהבים – לסטודנטים שמחים',
        fast: 'משלוח מהיר בישראל',
        quality: 'מוצרים נבחרים ואיכותיים',
        israel: 'ארוז ונשלח בישראל'
      },
      how: {
        title: 'איך זה עובד',
        choose: 'בחרו חבילה',
        chooseDesc: 'התחילו עם חבילות פופולריות או בנו לבד',
        personalize: 'התאמה אישית',
        personalizeDesc: 'הוספת שם או ברכה מהבית',
        deliver: 'אנחנו דואגים למשלוח',
        deliverDesc: 'הכל מחכה בחדר של הילד/ה'
      },
      cta: {
        title: 'מוכנים להתחלה חמימה?',
        subtitle: 'בנו חבילה שמרגישה כמו בית'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;


