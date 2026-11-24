import {
  ABOUT_CORE_VALUES,
  ABOUT_CULTURE_STRIP_IMAGES,
  ABOUT_FOUNDERS,
  ABOUT_TEAM_MEMBERS,
  CoreValueItem,
  CultureStripImage,
  FounderProfile,
  HOW_DO_YOU_TRAIN_DATA,
  MorePromoCard,
  MoreTabKey,
  TrainPromoCard,
  TRENDING_NOW_DATA,
  TrendingPromoCard,
  WAIT_THERES_MORE_DATA,
  WAIT_THERES_MORE_TABS,
} from '@/data/mockEditorial';
import { LocaleCode } from '@/lib/i18n';

const TRAIN_LOCALIZATIONS: Record<
  Exclude<LocaleCode, 'en'>,
  Record<string, string>
> = {
  bg: {
    'train-women-1': 'СИЛА И ТЕЖЕСТИ',
    'train-women-2': 'ИНТЕРВАЛНИ ТРЕНИРОВКИ',
    'train-women-3': 'СТУДИО И ПИЛАТЕС',
    'train-women-4': 'БЯГАНЕ И КАРДИО',
    'train-men-1': 'ТЕЖКИ СИЛОВИ СЕРИИ',
    'train-men-2': 'ФУНКЦИОНАЛНА КОНДИЦИЯ',
    'train-men-3': 'ПИСТА И ИЗДРЪЖЛИВОСТ',
    'train-men-4': 'ПОЧИВКА И ВЪЗСТАНОВЯВАНЕ',
  },
  pl: {
    'train-women-1': 'SIŁA I CIĘŻARY',
    'train-women-2': 'TRENING INTERWAŁOWY',
    'train-women-3': 'STUDIO I PILATES',
    'train-women-4': 'BIEGANIE I CARDIO',
    'train-men-1': 'CIĘŻKI TRENING SIŁOWY',
    'train-men-2': 'TRENING FUNKCJONALNY',
    'train-men-3': 'BIEŻNIA I WYTRZYMAŁOŚĆ',
    'train-men-4': 'REGENERACJA I ODPOCZYNEK',
  },
};

const TRENDING_LOCALIZATIONS: Record<
  Exclude<LocaleCode, 'en'>,
  Record<string, { title: string; description: string }>
> = {
  bg: {
    'bf-women': {
      title: 'До 50% отстъпка на сезонни комплекти',
      description: 'Лимитирани намаления на компресионни сетове и безшевни модели.',
    },
    'power-women': {
      title: 'Колекция Power Seamless',
      description: 'Оребрена талия и оформящ силует, създадени за тежки клекове и тренировки.',
    },
    'tracksuits-women': {
      title: 'Плътни суичъри за загрявка',
      description: 'Тежки худита с цип и удобни долнища за път до залата и активна почивка.',
    },
    'running-women': {
      title: 'Екипировка за бягане във всяко време',
      description: 'Леки дишащи топове и клинове, създадени за писта и шосе.',
    },
    'bf-men': {
      title: 'До 50% отстъпка на мъжка екипировка',
      description: 'Намаления на тежки тениски, компресионни блузи и технически якета.',
    },
    'power-men': {
      title: 'Oversized тениски за зала',
      description: 'Плътен памук 300 GSM със свободна кройка в раменете и максимална подвижност.',
    },
    'tracksuits-men': {
      title: 'Технически спортни екипи',
      description: 'Еластични в четири посоки якета и вталени панталони за пътуване и загрявка.',
    },
    'running-men': {
      title: 'Базови слоеве за издръжливост',
      description: 'Потници без протриване с лазерна перфорация и шорти за интензивни интервали.',
    },
  },
  pl: {
    'bf-women': {
      title: 'Do 50% taniej na wybrane zestawy',
      description: 'Limitowane obniżki na komplety kompresyjne i modele bezszwowe.',
    },
    'power-women': {
      title: 'Kolekcja Power Seamless',
      description: 'Prążkowany pas i modelujące wsparcie zaprojektowane do ciężkich serii.',
    },
    'tracksuits-women': {
      title: 'Grube bluzy na rozgrzewkę',
      description: 'Ciężkie bluzy z kapturem i wygodne joggery na drogę na siłownię i odpoczynek.',
    },
    'running-women': {
      title: 'Warstwy biegowe na każdą pogodę',
      description: 'Ultralekkie topy odprowadzające pot i oddychające legginsy na bieżnię.',
    },
    'bf-men': {
      title: 'Do 50% taniej na odzież męską',
      description: 'Oszczędź na ciężkich T-shirtach, koszulkach kompresyjnych i kurtkach.',
    },
    'power-men': {
      title: 'Koszulki Oversized na siłownię',
      description: 'Prana bawełna 300 GSM o surowym wykończeniu i pełnej swobodzie ramion.',
    },
    'tracksuits-men': {
      title: 'Techniczne komplety dresowe',
      description: 'Rozciągliwe w czterech kierunkach kurtki i zwężane spodnie na trening.',
    },
    'running-men': {
      title: 'Warstwy bazowe Endurance',
      description: 'Bezszwowe singletówki z laserową perforacją i spodenki do interwałów.',
    },
  },
};

const MORE_TAB_LOCALIZATIONS: Record<Exclude<LocaleCode, 'en'>, Record<MoreTabKey, string>> = {
  bg: {
    guides: 'Ръководства',
    trending: 'Актуално',
    training: 'Тренировки',
    apps: 'Общност',
  },
  pl: {
    guides: 'Poradniki',
    trending: 'Trendy',
    training: 'Trening',
    apps: 'Społeczność',
  },
};

const MORE_CARDS_LOCALIZATIONS: Record<
  Exclude<LocaleCode, 'en'>,
  Record<string, { title: string; description: string }>
> = {
  bg: {
    'more-guides-1': {
      title: 'Как да изберете точния клин',
      description: 'Сравнете SoftSense, Vital безшевни и компресионни модели според тренировката си.',
    },
    'more-guides-2': {
      title: 'Нива на опора за спортни сутиени',
      description: 'Открийте правилната поддръжка за йога, силови тренировки и високоинтензивно кардио.',
    },
    'more-guides-3': {
      title: 'Материи и грижа при пране',
      description: 'Запазете еластичността и дишащите свойства на екипировката след всяко пране.',
    },
    'more-guides-4': {
      title: 'Точна таблица с размери',
      description: 'Ясни мерки за гръдна обиколка, талия и дължина, за да улучите размера от първия път.',
    },
    'more-trending-1': {
      title: 'Колекция SoftSense Espresso',
      description: 'Наситени земни нюанси с кадифено мека материя за пилатес и възстановяване.',
    },
    'more-trending-2': {
      title: 'Плътни памучни тениски',
      description: 'Винтидж прани тениски и потници със свободна кройка отново в наличност.',
    },
    'more-trending-3': {
      title: 'Бодита и гащеризони за студио',
      description: 'Изчистен силует от една част, който остава на място при всяко разтягане.',
    },
    'more-trending-4': {
      title: 'Монохромни комплекти',
      description: 'Комбинирайте безшевни топове и оформящи шорти в един и същи нюанс.',
    },
    'more-training-1': {
      title: 'Тренировка за долна част',
      description: 'Екипировка, тествана при дълбоки клекове за 100% плътност без прозиране.',
    },
    'more-training-2': {
      title: 'Хибридна кондиция',
      description: 'Зонирани дишащи плетива за шейни, бягане и комплекси с щанга.',
    },
    'more-training-3': {
      title: 'Мобилност и кор баланс',
      description: 'Без притискане в талията и пълна свобода на движение при всяко упражнение.',
    },
    'more-training-4': {
      title: 'Подготовка за интервали на писта',
      description: 'Ветроустойчиви леки слоеве и влагоотвеждащи топове за висока скорост.',
    },
    'more-apps-1': {
      title: 'GymFresh Run Club',
      description: 'Седмични групови бягания на 5 км с темпови групи в София и европейски градове.',
    },
    'more-apps-2': {
      title: 'Ранен достъп за членове',
      description: 'Влезте в профила си за 24 часа приоритетен достъп преди новите колекции.',
    },
    'more-apps-3': {
      title: 'Лаборатория за тестване',
      description: 'Всеки прототип преминава над 100 часа реални тестове с атлети преди производство.',
    },
    'more-apps-4': {
      title: '30-дневна гаранция за размер',
      description: 'Тренирайте спокойно с безплатна замяна на размер до 30 дни в рамките на ЕС.',
    },
  },
  pl: {
    'more-guides-1': {
      title: 'Jak wybrać odpowiednie legginsy',
      description: 'Porównaj serie SoftSense, bezszwowe Vital oraz modele kompresyjne pod swój trening.',
    },
    'more-guides-2': {
      title: 'Przewodnik po wsparciu biustonoszy',
      description: 'Dobierz poziom podtrzymania do jogi, treningu siłowego oraz dynamicznego cardio.',
    },
    'more-guides-3': {
      title: 'Tkaniny i pielęgnacja odzieży',
      description: 'Zachowaj sprężystość bezszwowych splotów i właściwości oddychające na dłużej.',
    },
    'more-guides-4': {
      title: 'Precyzyjna tabela rozmiarów',
      description: 'Dokładne wymiary klatki, talii i długości nogawki dla idealnego dopasowania.',
    },
    'more-trending-1': {
      title: 'Drop SoftSense Espresso',
      description: 'Głębokie odcienie brązu w miękkiej szczotkowanej dzianinie stworzonej do pilatesu.',
    },
    'more-trending-2': {
      title: 'Ciężka bawełna z grafiką',
      description: 'Prane T-shirty boxy oraz topy treningowe ponownie dostępne w pełnej rozmiarówce.',
    },
    'more-trending-3': {
      title: 'Kombinezony i body studio',
      description: 'Jednoczęściowe fasony utrzymujące stabilność podczas każdego rozciągania.',
    },
    'more-trending-4': {
      title: 'Monochromatyczne zestawy',
      description: 'Łącz bezszwowe topy z długim rękawem i modelujące szorty w spójnych tonach.',
    },
    'more-training-1': {
      title: 'Hipertrofia dolnych partii',
      description: 'Odzież przetestowana w głębokich przysiadach pod kątem pełnego krycia.',
    },
    'more-training-2': {
      title: 'Trening hybrydowy',
      description: 'Strefowa wentylacja dzianiny idealna do biegów, sanek i kompleksów sztangowych.',
    },
    'more-training-3': {
      title: 'Mobilność i stabilizacja',
      description: 'Bezuciskowe pasy i czterokierunkowa elastyczność dla pełnego zakresu ruchu.',
    },
    'more-training-4': {
      title: 'Przygotowanie do interwałów',
      description: 'Ultralekkie kurtki chroniące przed wiatrem oraz szybko schnące koszulki.',
    },
    'more-apps-1': {
      title: 'GymFresh Run Club',
      description: 'Cotygodniowe biegi na 5 km w grupach tempowych razem ze społecznością GymFresh.',
    },
    'more-apps-2': {
      title: 'Wczesny dostęp dla członków',
      description: 'Zaloguj się, aby zyskać 24 godziny pierwszeństwa przed premierą nowych dropów.',
    },
    'more-apps-3': {
      title: 'Laboratorium testowe atletów',
      description: 'Każdy prototyp przechodzi 100 godzin testów w realnym treningu przed produkcją.',
    },
    'more-apps-4': {
      title: '30-dniowa gwarancja dopasowania',
      description: 'Trenuj bez obaw i wymień rozmiar za darmo w ciągu 30 dni od dostawy.',
    },
  },
};

const CORE_VALUES_LOCALIZATIONS: Record<
  Exclude<LocaleCode, 'en'>,
  Record<string, Omit<CoreValueItem, 'id' | 'iconKey'>>
> = {
  bg: {
    'val-1': {
      title: 'Без компромиси в изработката',
      description: 'Всеки шев, плътност на плата и разтегливост се тестват над 100 часа преди пускане.',
      detailLabel: 'Нашият стандарт за тестване',
      detailText: 'Прототипите преминават проверки за триене, свиваемост при пране и плътност при дълбок клек.',
    },
    'val-2': {
      title: 'Европейско качество и бърза доставка',
      description: 'Материи от специализирани фабрики и директно изпращане от нашите регионални складове.',
      detailLabel: 'Регионална логистична мрежа',
      detailText: 'Поръчките се обработват до 24 работни часа с прозрачни цени в EUR без скрити такси.',
    },
    'val-3': {
      title: 'Пълен комфорт без разсейване',
      description: 'Без предни шевове, без впиващи ластици и дразнещи етикети, за да мислите само за серията.',
      detailLabel: 'Ергономична конструкция',
      detailText: 'Плоските шевове и анатомичните панели намаляват триенето при многократни повторения.',
    },
    'val-4': {
      title: '30 дни сигурност при покупка',
      description: 'Ако размерът не ви пасне, екипът ни го заменя или възстановява сумата бързо и лесно.',
      detailLabel: 'Как работи връщането',
      detailText: 'Безплатна замяна на размер в рамките на 30 календарни дни от датата на доставка.',
    },
    'val-5': {
      title: 'Създадено заедно с атлети',
      description: 'Силови спортисти, инструктори и бегачи участват директно в одобрението на кройките.',
      detailLabel: 'Програма за тестване',
      detailText: 'Тестерите ни получават ранни мостри и дават директна обратна връзка след реални тренировки.',
    },
    'val-6': {
      title: 'Устойчиви ежедневни модели',
      description: 'Практични основи, направени за дълга ежедневна употреба вместо краткотрайна мода.',
      detailLabel: 'Постоянна наличност',
      detailText: 'Базовите цветове Core Black, Charcoal и Espresso се поддържат целогодишно в каталога.',
    },
  },
  pl: {
    'val-1': {
      title: 'Projektowane bez skrótów',
      description: 'Każdy szew, gramatura materiału i sprężystość elastanu są testowane przez 100 godzin przed premierą.',
      detailLabel: 'Nasz standard testów',
      detailText: 'Prototypy przechodzą testy ścieralności, kurczliwości w praniu oraz krycia przy głębokim przysiadzie.',
    },
    'val-2': {
      title: 'Europejska jakość i szybka wysyłka',
      description: 'Dzianiny od wyspecjalizowanych tkalni i sprawna wysyłka z naszych europejskich centrów logistycznych.',
      detailLabel: 'Regionalna sieć logistyczna',
      detailText: 'Zamówienia wysyłamy w ciągu 24 godzin roboczych w całej Unii Europejskiej bez ukrytych opłat.',
    },
    'val-3': {
      title: 'Komfort bez rozpraszaczy',
      description: 'Zero przednich szwów, rolujących się pasów i drapiących metek, abyś skupił się wyłącznie na treningu.',
      detailLabel: 'Ergonomiczna konstrukcja',
      detailText: 'Płaskie szwy i wyprofilowane panele ograniczają otarcia przy wysokiej liczbie powtórzeń.',
    },
    'val-4': {
      title: '30-dniowa pewność dopasowania',
      description: 'Jeśli rozmiar nie pasuje idealnie, nasz zespół błyskawicznie zorganizuje wymianę lub zwrot.',
      detailLabel: 'Zasady zwrotów',
      detailText: 'Prosta wymiana rozmiaru i przejrzysty zwrot środków w ciągu 30 dni od dostarczenia paczki.',
    },
    'val-5': {
      title: 'Współtworzone z atletami',
      description: 'Trenujący siłowo, instruktorzy pilatesu i biegacze wspólnie dopracowują każdy krój.',
      detailLabel: 'Dołącz do testerów',
      detailText: 'Nasi testerzy otrzymują wczesne prototypy w zamian za rzetelną ocenę po ciężkich sesjach.',
    },
    'val-6': {
      title: 'Stworzone do regularności',
      description: 'Funkcjonalne modele stworzone do codziennej rotacji zamiast sezonowego szumu.',
      detailLabel: 'Trwałość kolekcji',
      detailText: 'Klasyczne kolory Core Black, Charcoal i Espresso uzupełniamy przez cały rok.',
    },
  },
};

export function getHowDoYouTrainData(locale: LocaleCode = 'en'): Record<'women' | 'men', TrainPromoCard[]> {
  if (locale === 'en') return HOW_DO_YOU_TRAIN_DATA;
  const labels = TRAIN_LOCALIZATIONS[locale];
  return {
    women: HOW_DO_YOU_TRAIN_DATA.women.map((c) => ({ ...c, title: labels[c.id] ?? c.title })),
    men: HOW_DO_YOU_TRAIN_DATA.men.map((c) => ({ ...c, title: labels[c.id] ?? c.title })),
  };
}

export function getTrendingNowData(locale: LocaleCode = 'en'): Record<'women' | 'men', TrendingPromoCard[]> {
  if (locale === 'en') return TRENDING_NOW_DATA;
  const loc = TRENDING_LOCALIZATIONS[locale];
  const mapList = (list: TrendingPromoCard[]) =>
    list.map((c) => ({
      ...c,
      title: loc[c.id]?.title ?? c.title,
      description: loc[c.id]?.description ?? c.description,
    }));
  return {
    women: mapList(TRENDING_NOW_DATA.women),
    men: mapList(TRENDING_NOW_DATA.men),
  };
}

export function getWaitTheresMoreData(locale: LocaleCode = 'en'): {
  tabs: { id: MoreTabKey; label: string }[];
  cardsByTab: Record<MoreTabKey, MorePromoCard[]>;
} {
  if (locale === 'en') {
    return {
      tabs: WAIT_THERES_MORE_TABS,
      cardsByTab: WAIT_THERES_MORE_DATA,
    };
  }
  const tabLabels = MORE_TAB_LOCALIZATIONS[locale];
  const cardLoc = MORE_CARDS_LOCALIZATIONS[locale];
  const mapCards = (cards: MorePromoCard[]) =>
    cards.map((c) => ({
      ...c,
      title: cardLoc[c.id]?.title ?? c.title,
      description: cardLoc[c.id]?.description ?? c.description,
    }));

  return {
    tabs: WAIT_THERES_MORE_TABS.map((t) => ({ id: t.id, label: tabLabels[t.id] ?? t.label })),
    cardsByTab: {
      guides: mapCards(WAIT_THERES_MORE_DATA.guides),
      trending: mapCards(WAIT_THERES_MORE_DATA.trending),
      training: mapCards(WAIT_THERES_MORE_DATA.training),
      apps: mapCards(WAIT_THERES_MORE_DATA.apps),
    },
  };
}

const FOUNDERS_LOCALIZATIONS: Record<
  Exclude<LocaleCode, 'en'>,
  Record<string, Omit<FounderProfile, 'id' | 'image'>>
> = {
  bg: {
    'founder-1': {
      name: 'Елена Николова',
      role: 'СЪОСНОВАТЕЛ И CEO',
      bio: 'Ръководи стратегията на марката и партньорствата с европейските текстилни фабрики.',
    },
    'founder-2': {
      name: 'Калина Стоянова',
      role: 'СЪОСНОВАТЕЛ И ГЛАВЕН ДИЗАЙНЕР',
      bio: 'Създава безшевните компресионни кройки и студийните силуети на Gymfresh.',
    },
    'founder-3': {
      name: 'Мартин Петров',
      role: 'СЪОСНОВАТЕЛ И БИОМЕХАНИКА',
      bio: 'Отговаря за 100-часовите тестове при силови натоварвания и кондиционни серии.',
    },
    'founder-4': {
      name: 'Виктор Георгиев',
      role: 'СЪОСНОВАТЕЛ И ПРОДУКТОВ ДИРЕКТОР',
      bio: 'Изгражда дигиталната платформа и регионалната логистична мрежа за бърза доставка.',
    },
  },
  pl: {
    'founder-1': {
      name: 'Elena Nikolova',
      role: 'WSPÓŁZAŁOŻYCIELKA I CEO',
      bio: 'Kieruje kierunkiem rozwoju marki i współpracą z europejskimi przędzalniami.',
    },
    'founder-2': {
      name: 'Kalina Stoyanova',
      role: 'WSPÓŁZAŁOŻYCIELKA I GŁÓWNA PROJEKTANTKA',
      bio: 'Projektuje bezszwowe kroje kompresyjne oraz minimalistyczne kolekcje studio.',
    },
    'founder-3': {
      name: 'Martin Petrov',
      role: 'WSPÓŁZAŁOŻYCIEL I LIDER BIOMECHANIKI',
      bio: 'Prowadzi 100-godzinne testy odzieży w treningu siłowym i wytrzymałościowym.',
    },
    'founder-4': {
      name: 'Victor Georgiev',
      role: 'WSPÓŁZAŁOŻYCIEL I DYREKTOR PRODUKTU',
      bio: 'Rozwija platformę sklepu oraz sieć szybkiej logistyki w Europie.',
    },
  },
};

export function getAboutEditorialData(locale: LocaleCode = 'en'): {
  teamMembers: typeof ABOUT_TEAM_MEMBERS;
  cultureStripImages: CultureStripImage[];
  coreValues: CoreValueItem[];
  founders: FounderProfile[];
} {
  if (locale === 'en') {
    return {
      teamMembers: ABOUT_TEAM_MEMBERS,
      cultureStripImages: ABOUT_CULTURE_STRIP_IMAGES,
      coreValues: ABOUT_CORE_VALUES,
      founders: ABOUT_FOUNDERS,
    };
  }
  const valueLoc = CORE_VALUES_LOCALIZATIONS[locale];
  const founderLoc = FOUNDERS_LOCALIZATIONS[locale];
  return {
    teamMembers: ABOUT_TEAM_MEMBERS,
    cultureStripImages: ABOUT_CULTURE_STRIP_IMAGES,
    coreValues: ABOUT_CORE_VALUES.map((val) => ({
      ...val,
      ...(valueLoc[val.id] ?? {}),
    })),
    founders: ABOUT_FOUNDERS.map((founder) => ({
      ...founder,
      ...(founderLoc[founder.id] ?? {}),
    })),
  };
}
