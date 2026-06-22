import type { Lang } from './store'
import type { SectionId } from '@/config/sections'

/** Shape of the content for one language. The interface forces uz/ru parity. */
export interface Dict {
  nav: { about: string; blog: string; contact: string }
  header: { cta: string }
  sidebar: { heading: string }
  /** Trust badges strip under the hero (FDA / AASM / volume / ecosystem). */
  trust: string[]
  sections: Record<SectionId, { label: string; title: string }>
  hero: {
    pill: string
    titlePre: string
    titleAccent: string
    titlePost: string
    sub: string
    ctaPrimary: string
    ctaSecondary: string
    stats: { value: string; label: string }[]
  }
  services: {
    intro: string
    whoTitle: string
    who: string[]
    hsat: { title: string; desc: string; list: string[]; price: string }
    cpap: {
      badge: string
      title: string
      desc: string
      list: string[]
      price: string
    }
    auto: { title: string; desc: string; price: string }
  }
  how: { intro: string; steps: { title: string; text: string }[] }
  why: { points: { strong: string; rest: string }[] }
  pricing: {
    intro: string
    thService: string
    thPrice: string
    rows: [string, string][]
    note: string
    cta: string
  }
  doctors: {
    intro: string
    p1: string
    p2: string
    benefitsHeading: string
    benefits: string[]
    cta: string
  }
  faq: { items: { q: string; a: string }[] }
  cta: { title: string; sub: string; button: string }
  about: {
    title: string
    subtitle: string
    intro: string
    ecoHeading: string
    ecoText: string
    partners: string
    coverageHeading: string
    coverageText: string
    cta: string
  }
  blog: {
    title: string
    subtitle: string
    posts: { title: string; excerpt: string }[]
    soon: string
  }
  contact: {
    title: string
    subtitle: string
    contactCard: string
    botLabel: string
    telLabel: string
    siteLabel: string
    partnersLabel: string
    branchesCard: string
    note: string
    cta: string
  }
  footer: {
    tagline: string
    contactHeading: string
    branchesHeading: string
    pagesHeading: string
    pages: string[]
    copyright: string
  }
  notFound: { text: string; home: string }
  common: { branches: string[]; hours: string }
}

const uz: Dict = {
  nav: { about: 'Biz haqimizda', blog: 'Blog', contact: 'Bog‘lanish' },
  header: { cta: 'Bepul test' },
  sidebar: { heading: 'Bo‘limlar' },
  trust: [
    '1500+ test',
    'WatchPAT — FDA tasdiqlangan',
    'AASM standarti',
    'Sokin Uyqu ekotizimi',
  ],
  sections: {
    xizmatlar: { label: 'Xizmatlar', title: 'Xizmatlarimiz' },
    'qanday-ishlaydi': { label: 'Qanday ishlaydi', title: 'Qanday ishlaydi' },
    afzalliklar: { label: 'Afzalliklar', title: 'Nega UyquLab' },
    narxlar: { label: 'Narxlar', title: 'Shaffof narxlar' },
    shifokorlar: { label: 'Shifokorlar uchun', title: 'Shifokorlar uchun' },
    faq: { label: 'Savol-javob', title: 'Tez-tez beriladigan savollar' },
  },
  hero: {
    pill: 'UyquLab · Sokin Uyqu ekotizimi',
    titlePre: 'Uyqu sifatingizni',
    titleAccent: 'uydan turib',
    titlePost: 'aniqlang',
    sub: 'UyquLab — zamonaviy qurilma yordamida uyda uxlagan holda uyqu diagnostikasi. Klinikaga kelmasdan tashxis qo‘ying.',
    ctaPrimary: '2 daqiqalik bepul test',
    ctaSecondary: 'CPAP haqida bilish',
    stats: [
      { value: '~3 soat', label: 'HSAT natijasi tayyor' },
      { value: 'AASM 2023', label: 'xalqaro standart' },
      { value: '340 000', label: 'so‘mdan · SINOV 3 kun' },
    ],
  },
  services: {
    intro:
      'Uy uyqu testi va CPAP/BiPAP qurilma ijarasi — bir joyda, kasalxonaga bog‘lanmasdan.',
    whoTitle: 'Kim uchun?',
    who: [
      'Xurrak qattiq va doimiy',
      'Tunda nafas to‘xtaydi',
      'Ertalab bosh og‘rig‘i, charchoq',
      'Kun davomida uyqu bosadi',
      'Bosim / qand nazoratdan chiqqan',
    ],
    hsat: {
      title: 'Uy uyqu testi (HSAT)',
      desc: 'Kichik qurilmani (WatchPAT) sizga yetkazamiz. O‘z to‘shagingizda uxlaysiz — qurilma nafas, kislorod, puls va xurrakni qayd etadi.',
      list: [
        'Qulay — uyda, kasalxonasiz',
        'Tez — natija ~3 soatda',
        'Aniq — AASM 2023 standarti',
      ],
      price: 'Uyda 1 950 000 · Klinikada 2 450 000 so‘m',
    },
    cpap: {
      badge: 'Mashhur',
      title: 'CPAP / BiPAP ijarasi',
      desc: 'CPAP — apnoeni davolashning eng samarali usuli. Darhol sotib olmang — avval ijaraga olib sinab ko‘ring.',
      list: [
        'SINOV 3 kun — 340 000 so‘mdan',
        'STANDART 1 oy — to‘liq terapiya',
        'DAVOLANISH 3/6/12 oy — 12 oyda apparat sizniki',
      ],
      price: 'Aksessuar to‘plami ijaraga kiradi',
    },
    auto: {
      title: 'Auto-titratsiya (uyda)',
      desc: 'APAP qurilmasi 7 kun davomida optimal CPAP bosimini avtomatik aniqlaydi — uyda, qulay.',
      price: '600 000 so‘m · CPAP ijarada BEPUL',
    },
  },
  how: {
    intro: 'Uyingizdan chiqmasdan — biz hamma ishni qulay qilamiz.',
    steps: [
      {
        title: 'Murojaat',
        text: 'Telegram orqali yoki bepul STOP-BANG testidan o‘tib yoziling. Operator bog‘lanadi.',
      },
      {
        title: 'Qurilma',
        text: 'Kerakli qurilmani (HSAT yoki CPAP) yetkazamiz va foydalanishni o‘rgatamiz.',
      },
      {
        title: 'Test / terapiya',
        text: 'Uyda, o‘z to‘shagingizda. Hech qanday noqulaylik yo‘q.',
      },
      {
        title: 'Natija',
        text: 'HSAT — xulosa ~3 soatda; CPAP — koordinator kuzatadi va qo‘llab-quvvatlaydi.',
      },
    ],
  },
  why: {
    points: [
      { strong: 'Uyda qulay', rest: 'kasalxonada tunash shart emas.' },
      { strong: 'Sotib olmang, ijaraga oling', rest: 'avval sinab ko‘ring.' },
      { strong: 'Mintaqaviy yetkazish', rest: 'Toshkent, Andijon, Farg‘ona.' },
      { strong: 'Xalqaro standart', rest: 'AASM 2023, Corelmed uskunasi.' },
    ],
  },
  pricing: {
    intro:
      'Bizda hamma narsa ochiq — yashirin to‘lov yo‘q. Asosiy narxlar quyida; to‘liq prays-list so‘rov asosida.',
    thService: 'Xizmat',
    thPrice: 'Narx (so‘m)',
    rows: [
      ['Uy HSAT (WatchPAT)', '1 950 000'],
      ['HSAT — klinikada', '2 450 000'],
      ['CPAP ijara — SINOV (3 kun)', '340 000 dan'],
      ['CPAP ijara — STASIONAR (1 oy)', '1 440 000 dan'],
      ['CPAP ijara — DAVOLANISH 12 (rent-to-own)', '12 970 000 dan'],
      ['Auto-titratsiya (uyda)', '600 000 (ijarada bepul)'],
    ],
    note: 'Garov: CPAP/APAP 2 000 000 · BiPAP 5 000 000 so‘m (qaytariladi). DAVOLANISH 12 da garov yo‘q. Narxlar QQSsiz, qurilma toifasiga qarab o‘zgaradi.',
    cta: 'To‘liq prays-list so‘rash',
  },
  doctors: {
    intro:
      'Kardiolog, endokrinolog, nevrolog yoki terapevtmisiz? Hamkor bo‘ling.',
    p1: 'Bemorlaringizning bir qismida aniqlanmagan uyqu apnoesi (OSA) bo‘lishi mumkin — gipertoniya, diabet va surunkali charchoq bilan bevosita bog‘liq.',
    p2: 'UyquLab bilan siz bemorni uyqu skriningiga yo‘naltirasiz — biz xalqaro standartda tashxis va qurilmani ta’minlaymiz, natija va shifokor xulosasi sizga ham yetkaziladi.',
    benefitsHeading: 'Sizga nima beradi',
    benefits: [
      'Qurilmasiz ham bemorni tekshira olasiz',
      'Xom ma’lumot va xulosa sizga qaytadi',
      'Har yo‘naltirilgan bemor uchun komissiya, oylik hisobot',
    ],
    cta: 'Hamkorlik paketini so‘rash',
  },
  faq: {
    items: [
      {
        q: 'Test og’riqlimi?',
        a: 'Yo’q. Faqat bilak va burmaga kiyiladi. Igna yo’q.',
      },
      {
        q: 'Klinikaga kelish kerakmi?',
        a: 'Yo’q. Qurilmani uyingizga yetkazamiz — o‘z to‘shagingizda uxlaysiz.',
      },
      {
        q: 'Natija kim ko‘radi?',
        a: 'Siz va shifokoringiz. Xulosa AASM standartida tayyorlanadi.',
      },
      {
        q: 'CPAP — bu umrlikmi?',
        a: 'Ko‘p hollarda davolanish davom ettiriladi. Avval ijara bilan sinab ko‘rasiz.',
      },
      {
        q: 'Qurilmani sotib olishim shart?',
        a: 'Yo’q. 12 oylik ijara oxirida qurilma sizniki bo‘ladi.',
      },
      {
        q: 'Garov kerakmi?',
        a: 'Standart tariflarda — ha (CPAP 2 mln, BiPAP 5 mln so’m). 12 oylik tarifda garov yo’q.',
      },
      {
        q: 'Qaysi hududlarda xizmat bor?',
        a: 'Toshkent, Andijon va Farg‘ona vodiysi.',
      },
    ],
  },
  cta: {
    title: 'Xavf darajangizni 2 daqiqada biling',
    sub: 'STOP-BANG — uyqu apnoesi xavfini baholovchi qisqa test. 8 ta savol, anonim.',
    button: 'Testni boshlash',
  },
  about: {
    title: 'UyquLab haqida',
    subtitle:
      'Uyqu apnoesini aniqlash va davolashni har kim uchun qulay qilamiz.',
    intro:
      'UyquLab uy sharoitida uyqu testi va CPAP qurilma ijarasini taklif qiladi — sodda, shaffof va xalqaro standartlarda (AASM 2023).',
    ecoHeading: 'Sokin Uyqu ekotizimi',
    ecoText:
      'UyquLab — Sokin Uyqu (xurrak va apnoyeni davolash markazi) ekotizimining bir qismi. Tibbiy tashxis, davolash va jarrohlik Sokin Uyqu klinikasi orqali; UyquLab esa qurilma va uy skriningini ta’minlaydi.',
    partners:
      'Hamkorlarimiz: Corelmed (tibbiy uskuna), Otolor Academy (ta’lim), Apnologlar Assotsiatsiyasi O‘zbekiston.',
    coverageHeading: 'Mintaqaviy qamrov',
    coverageText:
      'Toshkent, Andijon va Farg‘ona filiallari orqali Farg‘ona vodiysini qamrab olamiz.',
    cta: 'Biz bilan bog‘lanish',
  },
  blog: {
    title: 'Blog',
    subtitle: 'Uyqu salomatligi haqida foydali, ilmiy asoslangan maqolalar.',
    posts: [
      {
        title: 'Xurrak — qachon shifokorga murojaat qilish kerak?',
        excerpt:
          'Vaqti-vaqti bilan xurrak normal, lekin har kechagi baland xurrak nafas yo‘li muammosi belgisi bo‘lishi mumkin. Qaysi belgilarga e’tibor berish kerakligini ko‘rib chiqamiz.',
      },
      {
        title: 'Uy uyqu testi (HSAT) qanday o‘tadi?',
        excerpt:
          'Qurilmani uyga olib ketasiz, o‘z to‘shagingizda uxlaysiz, ertasiga natija ~3 soatda. Jarayonni qadam-baqadam tushuntiramiz.',
      },
      {
        title: 'CPAP haqida 5 ta keng tarqalgan savol',
        excerpt:
          'Moslashish, sayohat, parvarish va xarajat — CPAP haqidagi eng ko‘p so‘raladigan savollarga javob.',
      },
      {
        title: 'Uyqu apnoesi va yurak salomatligi',
        excerpt:
          'Davolanmagan OSA qon bosimi va yurakka qanday ta’sir qiladi — ilmiy bog‘liqlik va profilaktika.',
      },
    ],
    soon: 'Tez orada →',
  },
  contact: {
    title: 'Bog‘lanish',
    subtitle: 'Savollaringiz bormi yoki yozilmoqchimisiz? Biz bilan bog‘laning.',
    contactCard: 'Aloqa',
    botLabel: 'Bot',
    telLabel: 'Tel',
    siteLabel: 'Sayt',
    partnersLabel: 'Hamkorlik',
    branchesCard: 'Filiallar va ish vaqti',
    note: 'Aniq manzillar ishga tushirishda to‘ldiriladi.',
    cta: 'Bepul test orqali yozilish',
  },
  footer: {
    tagline: 'Uy uyqu testi va CPAP ijarasi. Sokin Uyqu ekotizimi.',
    contactHeading: 'Bog‘lanish',
    branchesHeading: 'Filiallar',
    pagesHeading: 'Sahifalar',
    pages: ['Xizmatlar', 'Narxlar', 'Shifokorlar uchun', 'Blog', 'Savol-javob'],
    copyright:
      '© 2026 UyquLab — Uy uyqu testi · HSAT · CPAP · Barcha huquqlar himoyalangan. Sokin Uyqu ekotizimining qismi. Tibbiy tashxis va davolash — Sokin Uyqu klinikasi orqali.',
  },
  notFound: { text: 'Sahifa topilmadi.', home: 'Bosh sahifaga qaytish' },
  common: {
    branches: ['Toshkent', 'Andijon', 'Farg‘ona'],
    hours: 'Du–Sh, 09:00–19:00',
  },
}

const ru: Dict = {
  nav: { about: 'О компании', blog: 'Блог', contact: 'Контакты' },
  header: { cta: 'Бесплатный тест' },
  sidebar: { heading: 'Разделы' },
  trust: [
    '1500+ тестов',
    'WatchPAT — одобрено FDA',
    'Стандарт AASM',
    'Экосистема Sokin Uyqu',
  ],
  sections: {
    xizmatlar: { label: 'Услуги', title: 'Наши услуги' },
    'qanday-ishlaydi': { label: 'Как это работает', title: 'Как это работает' },
    afzalliklar: { label: 'Преимущества', title: 'Почему UyquLab' },
    narxlar: { label: 'Цены', title: 'Прозрачные цены' },
    shifokorlar: { label: 'Врачам', title: 'Врачам' },
    faq: { label: 'Вопросы и ответы', title: 'Часто задаваемые вопросы' },
  },
  hero: {
    pill: 'UyquLab · экосистема Sokin Uyqu',
    titlePre: 'Оцените качество сна,',
    titleAccent: 'не выходя из дома',
    titlePost: '',
    sub: 'UyquLab — диагностика сна в домашних условиях с помощью современного прибора. Пройдите обследование, не приезжая в клинику.',
    ctaPrimary: 'Бесплатный тест за 2 минуты',
    ctaSecondary: 'Узнать о СИПАП',
    stats: [
      { value: '~3 часа', label: 'результат HSAT готов' },
      { value: 'AASM 2023', label: 'международный стандарт' },
      { value: '1500+', label: 'тестов (Ташкент, Андижан, Фергана)' },
    ],
  },
  services: {
    intro:
      'Домашнее исследование сна и аренда аппаратов СИПАП/БиПАП — в одном месте, без госпитализации.',
    whoTitle: 'Кому подходит?',
    who: [
      'Сильный и постоянный храп',
      'Остановки дыхания во сне',
      'Утренние головные боли, усталость',
      'Дневная сонливость',
      'Давление / сахар вне контроля',
    ],
    hsat: {
      title: 'Домашнее исследование сна (HSAT)',
      desc: 'Мы доставим вам компактный прибор (WatchPAT). Вы спите в своей постели — прибор регистрирует дыхание, уровень кислорода, пульс и храп.',
      list: [
        'Удобно — дома, без стационара',
        'Быстро — результат за ~3 часа',
        'Точно — стандарт AASM 2023',
      ],
      price: 'Дома 1 950 000 · В клинике 2 450 000 сум',
    },
    cpap: {
      badge: 'Популярное',
      title: 'Аренда СИПАП / БиПАП',
      desc: 'СИПАП — самый эффективный способ лечения апноэ. Не спешите покупать — сначала возьмите в аренду и попробуйте.',
      list: [
        'ПРОБА 3 дня — от 340 000 сум',
        'СТАНДАРТ 1 месяц — полный курс терапии',
        'ЛЕЧЕНИЕ 3/6/12 мес. — через 12 месяцев аппарат ваш',
      ],
      price: 'Комплект аксессуаров входит в аренду',
    },
    auto: {
      title: 'Результаты объясняются',
      desc: 'Заключение сомнолога готовится по стандарту AASM и передаётся вашему врачу — с подробными разъяснениями.',
      price: 'Включено в стоимость HSAT',
    },
  },
  how: {
    intro: 'Не выходя из дома — мы берём всю работу на себя.',
    steps: [
      {
        title: 'Обращение',
        text: 'Запишитесь через Telegram или пройдите бесплатный опросник STOP-BANG. Оператор свяжется с вами.',
      },
      {
        title: 'Прибор',
        text: 'Доставим нужный прибор (HSAT или СИПАП) и научим им пользоваться.',
      },
      {
        title: 'Исследование / терапия',
        text: 'Дома, в своей постели. Никакого дискомфорта.',
      },
      {
        title: 'Результат',
        text: 'HSAT — заключение за ~3 часа; СИПАП — координатор наблюдает и поддерживает вас.',
      },
    ],
  },
  why: {
    points: [
      { strong: 'Удобно дома', rest: 'не нужно ночевать в больнице.' },
      { strong: 'Не покупайте — арендуйте', rest: 'сначала попробуйте.' },
      { strong: 'Доставка по регионам', rest: 'Ташкент, Андижан, Фергана.' },
      { strong: 'Международный стандарт', rest: 'AASM 2023, оборудование Corelmed.' },
    ],
  },
  pricing: {
    intro:
      'У нас всё прозрачно — никаких скрытых платежей. Основные цены ниже; полный прайс-лист — по запросу.',
    thService: 'Услуга',
    thPrice: 'Цена (сум)',
    rows: [
      ['Домашний HSAT (WatchPAT)', '1 950 000'],
      ['HSAT — в клинике', '2 450 000'],
      ['Аренда СИПАП — ПРОБА (3 дня)', 'от 340 000'],
      ['Аренда СИПАП — СТАЦИОНАР (1 мес.)', 'от 1 440 000'],
      ['Аренда СИПАП — ЛЕЧЕНИЕ 12 (с правом выкупа)', 'от 12 970 000'],
      ['Автотитрация (на дому)', '600 000 (при аренде бесплатно)'],
    ],
    note: 'Залог: СИПАП/APAP 2 000 000 · БиПАП 5 000 000 сум (возвращается). При тарифе ЛЕЧЕНИЕ 12 залог не требуется. Цены без НДС и зависят от категории аппарата.',
    cta: 'Запросить полный прайс-лист',
  },
  doctors: {
    intro:
      'Вы кардиолог, эндокринолог, невролог или терапевт? Станьте партнёром.',
    p1: 'У части ваших пациентов может быть невыявленное апноэ сна (СОАС) — оно напрямую связано с артериальной гипертензией, диабетом и хронической усталостью.',
    p2: 'С UyquLab вы направляете пациента на скрининг сна — мы обеспечиваем диагностику по международному стандарту и прибор, а результат и врачебное заключение передаём в том числе вам.',
    benefitsHeading: 'Что это даёт вам',
    benefits: [
      'Вы можете обследовать пациента, не имея собственного оборудования',
      'Исходные данные и заключение возвращаются к вам',
      'Комиссионное вознаграждение за каждого направленного пациента и ежемесячный отчёт',
    ],
    cta: 'Запросить партнёрский пакет',
  },
  faq: {
    items: [
      {
        q: 'Больно ли проходить тест?',
        a: 'Нет. Прибор крепится на запястье и палец. Никаких игл.',
      },
      {
        q: 'Нужно ли приезжать в клинику?',
        a: 'Нет. Мы доставляем прибор домой — вы спите в своей постели.',
      },
      {
        q: 'Кто видит результаты?',
        a: 'Вы и ваш врач. Заключение готовится по стандарту AASM.',
      },
      {
        q: 'СИПАП — это навсегда?',
        a: 'Во многих случаях лечение продолжается долгосрочно. Начните с аренды и попробуйте.',
      },
      {
        q: 'Обязательно ли покупать аппарат?',
        a: 'Нет. По тарифу на 12 месяцев аппарат становится вашим.',
      },
      {
        q: 'Нужен ли залог?',
        a: 'При стандартных тарифах — да (СИПАП 2 млн, БиПАП 5 млн сум). При тарифе на 12 месяцев залог не нужен.',
      },
      {
        q: 'В каких регионах доступна услуга?',
        a: 'Ташкент, Андижан и Ферганская долина.',
      },
    ],
  },
  cta: {
    title: 'Узнайте свой уровень риска за 2 минуты',
    sub: 'STOP-BANG — короткий опросник для оценки риска апноэ сна. 8 вопросов, анонимно.',
    button: 'Начать тест',
  },
  about: {
    title: 'О UyquLab',
    subtitle:
      'Делаем диагностику и лечение апноэ сна доступными для каждого.',
    intro:
      'UyquLab предлагает домашнее исследование сна и аренду аппаратов СИПАП — просто, прозрачно и по международным стандартам (AASM 2023).',
    ecoHeading: 'Экосистема Sokin Uyqu',
    ecoText:
      'UyquLab — часть экосистемы Sokin Uyqu (центр лечения храпа и апноэ). Медицинская диагностика, лечение и хирургия — через клинику Sokin Uyqu; а UyquLab обеспечивает прибор и домашний скрининг.',
    partners:
      'Наши партнёры: Corelmed (медицинское оборудование), Otolor Academy (обучение), Ассоциация апнологов Узбекистана.',
    coverageHeading: 'Региональный охват',
    coverageText:
      'Через филиалы в Ташкенте, Андижане и Фергане мы охватываем Ферганскую долину.',
    cta: 'Связаться с нами',
  },
  blog: {
    title: 'Блог',
    subtitle: 'Полезные, научно обоснованные статьи о здоровье сна.',
    posts: [
      {
        title: 'Храп — когда пора обратиться к врачу?',
        excerpt:
          'Эпизодический храп — это нормально, но громкий храп каждую ночь может быть признаком проблем с дыхательными путями. Разбираем, на какие симптомы стоит обратить внимание.',
      },
      {
        title: 'Как проходит домашнее исследование сна (HSAT)?',
        excerpt:
          'Вы забираете прибор домой, спите в своей постели, а на следующий день результат готов за ~3 часа. Объясняем процесс шаг за шагом.',
      },
      {
        title: '5 частых вопросов о СИПАП',
        excerpt:
          'Привыкание, поездки, уход и стоимость — отвечаем на самые частые вопросы о СИПАП.',
      },
      {
        title: 'Апноэ сна и здоровье сердца',
        excerpt:
          'Как нелеченое СОАС влияет на артериальное давление и сердце — научная связь и профилактика.',
      },
    ],
    soon: 'Скоро →',
  },
  contact: {
    title: 'Контакты',
    subtitle: 'Есть вопросы или хотите записаться? Свяжитесь с нами.',
    contactCard: 'Связь',
    botLabel: 'Бот',
    telLabel: 'Тел.',
    siteLabel: 'Сайт',
    partnersLabel: 'Партнёрство',
    branchesCard: 'Филиалы и часы работы',
    note: 'Точные адреса будут добавлены при запуске.',
    cta: 'Записаться через бесплатный тест',
  },
  footer: {
    tagline: 'Домашнее исследование сна и аренда СИПАП. Экосистема Sokin Uyqu.',
    contactHeading: 'Контакты',
    branchesHeading: 'Филиалы',
    pagesHeading: 'Страницы',
    pages: ['Услуги', 'Цены', 'Врачам', 'Блог', 'Вопросы и ответы'],
    copyright:
      '© 2026 UyquLab — Домашнее исследование сна · HSAT · СИПАП · Все права защищены. Экосистема Sokin Uyqu. Медицинская диагностика и лечение — через клинику Sokin Uyqu.',
  },
  notFound: { text: 'Страница не найдена.', home: 'Вернуться на главную' },
  common: {
    branches: ['Ташкент', 'Андижан', 'Фергана'],
    hours: 'Пн–Сб, 09:00–19:00',
  },
}

export const content: Record<Lang, Dict> = { uz, ru }
