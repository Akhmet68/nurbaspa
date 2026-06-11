export type Service = {
  id: string;
  icon: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  category: 'print' | 'photo' | 'polygraphy' | 'extra';
};

export type Branch = {
  id: string;
  title: string;
  address: string;
  workTime: string;
  routeUrl: string;
  whatsappUrl: string;
};

export const brand = {
  name: 'NurBaspa',
  city: 'Астана',
  whatsapp: '+7 700 000 00 00',
  whatsappUrl: 'https://wa.me/77000000000?text=%D0%A1%D0%B0%D0%BB%D0%B5%D0%BC%2C%20NurBaspa!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BE%D1%84%D0%BE%D1%80%D0%BC%D0%B8%D1%82%D1%8C%20%D0%B7%D0%B0%D0%BA%D0%B0%D0%B7.',
  twoGisUrl: 'https://go.2gis.com/rWIGI',
  instagramUrl: '#'
};

export const services: Service[] = [
  { id: 'bw-a4', icon: '📄', name: 'Распечатка документов', description: 'Рефераты, договоры, заявления и учебные материалы без очередей.', price: 20, unit: 'стр.', category: 'print' },
  { id: 'color-a4', icon: '🌈', name: 'Цветная печать', description: 'Яркая печать презентаций, сертификатов и рабочих материалов.', price: 120, unit: 'стр.', category: 'print' },
  { id: 'copy', icon: '🖨️', name: 'Копирование', description: 'Быстрые копии документов в чёрно-белом и цветном формате.', price: 25, unit: 'стр.', category: 'print' },
  { id: 'scan', icon: '📑', name: 'Сканирование', description: 'Оцифровка документов и отправка на почту или мессенджер.', price: 50, unit: 'стр.', category: 'print' },
  { id: 'photo', icon: '🪪', name: 'Фото на документы', description: 'Фото для удостоверения, паспорта, визы, резюме и пропусков.', price: 1200, unit: 'компл.', category: 'photo' },
  { id: 'lamination', icon: '✨', name: 'Ламинирование', description: 'Защита справок, бейджей, сертификатов и учебных карточек.', price: 300, unit: 'A4', category: 'extra' },
  { id: 'binding', icon: '📚', name: 'Переплёт', description: 'Аккуратный переплёт дипломов, курсовых и рабочих отчётов.', price: 600, unit: 'шт.', category: 'extra' },
  { id: 'large', icon: '📐', name: 'Широкоформатная печать', description: 'Чертежи, схемы и плакаты форматов A3, A2 и A1.', price: 450, unit: 'A3', category: 'print' },
  { id: 'cards', icon: '💼', name: 'Визитки', description: 'Лаконичные визитки для специалистов, компаний и мероприятий.', price: 3500, unit: '100 шт.', category: 'polygraphy' },
  { id: 'badges', icon: '🏷️', name: 'Бейджи', description: 'Бейджи для сотрудников, конференций, выставок и учебных проектов.', price: 500, unit: 'шт.', category: 'polygraphy' },
  { id: 'booklets', icon: '📘', name: 'Буклеты', description: 'Промоматериалы для продаж, презентаций и рекламных кампаний.', price: 250, unit: 'шт.', category: 'polygraphy' },
  { id: 'certificates', icon: '🏅', name: 'Сертификаты', description: 'Печать сертификатов, грамот и благодарственных писем.', price: 300, unit: 'шт.', category: 'polygraphy' },
  { id: 'diploma', icon: '🎓', name: 'Дипломные и курсовые', description: 'Распечатка, проверка порядка страниц, обложка и переплёт.', price: 2500, unit: 'работа', category: 'extra' },
  { id: 'urgent', icon: '⚡', name: 'Срочная печать', description: 'Приоритетная подготовка заказа, когда нужно быстро и аккуратно.', price: 500, unit: 'заказ', category: 'extra' }
];

export const branches: Branch[] = [
  {
    id: 'center',
    title: 'NurBaspa — центр',
    address: 'Астана, центральный район — адрес можно заменить в src/data/site.ts',
    workTime: 'Ежедневно 09:00–20:00',
    routeUrl: brand.twoGisUrl,
    whatsappUrl: brand.whatsappUrl
  },
  {
    id: 'students',
    title: 'NurBaspa — рядом с учебными корпусами',
    address: 'Астана, район вузов и колледжей — замените на точный адрес',
    workTime: 'Пн–Сб 09:00–19:00',
    routeUrl: brand.twoGisUrl,
    whatsappUrl: brand.whatsappUrl
  },
  {
    id: 'business',
    title: 'NurBaspa — бизнес-направление',
    address: 'Астана, деловой район — замените на точный адрес',
    workTime: 'Пн–Пт 09:00–18:30',
    routeUrl: brand.twoGisUrl,
    whatsappUrl: brand.whatsappUrl
  }
];

export const reviews = [
  { name: 'Айдана', text: 'Отправила файл заранее, забрала без ожидания. Очень удобно перед парой.', rating: 5 },
  { name: 'Ернар', text: 'Быстро сделали визитки, помогли поправить макет. Сервис на уровне.', rating: 5 },
  { name: 'Мадина', text: 'Нужно было срочно распечатать диплом и переплести. Всё сделали аккуратно.', rating: 5 }
];

export const portfolio = [
  'Фото на документы',
  'Визитки',
  'Бейджи',
  'Буклеты',
  'Сертификаты',
  'Дипломные работы',
  'Широкоформатная печать',
  'Ламинирование'
];

export const faq = [
  ['Можно ли отправить файл заранее?', 'Да. Вы можете загрузить файл через форму или написать в WhatsApp, чтобы заказ подготовили заранее.'],
  ['Можно ли заказать через WhatsApp?', 'Да. WhatsApp доступен из шапки сайта, карточек услуг и мобильной sticky-кнопки.'],
  ['Сколько занимает печать?', 'Обычная распечатка занимает несколько минут. Сложные и срочные заказы рассчитываются отдельно.'],
  ['Делаете ли фото на документы?', 'Да, можно сделать фото на документы для удостоверения, паспорта, визы и других целей.'],
  ['Можно ли распечатать диплом или курсовую?', 'Да, можно распечатать, проверить порядок страниц, сделать обложку и переплёт.'],
  ['Есть ли цветная печать?', 'Да, доступна цветная и чёрно-белая печать.'],
  ['Делаете ли ламинирование?', 'Да, ламинируем документы, сертификаты, карточки и бейджи.'],
  ['Можно ли оплатить картой?', 'Да, способы оплаты можно уточнить при оформлении заказа.'],
  ['Где находятся филиалы?', 'Филиалы указаны в блоке “Филиалы”. Точные адреса можно заменить в файле данных.'],
  ['Можно ли срочно распечатать?', 'Да, для срочных заказов предусмотрена отдельная услуга с приоритетной подготовкой.']
] as const;
