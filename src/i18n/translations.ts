import type { ContentType } from '../types/cms';

export type Locale = 'ru' | 'kz' | 'en';

export interface SectionCopy {
  eyebrow: string;
  title: string;
  text: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  description: string;
}

export interface ProjectData {
  title: string;
  city: string;
  year: string;
  area: string;
  category: string;
  duration: string;
  works: string[];
  description: string;
}

export interface TestimonialData {
  name: string;
  role: string;
  text: string;
}

export interface ApplicationData {
  slug: string;
  title: string;
  category: string;
  summary: string;
  body: string;
  features: string[];
}

export interface LabeledValue {
  label: string;
  value: string;
}

export interface TimelineData {
  period: string;
  title: string;
  text: string;
  achievements: string[];
}

export interface FaqData {
  question: string;
  answer: string;
  category: string;
}

export interface DocumentData {
  title: string;
  category: string;
}

export interface PartnerData {
  name: string;
  link: string;
}

export interface TranslationShape {
  nav: [string, string][];
  header: {
    tagline: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    title: string;
    summary: string;
    buttonText: string;
    mediaLabel: string;
  };
  sections: {
    advantages: SectionCopy;
    about: SectionCopy;
    services: SectionCopy;
    projects: SectionCopy;
    gallery: SectionCopy;
    shop: SectionCopy;
    news: SectionCopy;
    contacts: SectionCopy;
    applications: SectionCopy;
  };
  data: {
    heroStats: LabeledValue[];
    advantages: { title: string; description: string }[];
    values: string[];
    services: ServiceData[];
    projects: ProjectData[];
    galleryCategories: string[];
    appFeatures: string[];
    news: string[];
    testimonials: TestimonialData[];
    quickContacts: LabeledValue[];
    applications: ApplicationData[];
    timeline: TimelineData[];
    faq: FaqData[];
    documents: DocumentData[];
    partners: PartnerData[];
  };
  ui: {
    cardMediaLabel: (title: string) => string;
    cardMore: string;
    galleryCategoryLabel: (title: string) => string;
    newsCardLabel: string;
    contactForm: {
      name: string;
      phone: string;
      email: string;
      serviceType: string;
      city: string;
      message: string;
      submitting: string;
      submit: string;
      successStatus: string;
      errorStatus: string;
      methodQuestion: string;
      methodWhatsapp: string;
      methodCall: string;
      methodEmail: string;
      sendAnother: string;
    };
    contactLabels: {
      phone: string;
      email: string;
      address: string;
      whatsapp: string;
      instagram: string;
      telegram: string;
      tiktok: string;
      youtube: string;
      twoGis: string;
    };
    footer: {
      text: string;
      localesConnected: string;
      seoFast: string;
    };
    phoneMockup: {
      defaultCategory: string;
      devScreenshotNote: string;
      qrLabel: string;
    };
    floatingContact: {
      whatsappLabel: string;
      phoneLabel: string;
    };
    documentsLabel: string;
    partnersLabel: string;
    viewAllProjects: string;
    projectFilterAll: string;
  };
  career: {
    eyebrow: string;
    title: string;
    text: string;
    applyButton: string;
    emptyLabel: string;
    emptyState: string;
    resumeTag: string;
    form: {
      title: string;
      name: string;
      phone: string;
      email: string;
      resume: string;
      message: string;
      submitting: string;
      submit: string;
      successStatus: string;
      errorStatus: string;
    };
  };
  detail: {
    labels: Record<ContentType, string>;
    loading: string;
    notFound: string;
    apiError: string;
    backHome: string;
    back: string;
    description: string;
    descriptionEmpty: string;
    workItems: string;
    attributes: string;
    attributesEmpty: string;
    gallery: string;
    galleryEmpty: string;
    mainMediaLabel: (title: string) => string;
    beforeAfter: { before: string; after: string };
    reviewsTitle: string;
    faqTitle: string;
    documentsTitle: string;
  };
}

const ru: TranslationShape = {
  nav: [
    ['Главная', '#hero'],
    ['О компании', '#о-компании'],
    ['Проекты', '#проекты'],
    ['Услуги', '#услуги'],
    ['Приложения', '#приложения'],
    ['Магазин', '#магазин'],
    ['Новости', '#новости'],
    ['Контакты', '#contacts'],
  ],
  header: {
    tagline: 'Сервисная экосистема',
    cta: 'Оставить заявку',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
  },
  hero: {
    badge: 'Корпоративный портал премиального уровня',
    title: 'GP Group создает технологичную зеленую среду для городов и бизнеса',
    summary: 'Услуги, реализованные проекты, мобильные приложения, магазин и цифровой сервис в единой CMS-системе.',
    buttonText: 'Наши проекты',
    mediaLabel: 'Видео-баннер / динамический фон главной страницы',
  },
  sections: {
    advantages: {
      eyebrow: 'Почему GP',
      title: 'Преимущества работы с нами',
      text: 'Комплексный сервис от проекта до сезонного обслуживания — с гарантией и собственными ресурсами.',
    },
    about: {
      eyebrow: 'О компании',
      title: 'Надежная сервисная экосистема для объектов любого масштаба',
      text: 'История, миссия, ценности, команда, сертификаты, партнеры и подход к работе управляются через CMS.',
    },
    services: {
      eyebrow: 'Услуги',
      title: 'Услуги GP Group',
      text: 'Полный комплекс работ по озеленению, поливу и обслуживанию территорий — узнайте подробности по каждой услуге.',
    },
    projects: {
      eyebrow: 'Портфолио',
      title: 'Проекты компании',
      text: 'Фильтры, характеристики, список работ, фото и видео приходят из CMS.',
    },
    gallery: {
      eyebrow: 'Галерея',
      title: 'Фото, видео, drone и рабочий процесс',
      text: 'Реализованные объекты, техника и процесс работы наших специалистов.',
    },
    shop: {
      eyebrow: 'Магазин',
      title: 'Товары для сада и участка',
      text: 'Растения, техника и расходные материалы — категории, новинки и акции.',
    },
    news: {
      eyebrow: 'Новости и отзывы',
      title: 'Коммуникации компании и доверие клиентов',
      text: 'Новости и отзывы загружаются через публичный API.',
    },
    contacts: {
      eyebrow: 'Контакты',
      title: 'Оставьте заявку на проект или сервис',
      text: 'Контактные данные и форма заявки подключены к backend.',
    },
    applications: {
      eyebrow: 'Приложения',
      title: 'Мобильные продукты GP',
      text: 'GP Service для клиентов и GP Master для мастеров управляются как отдельные записи CMS.',
    },
  },
  data: {
    heroStats: [
      { value: '120+', label: 'выполненных проектов' },
      { value: '80+', label: 'корпоративных клиентов' },
      { value: '450 000 м²', label: 'озеленения' },
      { value: '65+', label: 'специалистов' },
      { value: '12', label: 'городов работы' },
    ],
    advantages: [
      {
        title: 'Гарантия результата',
        description: 'Фиксируем сроки и объемы в договоре, сдаем объект с актом и гарантийным обслуживанием.',
      },
      {
        title: 'Собственная техника и питомник',
        description: 'Не зависим от подрядчиков — своя спецтехника, инструмент и растения из собственного питомника.',
      },
      {
        title: 'GP Service и GP Master',
        description: 'Заявки, статусы и отчеты по объекту — в мобильных приложениях для клиентов и мастеров.',
      },
      {
        title: 'Комплексный подход',
        description: 'От концепции и проекта до озеленения, автополива и сезонного обслуживания — одна команда.',
      },
      {
        title: 'Работа в разных городах',
        description: 'Реализуем объекты в Астане, Алматы, Шымкенте и других городах Казахстана.',
      },
      {
        title: 'Прозрачная стоимость',
        description: 'Смета согласовывается заранее, без скрытых доплат на этапе выполнения работ.',
      },
    ],
    values: [
      'Комплексная ответственность за результат',
      'Технологичные процессы и прозрачные сроки',
      'Премиальная визуальная подача проектов',
      'Масштабируемая сервисная инфраструктура',
    ],
    services: [
      { slug: 'озеленение', title: 'Озеленение', description: 'Комплексное озеленение территорий, общественных пространств и частных объектов.' },
      { slug: 'автополив', title: 'Автополив', description: 'Проектирование и монтаж автоматических систем полива с последующим обслуживанием.' },
      { slug: 'газон', title: 'Газон', description: 'Устройство рулонного и посевного газона, восстановление и сезонный уход.' },
      { slug: 'ландшафтный-дизайн', title: 'Ландшафтный дизайн', description: 'Авторские концепции, визуализации, рабочая документация и сопровождение реализации.' },
      { slug: 'ассенизация', title: 'Ассенизация', description: 'Сервисные работы для частных домов, поселков и коммерческих объектов.' },
      { slug: 'фильтрация-воды', title: 'Фильтрация воды', description: 'Подбор, установка и обслуживание решений для очистки и подготовки воды.' },
      { slug: 'благоустройство', title: 'Благоустройство', description: 'Дорожки, покрытия, освещение, малые архитектурные формы и комплексная среда.' },
      { slug: 'обслуживание-участков', title: 'Обслуживание участков', description: 'Регулярный уход, сезонные работы и вызов специалистов через мобильные приложения.' },
    ],
    projects: [
      {
        title: 'Green Residence',
        city: 'Астана',
        year: '2025',
        area: '18 000 м²',
        category: 'Жилые комплексы',
        duration: '72 дня',
        works: ['озеленение', 'автополив', 'газон', 'освещение'],
        description: 'Премиальное благоустройство внутренней территории с многоуровневым озеленением и автоматизированным уходом.',
      },
      {
        title: 'Business Park GP',
        city: 'Алматы',
        year: '2024',
        area: '26 500 м²',
        category: 'Коммерческие объекты',
        duration: '94 дня',
        works: ['ландшафтный дизайн', 'благоустройство', 'дренаж', 'сервис'],
        description: 'Комплексная организация зеленой среды для бизнес-кластера с пешеходными маршрутами и зонами отдыха.',
      },
      {
        title: 'Aqua Line',
        city: 'Шымкент',
        year: '2024',
        area: '9 200 м²',
        category: 'Инженерные решения',
        duration: '38 дней',
        works: ['фильтрация воды', 'автополив', 'обслуживание'],
        description: 'Инженерная модернизация участка с фильтрацией воды и точным управлением поливом.',
      },
    ],
    galleryCategories: ['Фото', 'Видео', 'Drone', 'Рабочий процесс', 'Техника', 'Питомник'],
    appFeatures: ['заказ услуг', 'заказ товаров', 'отслеживание заказа', 'онлайн-оплата', 'вызов специалиста', 'история заказов'],
    news: [
      'Новые проекты GP Group в регионах Казахстана',
      'Технологии автоматического полива нового поколения',
      'Сезонные акции для частных участков',
    ],
    testimonials: [
      {
        name: 'BI-подобный девелопер',
        role: 'Корпоративный клиент',
        text: 'Команда закрыла полный цикл работ: от концепции до регулярного обслуживания объекта.',
      },
      {
        name: 'Частная резиденция',
        role: 'Клиент приложения',
        text: 'Через приложение удобно вызвать специалиста, оплатить заказ и видеть историю обслуживания.',
      },
    ],
    quickContacts: [
      { label: 'WhatsApp', value: '+7 700 000 00 00' },
      { label: 'Email', value: 'info@gpservice.kz' },
      { label: 'Города', value: 'Казахстан' },
    ],
    applications: [
      {
        slug: 'gp-service',
        title: 'GP Service',
        category: 'Для клиентов',
        summary: 'Приложение для клиентов: услуги, товары, оплата и история заказов.',
        body: 'GP Service помогает клиентам выбрать услугу, заказать товары, оплатить заказ и видеть историю обслуживания.',
        features: ['заказ услуг', 'заказ товаров', 'онлайн-оплата', 'история заказов'],
      },
      {
        slug: 'gp-master',
        title: 'GP Master',
        category: 'Для мастеров',
        summary: 'Приложение для мастеров: заявки, маршруты, чек-листы и отчеты.',
        body: 'GP Master помогает мастерам получать задачи, видеть детали объекта, фиксировать выполнение работ и отправлять отчетность.',
        features: ['список заявок', 'маршруты', 'чек-листы работ', 'отчеты по объектам'],
      },
    ],
    timeline: [
      {
        period: '2014',
        title: 'Основание компании',
        text: 'GP Group начинает работу с озеленения частных участков в Астане.',
        achievements: ['Первая команда специалистов', 'Первый собственный питомник'],
      },
      {
        period: '2018',
        title: 'Выход на корпоративные проекты',
        text: 'Компания расширяет команду и берет в работу крупные коммерческие объекты.',
        achievements: ['Более 50 реализованных проектов', 'Собственный парк техники'],
      },
      {
        period: '2023',
        title: 'Цифровая экосистема GP Service',
        text: 'Запуск мобильных приложений для клиентов и мастеров, единая CMS-платформа сайта.',
        achievements: ['Приложения GP Service и GP Master', 'Работа в 12 городах Казахстана'],
      },
    ],
    faq: [
      { question: 'Как рассчитывается стоимость озеленения?', answer: 'Стоимость зависит от площади, состава работ и выбранных растений — смета согласовывается до начала работ.', category: 'озеленение' },
      { question: 'Даете ли вы гарантию на озеленение?', answer: 'Да, на приживаемость растений и качество работ предоставляется гарантия, зафиксированная в договоре.', category: 'озеленение' },
    ],
    documents: [
      { title: 'Лицензия на проведение ландшафтных работ', category: 'озеленение' },
      { title: 'Сертификат соответствия систем автополива', category: 'автополив' },
    ],
    partners: [
      { name: 'Партнер 1', link: '' },
      { name: 'Партнер 2', link: '' },
    ],
  },
  ui: {
    cardMediaLabel: (title) => `Медиа: ${title}`,
    cardMore: 'Подробнее',
    galleryCategoryLabel: (title) => `Категория: ${title}`,
    newsCardLabel: 'Новости компании',
    contactForm: {
      name: 'Имя',
      phone: 'Телефон',
      email: 'Email',
      serviceType: 'Тип услуги',
      city: 'Город',
      message: 'Сообщение',
      submitting: 'Отправляем...',
      submit: 'Отправить заявку',
      successStatus: 'Заявка отправлена. Мы свяжемся с вами.',
      errorStatus: 'Не удалось отправить заявку. Проверьте, что backend включен, и попробуйте еще раз.',
      methodQuestion: 'Как с вами связаться?',
      methodWhatsapp: 'WhatsApp',
      methodCall: 'Звонок оператора',
      methodEmail: 'Email',
      sendAnother: 'Отправить ещё одну',
    },
    contactLabels: {
      phone: 'Телефон',
      email: 'Email',
      address: 'Адрес',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
      telegram: 'Telegram',
      tiktok: 'TikTok',
      youtube: 'YouTube',
      twoGis: '2GIS',
    },
    footer: {
      text: 'GP Group. Корпоративный портал и мобильные приложения.',
      localesConnected: 'RU / KZ / EN подключены',
      seoFast: 'SEO + fast loading',
    },
    phoneMockup: {
      defaultCategory: 'GP App',
      devScreenshotNote: 'dev: скриншот можно загрузить в CMS',
      qrLabel: 'QR-код для скачивания',
    },
    floatingContact: {
      whatsappLabel: 'Написать в WhatsApp',
      phoneLabel: 'Позвонить',
    },
    documentsLabel: 'Сертификаты и документы',
    partnersLabel: 'Партнеры',
    viewAllProjects: 'Все проекты',
    projectFilterAll: 'Все',
  },
  career: {
    eyebrow: 'Карьера',
    title: 'Работайте с нами',
    text: 'Открытые вакансии GP Group и форма отправки резюме.',
    applyButton: 'Откликнуться',
    emptyLabel: 'Вакансии',
    emptyState: 'Сейчас нет открытых вакансий — оставьте резюме, мы свяжемся, когда появится подходящая позиция.',
    resumeTag: 'Резюме',
    form: {
      title: 'Отправить резюме',
      name: 'Имя',
      phone: 'Телефон',
      email: 'Email',
      resume: 'Файл резюме (PDF, DOC)',
      message: 'Комментарий',
      submitting: 'Отправка...',
      submit: 'Отправить резюме',
      successStatus: 'Резюме отправлено, спасибо!',
      errorStatus: 'Не удалось отправить резюме. Попробуйте еще раз.',
    },
  },
  detail: {
    labels: {
      banner: 'Баннер',
      page: 'Страница',
      service: 'Услуга',
      project: 'Проект',
      gallery: 'Галерея',
      application: 'Приложения',
      product_category: 'Категория магазина',
      product: 'Товар',
      news: 'Новость',
      testimonial: 'Отзыв',
      vacancy: 'Вакансия',
      contact: 'Контакт',
      seo: 'SEO',
      timeline_item: 'История компании',
      faq: 'Вопрос-ответ',
      document: 'Документ',
      partner: 'Партнер',
      city: 'Город',
    },
    loading: 'Загрузка...',
    notFound: 'Материал не найден',
    apiError: 'API ответил ошибкой:',
    backHome: 'На главную',
    back: 'Назад',
    description: 'Описание',
    descriptionEmpty: 'Описание пока не заполнено.',
    workItems: 'Перечень работ',
    attributes: 'Характеристики',
    attributesEmpty: 'Характеристики пока не заполнены.',
    gallery: 'Галерея',
    galleryEmpty: 'Галерея пока не заполнена.',
    mainMediaLabel: (title) => `Главное медиа: ${title}`,
    beforeAfter: { before: 'До', after: 'После' },
    reviewsTitle: 'Отзывы об этой услуге',
    faqTitle: 'Частые вопросы',
    documentsTitle: 'Документы и сертификаты',
  },
};

const kz: TranslationShape = {
  nav: [
    ['Басты бет', '#hero'],
    ['Компания туралы', '#о-компании'],
    ['Жобалар', '#проекты'],
    ['Қызметтер', '#услуги'],
    ['Қосымшалар', '#приложения'],
    ['Дүкен', '#магазин'],
    ['Жаңалықтар', '#новости'],
    ['Байланыстар', '#contacts'],
  ],
  header: {
    tagline: 'Сервистік экожүйе',
    cta: 'Өтінім қалдыру',
    openMenu: 'Мәзірді ашу',
    closeMenu: 'Мәзірді жабу',
  },
  hero: {
    badge: 'Премиум деңгейдегі корпоративтік портал',
    title: 'GP Group қалалар мен бизнес үшін технологиялық жасыл орта жасайды',
    summary: 'Қызметтер, іске асырылған жобалар, мобильді қосымшалар, дүкен және цифрлық сервис бір CMS жүйесінде.',
    buttonText: 'Біздің жобалар',
    mediaLabel: 'Видео-баннер / басты беттің динамикалық фоны',
  },
  sections: {
    advantages: {
      eyebrow: 'Неге GP',
      title: 'Бізбен жұмыс істеудің артықшылықтары',
      text: 'Жобадан маусымдық қызмет көрсетуге дейінгі кешенді сервис — кепілдікпен және меншікті ресурстармен.',
    },
    about: {
      eyebrow: 'Компания туралы',
      title: 'Кез келген ауқымдағы объектілерге арналған сенімді сервистік экожүйе',
      text: 'Тарих, миссия, құндылықтар, команда, сертификаттар, серіктестер және жұмыс тәсілі CMS арқылы басқарылады.',
    },
    services: {
      eyebrow: 'Қызметтер',
      title: 'GP Group қызметтері',
      text: 'Көгалдандыру, суару және аумақты күтіп ұстау бойынша толық жұмыс кешені — әр қызмет туралы толығырақ біліңіз.',
    },
    projects: {
      eyebrow: 'Портфолио',
      title: 'Компания жобалары',
      text: 'Сүзгілер, сипаттамалар, жұмыстар тізімі, фото және видео CMS жүйесінен келеді.',
    },
    gallery: {
      eyebrow: 'Галерея',
      title: 'Фото, видео, drone және жұмыс үдерісі',
      text: 'Іске асырылған объектілер, техника және мамандарымыздың жұмыс үдерісі.',
    },
    shop: {
      eyebrow: 'Дүкен',
      title: 'Бақша мен учаскеге арналған тауарлар',
      text: 'Өсімдіктер, техника және шығын материалдары — санаттар, жаңалықтар мен акциялар.',
    },
    news: {
      eyebrow: 'Жаңалықтар мен пікірлер',
      title: 'Компанияның коммуникациясы және клиенттер сенімі',
      text: 'Жаңалықтар мен пікірлер ашық API арқылы жүктеледі.',
    },
    contacts: {
      eyebrow: 'Байланыстар',
      title: 'Жоба немесе қызмет бойынша өтінім қалдырыңыз',
      text: 'Байланыс деректері мен өтінім формасы backend-ке қосылған.',
    },
    applications: {
      eyebrow: 'Қосымшалар',
      title: 'GP мобильді өнімдері',
      text: 'Клиенттерге арналған GP Service және шеберлерге арналған GP Master CMS-тің жеке жазбалары ретінде басқарылады.',
    },
  },
  data: {
    heroStats: [
      { value: '120+', label: 'орындалған жоба' },
      { value: '80+', label: 'корпоративтік клиент' },
      { value: '450 000 м²', label: 'көгалдандыру' },
      { value: '65+', label: 'маман' },
      { value: '12', label: 'жұмыс істейтін қала' },
    ],
    advantages: [
      {
        title: 'Нәтижеге кепілдік',
        description: 'Мерзімдер мен көлемдерді шартта бекітеміз, объектіні акт және кепілдікті қызмет көрсетумен тапсырамыз.',
      },
      {
        title: 'Меншікті техника және питомник',
        description: 'Мердігерлерге тәуелді емеспіз — өз арнайы техникамыз, құрал-жабдығымыз және меншікті питомниктен өсімдіктеріміз бар.',
      },
      {
        title: 'GP Service және GP Master',
        description: 'Өтінімдер, статустар және объект бойынша есептер — клиенттер мен шеберлерге арналған мобильді қосымшаларда.',
      },
      {
        title: 'Кешенді тәсіл',
        description: 'Тұжырымдама мен жобадан бастап көгалдандыру, автосуару және маусымдық қызмет көрсетуге дейін — бір команда.',
      },
      {
        title: 'Түрлі қалаларда жұмыс',
        description: 'Астана, Алматы, Шымкент және Қазақстанның басқа қалаларында объектілерді іске асырамыз.',
      },
      {
        title: 'Ашық құн саясаты',
        description: 'Смета алдын ала келісіледі, жұмыс барысында жасырын қосымша төлемдер болмайды.',
      },
    ],
    values: [
      'Нәтиже үшін кешенді жауапкершілік',
      'Технологиялық процестер мен ашық мерзімдер',
      'Жобаларды премиум деңгейде көрсету',
      'Масштабталатын сервистік инфрақұрылым',
    ],
    services: [
      { slug: 'озеленение', title: 'Көгалдандыру', description: 'Аумақтарды, қоғамдық кеңістіктер мен жеке объектілерді кешенді көгалдандыру.' },
      { slug: 'автополив', title: 'Автосуару', description: 'Автоматты суару жүйелерін жобалау және орнату, кейіннен қызмет көрсету.' },
      { slug: 'газон', title: 'Газон', description: 'Рулонды және себу газонын орнату, қалпына келтіру және маусымдық күтім.' },
      { slug: 'ландшафтный-дизайн', title: 'Ландшафттық дизайн', description: 'Авторлық тұжырымдамалар, визуализациялар, жұмыс құжаттамасы және іске асыруды сүйемелдеу.' },
      { slug: 'ассенизация', title: 'Ассенизация', description: 'Жеке үйлер, поселкелер және коммерциялық объектілерге арналған сервистік жұмыстар.' },
      { slug: 'фильтрация-воды', title: 'Суды сүзу', description: 'Суды тазарту және дайындау шешімдерін таңдау, орнату және қызмет көрсету.' },
      { slug: 'благоустройство', title: 'Абаттандыру', description: 'Жолдар, жабындар, жарықтандыру, шағын сәулет нысандары және кешенді орта.' },
      { slug: 'обслуживание-участков', title: 'Учаскелерге қызмет көрсету', description: 'Тұрақты күтім, маусымдық жұмыстар және мобильді қосымшалар арқылы маман шақыру.' },
    ],
    projects: [
      {
        title: 'Green Residence',
        city: 'Астана',
        year: '2025',
        area: '18 000 м²',
        category: 'Тұрғын кешендер',
        duration: '72 күн',
        works: ['көгалдандыру', 'автосуару', 'газон', 'жарықтандыру'],
        description: 'Көп деңгейлі көгалдандыру мен автоматтандырылған күтіммен ішкі аумақты премиум деңгейде абаттандыру.',
      },
      {
        title: 'Business Park GP',
        city: 'Алматы',
        year: '2024',
        area: '26 500 м²',
        category: 'Коммерциялық объектілер',
        duration: '94 күн',
        works: ['ландшафттық дизайн', 'абаттандыру', 'дренаж', 'сервис'],
        description: 'Жаяу жүру бағыттары мен демалыс аймақтары бар бизнес-кластерге арналған жасыл ортаны кешенді ұйымдастыру.',
      },
      {
        title: 'Aqua Line',
        city: 'Шымкент',
        year: '2024',
        area: '9 200 м²',
        category: 'Инженерлік шешімдер',
        duration: '38 күн',
        works: ['суды сүзу', 'автосуару', 'қызмет көрсету'],
        description: 'Суды сүзу және суаруды дәл басқарумен учаскені инженерлік жаңғырту.',
      },
    ],
    galleryCategories: ['Фото', 'Видео', 'Drone', 'Жұмыс үдерісі', 'Техника', 'Питомник'],
    appFeatures: ['қызмет тапсырыс беру', 'тауар тапсырыс беру', 'тапсырысты бақылау', 'онлайн төлем', 'маман шақыру', 'тапсырыстар тарихы'],
    news: [
      'GP Group-тың Қазақстан өңірлеріндегі жаңа жобалары',
      'Жаңа буын автоматты суару технологиялары',
      'Жеке учаскелерге арналған маусымдық акциялар',
    ],
    testimonials: [
      {
        name: 'BI тәрізді девелопер',
        role: 'Корпоративтік клиент',
        text: 'Команда толық жұмыс циклін жабды: тұжырымдамадан бастап объектіге тұрақты қызмет көрсетуге дейін.',
      },
      {
        name: 'Жеке резиденция',
        role: 'Қосымша клиенті',
        text: 'Қосымша арқылы маман шақыру, тапсырысты төлеу және қызмет көрсету тарихын көру ыңғайлы.',
      },
    ],
    quickContacts: [
      { label: 'WhatsApp', value: '+7 700 000 00 00' },
      { label: 'Email', value: 'info@gpservice.kz' },
      { label: 'Қалалар', value: 'Қазақстан' },
    ],
    applications: [
      {
        slug: 'gp-service',
        title: 'GP Service',
        category: 'Клиенттерге арналған',
        summary: 'Клиенттерге арналған қосымша: қызметтер, тауарлар, төлем және тапсырыстар тарихы.',
        body: 'GP Service клиенттерге қызмет таңдауға, тауар тапсырыс беруге, төлем жасауға және қызмет көрсету тарихын көруге көмектеседі.',
        features: ['қызмет тапсырыс беру', 'тауар тапсырыс беру', 'онлайн төлем', 'тапсырыстар тарихы'],
      },
      {
        slug: 'gp-master',
        title: 'GP Master',
        category: 'Шеберлерге арналған',
        summary: 'Шеберлерге арналған қосымша: өтінімдер, бағыттар, чек-парақтар және есептер.',
        body: 'GP Master шеберлерге тапсырмаларды алуға, объект бойынша мәліметтерді көруге, жұмыстың орындалуын тіркеуге және есеп беруге көмектеседі.',
        features: ['өтінімдер тізімі', 'бағыттар', 'жұмыс чек-парақтары', 'объект бойынша есептер'],
      },
    ],
    timeline: [
      {
        period: '2014',
        title: 'Компанияның негізі қаланды',
        text: 'GP Group Астанадағы жеке учаскелерді көгалдандырудан бастады.',
        achievements: ['Алғашқы мамандар тобы', 'Алғашқы меншікті питомник'],
      },
      {
        period: '2018',
        title: 'Корпоративтік жобаларға шығу',
        text: 'Компания командасын кеңейтіп, ірі коммерциялық объектілермен жұмыс істей бастады.',
        achievements: ['50-ден астам жүзеге асырылған жоба', 'Меншікті техника паркі'],
      },
      {
        period: '2023',
        title: 'GP Service цифрлық экожүйесі',
        text: 'Клиенттер мен шеберлерге арналған мобильді қосымшалар және бірыңғай CMS-платформа іске қосылды.',
        achievements: ['GP Service және GP Master қосымшалары', 'Қазақстанның 12 қаласында жұмыс'],
      },
    ],
    faq: [
      { question: 'Көгалдандыру құны қалай есептеледі?', answer: 'Құны аудан, жұмыс құрамы және таңдалған өсімдіктерге байланысты — смета жұмыс басталмас бұрын келісіледі.', category: 'озеленение' },
      { question: 'Көгалдандыруға кепілдік бересіздер ме?', answer: 'Иә, өсімдіктердің тамыр жаюы мен жұмыс сапасына шартта тіркелген кепілдік беріледі.', category: 'озеленение' },
    ],
    documents: [
      { title: 'Ландшафттық жұмыстарды жүргізуге лицензия', category: 'озеленение' },
      { title: 'Автосуару жүйелерінің сәйкестік сертификаты', category: 'автополив' },
    ],
    partners: [
      { name: 'Серіктес 1', link: '' },
      { name: 'Серіктес 2', link: '' },
    ],
  },
  ui: {
    cardMediaLabel: (title) => `Медиа: ${title}`,
    cardMore: 'Толығырақ',
    galleryCategoryLabel: (title) => `Санат: ${title}`,
    newsCardLabel: 'Компания жаңалықтары',
    contactForm: {
      name: 'Аты-жөні',
      phone: 'Телефон',
      email: 'Email',
      serviceType: 'Қызмет түрі',
      city: 'Қала',
      message: 'Хабарлама',
      submitting: 'Жіберілуде...',
      submit: 'Өтінім жіберу',
      successStatus: 'Өтінім жіберілді. Сізбен хабарласамыз.',
      errorStatus: 'Өтінімді жіберу мүмкін болмады. Backend қосулы екенін тексеріп, қайта көріңіз.',
      methodQuestion: 'Сізбен қалай байланысайық?',
      methodWhatsapp: 'WhatsApp',
      methodCall: 'Оператор қоңырауы',
      methodEmail: 'Email',
      sendAnother: 'Тағы бір өтінім жіберу',
    },
    contactLabels: {
      phone: 'Телефон',
      email: 'Email',
      address: 'Мекенжай',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
      telegram: 'Telegram',
      tiktok: 'TikTok',
      youtube: 'YouTube',
      twoGis: '2GIS',
    },
    footer: {
      text: 'GP Group. Корпоративтік портал және мобильді қосымшалар.',
      localesConnected: 'RU / KZ / EN қосылған',
      seoFast: 'SEO + жылдам жүктелу',
    },
    phoneMockup: {
      defaultCategory: 'GP App',
      devScreenshotNote: 'dev: скриншотты CMS арқылы жүктеуге болады',
      qrLabel: 'Жүктеп алуға арналған QR-код',
    },
    floatingContact: {
      whatsappLabel: 'WhatsApp-қа жазу',
      phoneLabel: 'Қоңырау шалу',
    },
    documentsLabel: 'Сертификаттар мен құжаттар',
    partnersLabel: 'Серіктестер',
    viewAllProjects: 'Барлық жобалар',
    projectFilterAll: 'Барлығы',
  },
  career: {
    eyebrow: 'Мансап',
    title: 'Бізбен бірге жұмыс істеңіз',
    text: 'GP Group-тың ашық вакансиялары және резюме жіберу формасы.',
    applyButton: 'Үміткер болу',
    emptyLabel: 'Вакансиялар',
    emptyState: 'Қазір ашық вакансия жоқ — резюмеңізді қалдырыңыз, лайықты орын пайда болғанда хабарласамыз.',
    resumeTag: 'Резюме',
    form: {
      title: 'Резюме жіберу',
      name: 'Аты-жөні',
      phone: 'Телефон',
      email: 'Email',
      resume: 'Резюме файлы (PDF, DOC)',
      message: 'Түсініктеме',
      submitting: 'Жіберілуде...',
      submit: 'Резюме жіберу',
      successStatus: 'Резюме жіберілді, рахмет!',
      errorStatus: 'Резюме жіберу мүмкін болмады. Қайта көріңіз.',
    },
  },
  detail: {
    labels: {
      banner: 'Баннер',
      page: 'Бет',
      service: 'Қызмет',
      project: 'Жоба',
      gallery: 'Галерея',
      application: 'Қосымшалар',
      product_category: 'Дүкен санаты',
      product: 'Тауар',
      news: 'Жаңалық',
      testimonial: 'Пікір',
      vacancy: 'Бос орын',
      contact: 'Байланыс',
      seo: 'SEO',
      timeline_item: 'Компания тарихы',
      faq: 'Сұрақ-жауап',
      document: 'Құжат',
      partner: 'Серіктес',
      city: 'Қала',
    },
    loading: 'Жүктелуде...',
    notFound: 'Материал табылмады',
    apiError: 'API қатесі:',
    backHome: 'Басты бетке',
    back: 'Артқа',
    description: 'Сипаттама',
    descriptionEmpty: 'Сипаттама әлі толтырылмаған.',
    workItems: 'Жұмыстар тізімі',
    attributes: 'Сипаттамалар',
    attributesEmpty: 'Сипаттамалар әлі толтырылмаған.',
    gallery: 'Галерея',
    galleryEmpty: 'Галерея әлі толтырылмаған.',
    mainMediaLabel: (title) => `Негізгі медиа: ${title}`,
    beforeAfter: { before: 'Дейін', after: 'Кейін' },
    reviewsTitle: 'Осы қызмет туралы пікірлер',
    faqTitle: 'Жиі қойылатын сұрақтар',
    documentsTitle: 'Құжаттар мен сертификаттар',
  },
};

const en: TranslationShape = {
  nav: [
    ['Home', '#hero'],
    ['About', '#о-компании'],
    ['Projects', '#проекты'],
    ['Services', '#услуги'],
    ['Apps', '#приложения'],
    ['Shop', '#магазин'],
    ['News', '#новости'],
    ['Contacts', '#contacts'],
  ],
  header: {
    tagline: 'Service ecosystem',
    cta: 'Get in touch',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    badge: 'Premium-tier corporate portal',
    title: 'GP Group builds a technology-driven green environment for cities and businesses',
    summary: 'Services, completed projects, mobile apps, a shop and a digital service — all in one CMS-powered platform.',
    buttonText: 'Our projects',
    mediaLabel: 'Video banner / dynamic homepage background',
  },
  sections: {
    advantages: {
      eyebrow: 'Why GP',
      title: 'Advantages of working with us',
      text: 'Full-cycle service from concept to seasonal maintenance — backed by a guarantee and our own resources.',
    },
    about: {
      eyebrow: 'About the company',
      title: 'A reliable service ecosystem for projects of any scale',
      text: 'History, mission, values, team, certificates, partners and our way of working are all managed through the CMS.',
    },
    services: {
      eyebrow: 'Services',
      title: 'GP Group services',
      text: 'A full range of landscaping, irrigation and grounds-maintenance work — see the details of each service.',
    },
    projects: {
      eyebrow: 'Portfolio',
      title: 'Company projects',
      text: 'Filters, specifications, scope of work, photos and video are all powered by the CMS.',
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Photos, video, drone footage and workflow',
      text: 'Completed projects, equipment and our specialists at work.',
    },
    shop: {
      eyebrow: 'Shop',
      title: 'Products for your garden and grounds',
      text: 'Plants, equipment and supplies — categories, new arrivals and special offers.',
    },
    news: {
      eyebrow: 'News & reviews',
      title: 'Company communications and client trust',
      text: 'News and reviews are loaded through the public API.',
    },
    contacts: {
      eyebrow: 'Contacts',
      title: 'Leave a request for a project or service',
      text: 'Contact details and the request form are connected to the backend.',
    },
    applications: {
      eyebrow: 'Apps',
      title: 'GP mobile products',
      text: 'GP Service for clients and GP Master for field technicians are each managed as separate CMS entries.',
    },
  },
  data: {
    heroStats: [
      { value: '120+', label: 'completed projects' },
      { value: '80+', label: 'corporate clients' },
      { value: '450,000 m²', label: 'landscaped' },
      { value: '65+', label: 'specialists' },
      { value: '12', label: 'cities served' },
    ],
    advantages: [
      {
        title: 'Guaranteed results',
        description: 'Deadlines and scope are fixed in the contract; we hand over the finished site with a signed act and warranty service.',
      },
      {
        title: 'Our own equipment and nursery',
        description: 'No dependence on subcontractors — our own machinery, tools and plants grown in our own nursery.',
      },
      {
        title: 'GP Service and GP Master',
        description: 'Requests, statuses and site reports — right inside the mobile apps for clients and field technicians.',
      },
      {
        title: 'A complete, end-to-end approach',
        description: 'From concept and design through landscaping, irrigation and seasonal maintenance — handled by one team.',
      },
      {
        title: 'Working across the country',
        description: "We deliver projects in Astana, Almaty, Shymkent and other cities across Kazakhstan.",
      },
      {
        title: 'Transparent pricing',
        description: 'The estimate is agreed upfront — no hidden costs once work is underway.',
      },
    ],
    values: [
      'Full accountability for the result',
      'Technology-driven processes and transparent timelines',
      'Premium visual presentation of every project',
      'A scalable service infrastructure',
    ],
    services: [
      { slug: 'озеленение', title: 'Landscaping', description: 'Comprehensive greening of sites, public spaces and private properties.' },
      { slug: 'автополив', title: 'Automatic irrigation', description: 'Design and installation of automated irrigation systems, with ongoing maintenance.' },
      { slug: 'газон', title: 'Lawns', description: 'Rolled and seeded lawn installation, restoration and seasonal care.' },
      { slug: 'ландшафтный-дизайн', title: 'Landscape design', description: 'Original concepts, visualizations, working drawings and full implementation support.' },
      { slug: 'ассенизация', title: 'Septic & waste services', description: 'Service work for private homes, residential communities and commercial sites.' },
      { slug: 'фильтрация-воды', title: 'Water filtration', description: 'Selection, installation and maintenance of water treatment and purification systems.' },
      { slug: 'благоустройство', title: 'Site improvement', description: 'Pathways, surfacing, lighting, small architectural features and a complete environment.' },
      { slug: 'обслуживание-участков', title: 'Grounds maintenance', description: 'Regular upkeep, seasonal work and on-demand specialist call-outs through the mobile apps.' },
    ],
    projects: [
      {
        title: 'Green Residence',
        city: 'Astana',
        year: '2025',
        area: '18,000 m²',
        category: 'Residential complexes',
        duration: '72 days',
        works: ['landscaping', 'irrigation', 'lawn', 'lighting'],
        description: 'Premium courtyard improvement with multi-tier landscaping and automated upkeep.',
      },
      {
        title: 'Business Park GP',
        city: 'Almaty',
        year: '2024',
        area: '26,500 m²',
        category: 'Commercial properties',
        duration: '94 days',
        works: ['landscape design', 'site improvement', 'drainage', 'service'],
        description: 'Comprehensive green-space design for a business cluster, complete with pedestrian routes and rest areas.',
      },
      {
        title: 'Aqua Line',
        city: 'Shymkent',
        year: '2024',
        area: '9,200 m²',
        category: 'Engineering solutions',
        duration: '38 days',
        works: ['water filtration', 'irrigation', 'maintenance'],
        description: 'Engineering upgrade of the site with water filtration and precision irrigation control.',
      },
    ],
    galleryCategories: ['Photos', 'Video', 'Drone', 'Workflow', 'Equipment', 'Nursery'],
    appFeatures: ['order services', 'order products', 'track your order', 'online payment', 'call a specialist', 'order history'],
    news: [
      "New GP Group projects across Kazakhstan's regions",
      'Next-generation automatic irrigation technology',
      'Seasonal offers for private properties',
    ],
    testimonials: [
      {
        name: 'A BI-scale developer',
        role: 'Corporate client',
        text: 'The team covered the full cycle — from concept through to ongoing site maintenance.',
      },
      {
        name: 'Private residence owner',
        role: 'App user',
        text: 'The app makes it easy to call a specialist, pay for an order and see the full service history.',
      },
    ],
    quickContacts: [
      { label: 'WhatsApp', value: '+7 700 000 00 00' },
      { label: 'Email', value: 'info@gpservice.kz' },
      { label: 'Cities', value: 'Kazakhstan' },
    ],
    applications: [
      {
        slug: 'gp-service',
        title: 'GP Service',
        category: 'For clients',
        summary: 'An app for clients: services, products, payment and order history.',
        body: 'GP Service helps clients choose a service, order products, pay for an order and view their service history.',
        features: ['order services', 'order products', 'online payment', 'order history'],
      },
      {
        slug: 'gp-master',
        title: 'GP Master',
        category: 'For technicians',
        summary: 'An app for field technicians: requests, routes, checklists and reports.',
        body: 'GP Master helps technicians receive tasks, see site details, log completed work and submit reports.',
        features: ['request list', 'routes', 'work checklists', 'site reports'],
      },
    ],
    timeline: [
      {
        period: '2014',
        title: 'Company founded',
        text: 'GP Group starts out landscaping private properties in Astana.',
        achievements: ['First team of specialists', 'First in-house plant nursery'],
      },
      {
        period: '2018',
        title: 'Moving into corporate projects',
        text: 'The company grows its team and takes on large commercial sites.',
        achievements: ['50+ completed projects', 'Own fleet of equipment'],
      },
      {
        period: '2023',
        title: 'The GP Service digital ecosystem',
        text: 'Launch of mobile apps for clients and technicians, and a single CMS platform for the site.',
        achievements: ['GP Service and GP Master apps', 'Active in 12 cities across Kazakhstan'],
      },
    ],
    faq: [
      { question: 'How is the cost of landscaping calculated?', answer: 'Cost depends on area, scope of work and chosen plants — the estimate is agreed before work begins.', category: 'озеленение' },
      { question: 'Do you guarantee your landscaping work?', answer: 'Yes, plant survival and workmanship are guaranteed under the contract terms.', category: 'озеленение' },
    ],
    documents: [
      { title: 'License for landscaping works', category: 'озеленение' },
      { title: 'Irrigation systems compliance certificate', category: 'автополив' },
    ],
    partners: [
      { name: 'Partner 1', link: '' },
      { name: 'Partner 2', link: '' },
    ],
  },
  ui: {
    cardMediaLabel: (title) => `Media: ${title}`,
    cardMore: 'Learn more',
    galleryCategoryLabel: (title) => `Category: ${title}`,
    newsCardLabel: 'Company news',
    contactForm: {
      name: 'Name',
      phone: 'Phone',
      email: 'Email',
      serviceType: 'Service type',
      city: 'City',
      message: 'Message',
      submitting: 'Sending...',
      submit: 'Send request',
      successStatus: "Your request has been sent. We'll be in touch.",
      errorStatus: "Couldn't send the request. Check that the backend is running and try again.",
      methodQuestion: 'How should we contact you?',
      methodWhatsapp: 'WhatsApp',
      methodCall: 'Operator call',
      methodEmail: 'Email',
      sendAnother: 'Send another request',
    },
    contactLabels: {
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
      telegram: 'Telegram',
      tiktok: 'TikTok',
      youtube: 'YouTube',
      twoGis: '2GIS',
    },
    footer: {
      text: 'GP Group. Corporate portal and mobile apps.',
      localesConnected: 'RU / KZ / EN connected',
      seoFast: 'SEO + fast loading',
    },
    phoneMockup: {
      defaultCategory: 'GP App',
      devScreenshotNote: 'dev: upload a screenshot via the CMS',
      qrLabel: 'QR code to download',
    },
    floatingContact: {
      whatsappLabel: 'Message on WhatsApp',
      phoneLabel: 'Call us',
    },
    documentsLabel: 'Certificates and documents',
    partnersLabel: 'Partners',
    viewAllProjects: 'All projects',
    projectFilterAll: 'All',
  },
  career: {
    eyebrow: 'Careers',
    title: 'Work with us',
    text: "GP Group's open positions and a resume submission form.",
    applyButton: 'Apply',
    emptyLabel: 'Vacancies',
    emptyState: "There are no open positions right now — send your resume and we'll reach out when a fitting role opens up.",
    resumeTag: 'Resume',
    form: {
      title: 'Send your resume',
      name: 'Name',
      phone: 'Phone',
      email: 'Email',
      resume: 'Resume file (PDF, DOC)',
      message: 'Comment',
      submitting: 'Sending...',
      submit: 'Send resume',
      successStatus: 'Resume sent, thank you!',
      errorStatus: "Couldn't send the resume. Please try again.",
    },
  },
  detail: {
    labels: {
      banner: 'Banner',
      page: 'Page',
      service: 'Service',
      project: 'Project',
      gallery: 'Gallery',
      application: 'App',
      product_category: 'Shop category',
      product: 'Product',
      news: 'News',
      testimonial: 'Testimonial',
      vacancy: 'Vacancy',
      contact: 'Contact',
      seo: 'SEO',
      timeline_item: 'Timeline slide',
      faq: 'FAQ',
      document: 'Document',
      partner: 'Partner',
      city: 'City',
    },
    loading: 'Loading...',
    notFound: 'Content not found',
    apiError: 'API returned an error:',
    backHome: 'Back home',
    back: 'Back',
    description: 'Description',
    descriptionEmpty: 'No description yet.',
    workItems: 'Scope of work',
    attributes: 'Specifications',
    attributesEmpty: 'No specifications yet.',
    gallery: 'Gallery',
    galleryEmpty: 'The gallery is empty for now.',
    mainMediaLabel: (title) => `Main media: ${title}`,
    beforeAfter: { before: 'Before', after: 'After' },
    reviewsTitle: 'Reviews about this service',
    faqTitle: 'Frequently asked questions',
    documentsTitle: 'Documents and certificates',
  },
};

export const translations: Record<Locale, TranslationShape> = { ru, kz, en };

export function t(locale: string): TranslationShape {
  return translations[locale as Locale] ?? translations.ru;
}
