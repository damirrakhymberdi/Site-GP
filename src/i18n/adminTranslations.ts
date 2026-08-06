import type { ApplicationStatus, ContentStatus, ContentType } from '../types/cms';
import type { Locale } from './translations';

export interface AdminSectionCopy {
  label: string;
  description: string;
}

export interface AdminTranslationShape {
  login: {
    title: string;
    subtitle: string;
    emailLabel: string;
    passwordLabel: string;
    submit: string;
    defaultError: string;
  };
  sections: Record<string, AdminSectionCopy>;
  pagePresets: Record<string, string>;
  header: {
    brand: string;
    title: string;
    subtitle: string;
    logout: string;
    openMenu: string;
    closeMenu: string;
  };
  messages: {
    contentUpdated: string;
    contentCreated: string;
    fileUploaded: string;
    confirmDelete: string;
  };
  editor: {
    syncBreakTitle: string;
    syncBreakBody: (slug: string, details: string) => string;
    siteDataTitle: string;
    siteDataSubtitle: string;
    noDescription: string;
    editThisData: string;
    allRecords: string;
    editSingleton: string;
    createRecord: string;
    edit: string;
    delete: string;
    emptySiteData: string;
    loading: string;
    editableVersion: string;
    fallbackSource: string;
    dbSource: string;
  };
  media: {
    eyebrow: string;
    title: string;
    subtitle: string;
    altPlaceholder: string;
    folderPhoto: string;
    folderVideo: string;
    folderDocs: string;
    upload: string;
  };
  applications: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  form: {
    editing: string;
    newItem: string;
    sectionPrefix: string;
    publishedNotice: string;
    slugLabel: string;
    noMainMedia: string;
    mainMedia: string;
    gallery: string;
    save: string;
    fields: {
      titleDefault: string;
      summaryDefault: string;
      bodyDefault: string;
      workItemsList: string;
      home: {
        title: string;
        summary: string;
        body: string;
        projectsCount: string;
        specialistsCount: string;
        landscapingArea: string;
        buttonText: string;
        buttonLink: string;
        videoBackground: string;
      };
      about: { title: string; summary: string; body: string; mission: string; vision: string; historyText: string };
      apps: {
        title: string;
        summary: string;
        body: string;
        category: string;
        features: string;
        appStoreLink: string;
        googlePlayLink: string;
        webLink: string;
        qrCode: string;
        status: string;
        statusActive: string;
        statusDevelopment: string;
        orderIndex: string;
      };
      shop: { title: string; summary: string; body: string };
      shopCategories: { title: string; summary: string; body: string };
      news: { title: string; summary: string; body: string; isPublished: string };
      projects: {
        city: string;
        year: string;
        area: string;
        category: string;
        isFeatured: string;
        featuredOrder: string;
        beforeImage: string;
        afterImage: string;
      };
      shared: { category: string; price: string; categoryId: string; isPopular: string; isActive: string; orderIndex: string };
      contacts: {
        phone: string;
        email: string;
        address: string;
        mapLink: string;
        instagram: string;
        whatsapp: string;
        telegram: string;
        tiktok: string;
        youtube: string;
        twoGisLink: string;
      };
      seo: { title: string; description: string; keywords: string };
      timeline: { title: string; summary: string; body: string; achievements: string; template: string };
      faq: { title: string; summary: string };
      partners: { link: string };
      cities: { lat: string; lng: string; region: string };
      booleanYes: string;
      booleanNo: string;
    };
  };
  statusLabels: Record<ContentStatus, string>;
  typeLabels: Record<ContentType, string>;
  applicationStatusLabels: Record<ApplicationStatus, string>;
}

const ru: AdminTranslationShape = {
  login: {
    title: 'Вход администратора',
    subtitle: 'Панель управления скрыта от публичного сайта и доступна только по логину и паролю.',
    emailLabel: 'Email',
    passwordLabel: 'Пароль',
    submit: 'Войти',
    defaultError: 'Ошибка входа',
  },
  sections: {
    home: { label: 'Главная страница', description: 'Заголовок, подзаголовок, фон, видеофон, счетчики и кнопка главного экрана' },
    about: { label: 'О компании', description: 'Описание компании, миссия, видение, история и изображение' },
    texts: { label: 'Тексты разделов', description: 'Заголовки и описания остальных блоков главной страницы' },
    services: { label: 'Услуги', description: 'Карточки услуг и страницы услуг' },
    projects: { label: 'Проекты', description: 'Портфолио, характеристики, работы и галерея' },
    gallery: { label: 'Галерея', description: 'Фото, видео, drone, техника и процесс' },
    apps: { label: 'Приложения', description: 'Мобильные продукты: описания, преимущества, ссылки и скриншоты' },
    shopCategories: { label: 'Категории магазина', description: 'Категории товаров магазина' },
    shop: { label: 'Товары', description: 'Товары, цены, популярность, активность и порядок' },
    news: { label: 'Новости', description: 'Новости, акции, выставки и технологии' },
    reviews: { label: 'Отзывы', description: 'Отзывы клиентов и компаний' },
    jobs: { label: 'Карьера', description: 'Вакансии и карьерные страницы' },
    contacts: { label: 'Контакты', description: 'Телефоны, email, WhatsApp, адреса и соцсети' },
    seo: { label: 'SEO', description: 'Meta title, description, keywords и Open Graph' },
    media: { label: 'Медиафайлы', description: 'Загрузка и выбор изображений, видео и документов' },
    applications: { label: 'Заявки', description: 'Заявки с публичной формы сайта' },
    timeline: { label: 'История компании', description: 'Слайды таймлайна: дата, текст, медиа и достижения' },
    faq: { label: 'Вопрос-ответ', description: 'FAQ, привязанные к услугам через категорию (slug услуги)' },
    documents: { label: 'Документы', description: 'Сертификаты, лицензии и файлы, привязанные к услугам' },
    partners: { label: 'Партнеры', description: 'Логотипы и ссылки партнерских компаний' },
    cities: { label: 'Города', description: 'Города для карты Казахстана и привязки проектов' },
  },
  pagePresets: {
    services: 'Услуги',
    projects: 'Проекты',
    gallery: 'Галерея',
    applications: 'Приложения',
    shop: 'Магазин',
    news: 'Новости',
    contacts: 'Контакты',
  },
  header: {
    brand: 'GP CMS',
    title: 'Панель контент-менеджера',
    subtitle: 'Новые материалы сразу создаются опубликованными. Черновики сохраняются в базе, но не показываются на сайте.',
    logout: 'Выйти',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
  },
  messages: {
    contentUpdated: 'Контент обновлен.',
    contentCreated: 'Контент создан.',
    fileUploaded: 'Файл загружен.',
    confirmDelete: 'Удалить материал?',
  },
  editor: {
    syncBreakTitle: 'Найден разрыв синхронизации',
    syncBreakBody: (slug, details) => `Slug \`${slug}\` существует, но сохранен в другом типе: ${details}. Сайт этот материал не использует в текущем разделе.`,
    siteDataTitle: 'Данные с сайта (текущие)',
    siteDataSubtitle: 'Это то, что сейчас реально читает публичный сайт.',
    noDescription: 'Без описания',
    editThisData: 'Редактировать эти данные',
    allRecords: 'Все записи в CMS',
    editSingleton: 'Редактировать singleton',
    createRecord: 'Создать запись',
    edit: 'Редактировать',
    delete: 'Удалить',
    emptySiteData: 'Сайт сейчас не получает опубликованные записи этого типа.',
    loading: 'Загрузка данных...',
    editableVersion: 'Редактируемая версия',
    fallbackSource: 'fallback фронтенда, не в базе',
    dbSource: 'из базы',
  },
  media: {
    eyebrow: 'Медиафайлы',
    title: 'Загрузка и выбор файлов',
    subtitle: 'Эти файлы можно выбрать как главное изображение или галерею в любом разделе контента.',
    altPlaceholder: 'Alt / описание',
    folderPhoto: 'Фото',
    folderVideo: 'Видео',
    folderDocs: 'Документы',
    upload: 'Загрузить',
  },
  applications: {
    eyebrow: 'Заявки',
    title: 'Заявки с сайта',
    subtitle: 'Данные сохраняются в таблицу applications, здесь можно менять статус обработки.',
  },
  form: {
    editing: 'Редактирование',
    newItem: 'Новый материал',
    sectionPrefix: 'Раздел: ',
    publishedNotice: 'На сайте отображаются только материалы со статусом "Опубликовано".',
    slugLabel: 'Slug / системное имя',
    noMainMedia: 'Нет',
    mainMedia: 'Главное медиа',
    gallery: 'Галерея',
    save: 'Сохранить',
    fields: {
      titleDefault: 'Название',
      workItemsList: 'Список пунктов (работы или особенности) через запятую',
      summaryDefault: 'Краткое описание',
      bodyDefault: 'Основной текст',
      home: {
        title: 'Заголовок главной страницы',
        summary: 'Подзаголовок',
        body: 'Дополнительный текст',
        projectsCount: 'Количество проектов',
        specialistsCount: 'Количество специалистов',
        landscapingArea: 'Площадь озеленения',
        buttonText: 'Текст кнопки',
        buttonLink: 'Ссылка кнопки',
        videoBackground: 'Видео-фон URL',
      },
      about: {
        title: 'Заголовок раздела',
        summary: 'Описание',
        body: 'История / основной текст',
        mission: 'Миссия',
        vision: 'Видение',
        historyText: 'История компании',
      },
      apps: {
        title: 'Название приложения',
        summary: 'Краткое описание',
        body: 'Полное описание',
        category: 'Аудитория приложения',
        features: 'Преимущества через запятую',
        appStoreLink: 'Ссылка App Store',
        googlePlayLink: 'Ссылка Google Play',
        webLink: 'Web-ссылка',
        qrCode: 'QR-код (URL изображения)',
        status: 'Статус',
        statusActive: 'Активно',
        statusDevelopment: 'В разработке',
        orderIndex: 'Порядок сортировки',
      },
      shop: { title: 'Название товара', summary: 'Краткое описание товара', body: 'Описание товара' },
      shopCategories: { title: 'Название категории', summary: 'Описание категории', body: 'Дополнительный текст' },
      news: { title: 'Заголовок новости', summary: 'Краткое описание', body: 'Полный текст новости', isPublished: 'Публиковать новость' },
      projects: {
        city: 'Город',
        year: 'Год',
        area: 'Площадь',
        category: 'Категория',
        isFeatured: 'Избранный проект',
        featuredOrder: 'Порядок среди избранных',
        beforeImage: 'Фото "До" (URL медиафайла)',
        afterImage: 'Фото "После" (URL медиафайла)',
      },
      shared: {
        category: 'Категория',
        price: 'Цена',
        categoryId: 'ID категории',
        isPopular: 'Популярный товар',
        isActive: 'Активно',
        orderIndex: 'Порядок сортировки',
      },
      contacts: {
        phone: 'Телефон',
        email: 'Email',
        address: 'Адрес',
        mapLink: 'Ссылка на карту',
        instagram: 'Instagram',
        whatsapp: 'WhatsApp',
        telegram: 'Telegram',
        tiktok: 'TikTok',
        youtube: 'YouTube',
        twoGisLink: 'Ссылка 2GIS',
      },
      seo: { title: 'Meta title', description: 'Meta description', keywords: 'Keywords через запятую' },
      timeline: {
        title: 'Заголовок слайда',
        summary: 'Дата / период',
        body: 'Текст слайда',
        achievements: 'Достижения через запятую',
        template: 'Вариант оформления',
      },
      faq: { title: 'Вопрос', summary: 'Ответ' },
      partners: { link: 'Ссылка на сайт партнера' },
      cities: { lat: 'Широта (lat)', lng: 'Долгота (lng)', region: 'Регион' },
      booleanYes: 'Да',
      booleanNo: 'Нет',
    },
  },
  statusLabels: {
    draft: 'Черновик',
    published: 'Опубликовано',
    archived: 'Архив',
  },
  typeLabels: {
    banner: 'Баннер',
    page: 'Текст сайта',
    service: 'Услуга',
    project: 'Проект',
    gallery: 'Галерея',
    application: 'Приложение',
    product_category: 'Категория магазина',
    product: 'Товар',
    news: 'Новость',
    testimonial: 'Отзыв',
    vacancy: 'Вакансия',
    contact: 'Контакт',
    seo: 'SEO',
    timeline_item: 'Слайд истории',
    faq: 'Вопрос-ответ',
    document: 'Документ',
    partner: 'Партнер',
    city: 'Город',
  },
  applicationStatusLabels: {
    new: 'Новая',
    in_progress: 'В работе',
    done: 'Завершена',
    rejected: 'Отклонена',
  },
};

const kz: AdminTranslationShape = {
  login: {
    title: 'Әкімші кірісі',
    subtitle: 'Басқару панелі публичный сайттан жасырын және тек логин мен пароль арқылы қолжетімді.',
    emailLabel: 'Email',
    passwordLabel: 'Пароль',
    submit: 'Кіру',
    defaultError: 'Кіру қатесі',
  },
  sections: {
    home: { label: 'Басты бет', description: 'Тақырып, тақырыпша, фон, видео-фон, санауыштар және басты экран батырмасы' },
    about: { label: 'Компания туралы', description: 'Компания сипаттамасы, миссия, көзқарас, тарих және сурет' },
    texts: { label: 'Бөлім мәтіндері', description: 'Басты беттің қалған блоктарының тақырыптары мен сипаттамалары' },
    services: { label: 'Қызметтер', description: 'Қызмет карточкалары мен қызмет беттері' },
    projects: { label: 'Жобалар', description: 'Портфолио, сипаттамалар, жұмыстар және галерея' },
    gallery: { label: 'Галерея', description: 'Фото, видео, drone, техника және үдеріс' },
    apps: { label: 'Қосымшалар', description: 'Мобильді өнімдер: сипаттамалар, артықшылықтар, сілтемелер және скриншоттар' },
    shopCategories: { label: 'Дүкен санаттары', description: 'Дүкен тауарларының санаттары' },
    shop: { label: 'Тауарлар', description: 'Тауарлар, бағалар, танымалдық, белсенділік және реті' },
    news: { label: 'Жаңалықтар', description: 'Жаңалықтар, акциялар, көрмелер және технологиялар' },
    reviews: { label: 'Пікірлер', description: 'Клиенттер мен компаниялардың пікірлері' },
    jobs: { label: 'Мансап', description: 'Бос орындар және мансап беттері' },
    contacts: { label: 'Байланыстар', description: 'Телефондар, email, WhatsApp, мекенжайлар және әлеуметтік желілер' },
    seo: { label: 'SEO', description: 'Meta title, description, keywords және Open Graph' },
    media: { label: 'Медиафайлдар', description: 'Сурет, видео және құжаттарды жүктеу және таңдау' },
    applications: { label: 'Өтінімдер', description: 'Сайттың ашық формасынан келген өтінімдер' },
    timeline: { label: 'Компания тарихы', description: 'Таймлайн слайдтары: дата, мәтін, медиа және жетістіктер' },
    faq: { label: 'Сұрақ-жауап', description: 'Қызметтің slug-ы арқылы байланысатын FAQ' },
    documents: { label: 'Құжаттар', description: 'Қызметтерге байланысты сертификаттар, лицензиялар және файлдар' },
    partners: { label: 'Серіктестер', description: 'Серіктес компаниялардың логотиптері мен сілтемелері' },
    cities: { label: 'Қалалар', description: 'Қазақстан картасы мен жобаларды байланыстыру үшін қалалар' },
  },
  pagePresets: {
    services: 'Қызметтер',
    projects: 'Жобалар',
    gallery: 'Галерея',
    applications: 'Қосымшалар',
    shop: 'Дүкен',
    news: 'Жаңалықтар',
    contacts: 'Байланыстар',
  },
  header: {
    brand: 'GP CMS',
    title: 'Контент-менеджер панелі',
    subtitle: 'Жаңа материалдар бірден жарияланған күйде жасалады. Жобалар дерекқорда сақталады, бірақ сайтта көрінбейді.',
    logout: 'Шығу',
    openMenu: 'Мәзірді ашу',
    closeMenu: 'Мәзірді жабу',
  },
  messages: {
    contentUpdated: 'Контент жаңартылды.',
    contentCreated: 'Контент жасалды.',
    fileUploaded: 'Файл жүктелді.',
    confirmDelete: 'Материалды жою керек пе?',
  },
  editor: {
    syncBreakTitle: 'Синхрондау үзілісі табылды',
    syncBreakBody: (slug, details) => `\`${slug}\` slug-ы бар, бірақ басқа түрде сақталған: ${details}. Сайт бұл материалды ағымдағы бөлімде қолданбайды.`,
    siteDataTitle: 'Сайттағы деректер (қазіргі)',
    siteDataSubtitle: 'Бұл — қазір публичный сайт нақты оқып тұрған дерек.',
    noDescription: 'Сипаттама жоқ',
    editThisData: 'Осы деректі өңдеу',
    allRecords: 'CMS-тегі барлық жазбалар',
    editSingleton: 'Singleton-ды өңдеу',
    createRecord: 'Жазба жасау',
    edit: 'Өңдеу',
    delete: 'Жою',
    emptySiteData: 'Сайт қазір бұл түрдегі жарияланған жазбаларды алмай тұр.',
    loading: 'Деректер жүктелуде...',
    editableVersion: 'Өңделетін нұсқа',
    fallbackSource: 'фронтенд fallback, дерекқорда жоқ',
    dbSource: 'дерекқордан',
  },
  media: {
    eyebrow: 'Медиафайлдар',
    title: 'Файлдарды жүктеу және таңдау',
    subtitle: 'Бұл файлдарды кез келген контент бөлімінде негізгі сурет немесе галерея ретінде таңдауға болады.',
    altPlaceholder: 'Alt / сипаттама',
    folderPhoto: 'Фото',
    folderVideo: 'Видео',
    folderDocs: 'Құжаттар',
    upload: 'Жүктеу',
  },
  applications: {
    eyebrow: 'Өтінімдер',
    title: 'Сайттан келген өтінімдер',
    subtitle: 'Деректер applications кестесінде сақталады, мұнда өңдеу статусын өзгертуге болады.',
  },
  form: {
    editing: 'Өңдеу',
    newItem: 'Жаңа материал',
    sectionPrefix: 'Бөлім: ',
    publishedNotice: 'Сайтта тек статусы "Жарияланды" болатын материалдар көрінеді.',
    slugLabel: 'Slug / жүйелік атау',
    noMainMedia: 'Жоқ',
    mainMedia: 'Негізгі медиа',
    gallery: 'Галерея',
    save: 'Сақтау',
    fields: {
      titleDefault: 'Атауы',
      workItemsList: 'Тармақтар тізімі (жұмыстар немесе ерекшеліктер) үтірмен',
      summaryDefault: 'Қысқаша сипаттама',
      bodyDefault: 'Негізгі мәтін',
      home: {
        title: 'Басты беттің тақырыбы',
        summary: 'Тақырыпша',
        body: 'Қосымша мәтін',
        projectsCount: 'Жобалар саны',
        specialistsCount: 'Мамандар саны',
        landscapingArea: 'Көгалдандыру ауданы',
        buttonText: 'Батырма мәтіні',
        buttonLink: 'Батырма сілтемесі',
        videoBackground: 'Видео-фон URL',
      },
      about: {
        title: 'Бөлім тақырыбы',
        summary: 'Сипаттама',
        body: 'Тарих / негізгі мәтін',
        mission: 'Миссия',
        vision: 'Көзқарас',
        historyText: 'Компания тарихы',
      },
      apps: {
        title: 'Қосымша атауы',
        summary: 'Қысқаша сипаттама',
        body: 'Толық сипаттама',
        category: 'Қосымша аудиториясы',
        features: 'Артықшылықтар үтірмен',
        appStoreLink: 'App Store сілтемесі',
        googlePlayLink: 'Google Play сілтемесі',
        webLink: 'Web-сілтеме',
        qrCode: 'QR-код (сурет URL)',
        status: 'Статус',
        statusActive: 'Белсенді',
        statusDevelopment: 'Әзірленуде',
        orderIndex: 'Сұрыптау реті',
      },
      shop: { title: 'Тауар атауы', summary: 'Тауардың қысқаша сипаттамасы', body: 'Тауар сипаттамасы' },
      shopCategories: { title: 'Санат атауы', summary: 'Санат сипаттамасы', body: 'Қосымша мәтін' },
      news: { title: 'Жаңалық тақырыбы', summary: 'Қысқаша сипаттама', body: 'Жаңалықтың толық мәтіні', isPublished: 'Жаңалықты жариялау' },
      projects: {
        city: 'Қала',
        year: 'Жыл',
        area: 'Аудан',
        category: 'Санат',
        isFeatured: 'Таңдаулы жоба',
        featuredOrder: 'Таңдаулылар арасындағы реті',
        beforeImage: '"Дейін" суреті (медиафайл URL)',
        afterImage: '"Кейін" суреті (медиафайл URL)',
      },
      shared: {
        category: 'Санат',
        price: 'Баға',
        categoryId: 'Санат ID',
        isPopular: 'Танымал тауар',
        isActive: 'Белсенді',
        orderIndex: 'Сұрыптау реті',
      },
      contacts: {
        phone: 'Телефон',
        email: 'Email',
        address: 'Мекенжай',
        mapLink: 'Картаға сілтеме',
        instagram: 'Instagram',
        whatsapp: 'WhatsApp',
        telegram: 'Telegram',
        tiktok: 'TikTok',
        youtube: 'YouTube',
        twoGisLink: '2GIS сілтемесі',
      },
      seo: { title: 'Meta title', description: 'Meta description', keywords: 'Keywords үтірмен' },
      timeline: {
        title: 'Слайд тақырыбы',
        summary: 'Дата / кезең',
        body: 'Слайд мәтіні',
        achievements: 'Жетістіктер үтірмен',
        template: 'Безендіру нұсқасы',
      },
      faq: { title: 'Сұрақ', summary: 'Жауап' },
      partners: { link: 'Серіктестің сайтына сілтеме' },
      cities: { lat: 'Ендік (lat)', lng: 'Бойлық (lng)', region: 'Аймақ' },
      booleanYes: 'Иә',
      booleanNo: 'Жоқ',
    },
  },
  statusLabels: {
    draft: 'Жоба',
    published: 'Жарияланды',
    archived: 'Мұрағат',
  },
  typeLabels: {
    banner: 'Баннер',
    page: 'Сайт мәтіні',
    service: 'Қызмет',
    project: 'Жоба',
    gallery: 'Галерея',
    application: 'Қосымша',
    product_category: 'Дүкен санаты',
    product: 'Тауар',
    news: 'Жаңалық',
    testimonial: 'Пікір',
    vacancy: 'Бос орын',
    contact: 'Байланыс',
    seo: 'SEO',
    timeline_item: 'Тарих слайды',
    faq: 'Сұрақ-жауап',
    document: 'Құжат',
    partner: 'Серіктес',
    city: 'Қала',
  },
  applicationStatusLabels: {
    new: 'Жаңа',
    in_progress: 'Жұмыста',
    done: 'Аяқталды',
    rejected: 'Қабылданбады',
  },
};

const en: AdminTranslationShape = {
  login: {
    title: 'Administrator sign-in',
    subtitle: 'The control panel is hidden from the public site and only accessible with a login and password.',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    submit: 'Sign in',
    defaultError: 'Sign-in error',
  },
  sections: {
    home: { label: 'Homepage', description: 'Heading, subheading, background, video background, counters and the hero button' },
    about: { label: 'About the company', description: 'Company description, mission, vision, history and image' },
    texts: { label: 'Section copy', description: 'Headings and descriptions for the other homepage blocks' },
    services: { label: 'Services', description: 'Service cards and service pages' },
    projects: { label: 'Projects', description: 'Portfolio, specifications, scope of work and gallery' },
    gallery: { label: 'Gallery', description: 'Photos, video, drone footage, equipment and workflow' },
    apps: { label: 'Apps', description: 'Mobile products: descriptions, features, links and screenshots' },
    shopCategories: { label: 'Shop categories', description: 'Product categories for the shop' },
    shop: { label: 'Products', description: 'Products, prices, popularity, status and order' },
    news: { label: 'News', description: 'News, promotions, exhibitions and technology' },
    reviews: { label: 'Reviews', description: 'Client and company testimonials' },
    jobs: { label: 'Careers', description: 'Vacancies and career pages' },
    contacts: { label: 'Contacts', description: 'Phone numbers, email, WhatsApp, addresses and social media' },
    seo: { label: 'SEO', description: 'Meta title, description, keywords and Open Graph' },
    media: { label: 'Media library', description: 'Upload and select images, video and documents' },
    applications: { label: 'Leads', description: "Requests submitted through the public site's form" },
    timeline: { label: 'Company history', description: 'Timeline slides: date, text, media and achievements' },
    faq: { label: 'FAQ', description: 'Questions linked to services via category (service slug)' },
    documents: { label: 'Documents', description: 'Certificates, licenses and files linked to services' },
    partners: { label: 'Partners', description: 'Partner company logos and links' },
    cities: { label: 'Cities', description: 'Cities for the Kazakhstan map and project links' },
  },
  pagePresets: {
    services: 'Services',
    projects: 'Projects',
    gallery: 'Gallery',
    applications: 'Apps',
    shop: 'Shop',
    news: 'News',
    contacts: 'Contacts',
  },
  header: {
    brand: 'GP CMS',
    title: 'Content manager panel',
    subtitle: 'New records are published immediately. Drafts are saved in the database but not shown on the site.',
    logout: 'Log out',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  messages: {
    contentUpdated: 'Content updated.',
    contentCreated: 'Content created.',
    fileUploaded: 'File uploaded.',
    confirmDelete: 'Delete this record?',
  },
  editor: {
    syncBreakTitle: 'Sync mismatch found',
    syncBreakBody: (slug, details) => `Slug \`${slug}\` exists but is saved under a different type: ${details}. The site does not use this record in the current section.`,
    siteDataTitle: 'Live site data (current)',
    siteDataSubtitle: "This is what the public site is actually reading right now.",
    noDescription: 'No description',
    editThisData: 'Edit this data',
    allRecords: 'All CMS records',
    editSingleton: 'Edit singleton',
    createRecord: 'Create record',
    edit: 'Edit',
    delete: 'Delete',
    emptySiteData: "The site isn't receiving any published records of this type right now.",
    loading: 'Loading data...',
    editableVersion: 'Editable version',
    fallbackSource: 'frontend fallback, not in DB',
    dbSource: 'from database',
  },
  media: {
    eyebrow: 'Media library',
    title: 'Upload and select files',
    subtitle: 'These files can be picked as the cover image or gallery in any content section.',
    altPlaceholder: 'Alt / description',
    folderPhoto: 'Photos',
    folderVideo: 'Video',
    folderDocs: 'Documents',
    upload: 'Upload',
  },
  applications: {
    eyebrow: 'Leads',
    title: 'Requests from the site',
    subtitle: 'Data is stored in the applications table; you can update the processing status here.',
  },
  form: {
    editing: 'Editing',
    newItem: 'New record',
    sectionPrefix: 'Section: ',
    publishedNotice: 'Only records with "Published" status appear on the site.',
    slugLabel: 'Slug / system name',
    noMainMedia: 'None',
    mainMedia: 'Cover media',
    gallery: 'Gallery',
    save: 'Save',
    fields: {
      titleDefault: 'Title',
      workItemsList: 'List of items (work or features), comma-separated',
      summaryDefault: 'Summary',
      bodyDefault: 'Body text',
      home: {
        title: 'Homepage heading',
        summary: 'Subheading',
        body: 'Additional text',
        projectsCount: 'Number of projects',
        specialistsCount: 'Number of specialists',
        landscapingArea: 'Landscaped area',
        buttonText: 'Button text',
        buttonLink: 'Button link',
        videoBackground: 'Video background URL',
      },
      about: {
        title: 'Section heading',
        summary: 'Description',
        body: 'History / main text',
        mission: 'Mission',
        vision: 'Vision',
        historyText: 'Company history',
      },
      apps: {
        title: 'App name',
        summary: 'Short description',
        body: 'Full description',
        category: 'App audience',
        features: 'Features, comma-separated',
        appStoreLink: 'App Store link',
        googlePlayLink: 'Google Play link',
        webLink: 'Web link',
        qrCode: 'QR code (image URL)',
        status: 'Status',
        statusActive: 'Active',
        statusDevelopment: 'In development',
        orderIndex: 'Sort order',
      },
      shop: { title: 'Product name', summary: 'Short product description', body: 'Product description' },
      shopCategories: { title: 'Category name', summary: 'Category description', body: 'Additional text' },
      news: { title: 'News headline', summary: 'Short description', body: 'Full news text', isPublished: 'Publish this news item' },
      projects: {
        city: 'City',
        year: 'Year',
        area: 'Area',
        category: 'Category',
        isFeatured: 'Featured project',
        featuredOrder: 'Order among featured',
        beforeImage: '"Before" image (media file URL)',
        afterImage: '"After" image (media file URL)',
      },
      shared: {
        category: 'Category',
        price: 'Price',
        categoryId: 'Category ID',
        isPopular: 'Popular product',
        isActive: 'Active',
        orderIndex: 'Sort order',
      },
      contacts: {
        phone: 'Phone',
        email: 'Email',
        address: 'Address',
        mapLink: 'Map link',
        instagram: 'Instagram',
        whatsapp: 'WhatsApp',
        telegram: 'Telegram',
        tiktok: 'TikTok',
        youtube: 'YouTube',
        twoGisLink: '2GIS link',
      },
      seo: { title: 'Meta title', description: 'Meta description', keywords: 'Keywords, comma-separated' },
      timeline: {
        title: 'Slide heading',
        summary: 'Date / period',
        body: 'Slide text',
        achievements: 'Achievements, comma-separated',
        template: 'Layout variant',
      },
      faq: { title: 'Question', summary: 'Answer' },
      partners: { link: "Partner's website link" },
      cities: { lat: 'Latitude (lat)', lng: 'Longitude (lng)', region: 'Region' },
      booleanYes: 'Yes',
      booleanNo: 'No',
    },
  },
  statusLabels: {
    draft: 'Draft',
    published: 'Published',
    archived: 'Archived',
  },
  typeLabels: {
    banner: 'Banner',
    page: 'Site text',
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
  applicationStatusLabels: {
    new: 'New',
    in_progress: 'In progress',
    done: 'Completed',
    rejected: 'Rejected',
  },
};

export const adminTranslations: Record<Locale, AdminTranslationShape> = { ru, kz, en };

export function ta(locale: string): AdminTranslationShape {
  return adminTranslations[locale as Locale] ?? adminTranslations.ru;
}
