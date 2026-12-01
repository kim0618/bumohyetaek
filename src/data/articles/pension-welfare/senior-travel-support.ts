import type { ContentItem } from '@/types/content';
import { siteConfig } from '@/config/siteConfig';

const article: ContentItem = {
  slug: 'senior-travel-support',
  title: '65세 이상 시니어 무료·할인 여행 신청 방법 총정리',
  seoTitle: '65세 이상 시니어 여행 지원금 - 무료 여행·할인 혜택 신청 방법',
  seoDescription: '만 65세 이상이면 지자체·노인복지관의 여행 프로그램과 경로 할인을 받을 수 있습니다. 기초생활수급자·차상위계층은 문화누리카드를 여행 비용에 쓸 수 있으며, 지자체별 지원이 달라 거주지 확인이 필요합니다.',
  category: 'pension-welfare',
  template: 'policy',
  targetUser: 'both',
  createdAt: '2026-04-03',
  updatedAt: '2026-11-16',
  reviewStatus: 'current',
  order: 34,

  summary:
    '만 65세 이상이라면 정부·지자체의 다양한 여행 지원을 받을 수 있습니다. 무료 여행 프로그램, 문화누리카드, 교통 할인까지 신청 방법과 대상을 정리했습니다.',
  heroDescription:
    '만 65세 이상이라면 정부와 지자체가 제공하는 다양한 여행 지원 혜택을 받을 수 있습니다. 지자체별로 여행 프로그램이나 지원 사업이 있으며, 기초생활수급자·차상위계층은 문화누리카드를 여행 비용에 쓸 수 있습니다. 무료 여행 프로그램 종류와 신청 방법을 정리했습니다.',

  keyPoints: [
    '노인복지관·지자체 노인 여행 프로그램 운영, 열린관광지는 무장애 여행지 정보',
    '기초생활수급자·차상위계층은 문화누리카드(2026년 15만 원)를 여행 비용에 사용 가능',
    '지자체별 여행 지원 여부가 달라 거주지 확인 필수',
  ],

  tags: ['시니어여행', '노인여행지원', '문화누리카드', '무료여행', '노인복지'],

  hubKey: ['government-benefits'],

  relatedSlugs: ['senior-culture-voucher', 'senior-discount-legal-support-guide', 'senior-transport-discount', 'basic-pension-application', 'culture-nuri-card-year-end-balance'],

  officialSources: [
    {
      name: '한국관광공사 - 열린관광지',
      url: 'https://www.visitkorea.or.kr',
      note: '노인·장애인 배려 여행지 정보',
    },
    {
      name: '문화체육관광부',
      url: 'https://www.mcst.go.kr',
      note: '관광 지원 사업 안내',
    },
    {
      name: '복지로 - 노인 여가 지원',
      url: 'https://www.bokjiro.go.kr',
      note: '지자체별 여행 지원 검색',
    },
  ],

  faq: [
    {
      question: '노인 무료 여행은 어떻게 신청하나요?',
      answer:
        '거주지 읍면동 주민센터 또는 노인복지관에 신청하면 됩니다. 지자체 노인 여행 프로그램은 복지로(bokjiro.go.kr) 또는 해당 지자체 노인복지과에 문의하세요. ☎ 129(보건복지상담센터)에서 지역별 프로그램을 안내받을 수 있습니다.',
    },
    {
      question: '기초연금 수급자가 아니어도 지원받을 수 있나요?',
      answer:
        '네, 일부 프로그램은 만 65세 이상이면 소득 기준 없이 신청 가능합니다. 다만 문화누리카드는 기초생활수급자·차상위계층이 대상입니다. 정확한 대상은 거주지 노인복지관이나 주민센터에 확인하세요.',
    },
    {
      question: '시니어 여행 시 교통비 지원도 받을 수 있나요?',
      answer:
        '만 65세 이상은 도시철도(지하철) 무료 이용이 가능합니다. 기차는 법정 경로우대가 아니라 코레일 자체 할인으로, KTX·새마을호는 토·일·공휴일을 뺀 날 30%, 무궁화호는 요일과 관계없이 30% 할인됩니다. 자세한 내용은 [[senior-transport-discount|노인 교통비 할인]]에 정리했습니다. 일부 지자체는 여행용 교통비를 별도 지원합니다.',
    },
    {
      question: '문화누리카드 잔액을 여행 비용으로 쓸 수 있나요?',
      answer:
        '문화누리카드는 숙박·관광·체험 등 여행 관련 가맹점에서 사용할 수 있습니다. 연간 지원 금액(2026년 기준 15만 원)을 숙박비, 입장료, 체험 프로그램 등에 활용 가능합니다. 2026년 카드 발급은 11월 30일에 마감되고 사용은 12월 31일까지이며 남은 금액은 이월되지 않습니다. 문화누리 앱 또는 누리집(mnuri.kr)에서 여행 관련 가맹점을 미리 확인하면 편리합니다.',
    },
  ],

  cautionNote:
    '여행 지원 사업은 예산 소진 시 조기 마감될 수 있습니다. 신청 전 해당 기관에 잔여 여부를 확인하시기 바랍니다.',

  effectiveDate: '2026-01-01',

  sections: [
    {
      type: 'text',
      heading: '시니어가 받을 수 있는 여행 지원 종류',
      body: '만 65세 이상 인구가 2024년 말 주민등록 인구의 20%를 넘어선 지금, 시니어 여행 수요를 겨냥한 정부·지자체 지원 사업도 꾸준히 늘고 있습니다. 단체 여행 프로그램, 문화누리카드 같은 이용권, 교통·문화시설 할인까지 크게 세 가지로 나뉩니다. [[senior-culture-voucher|문화누리카드]]와 함께 활용하면 여행 비용을 더욱 줄일 수 있습니다.',
    },
    {
      type: 'list',
      heading: '주요 시니어 여행 지원 프로그램',
      items: [
        '한국관광공사 열린관광지: 노인·장애인 등이 이용하기 편한 무장애 관광지 정보 제공',
        '노인복지관 여행 프로그램: 운영 여부와 횟수는 복지관마다 다르며, 무료 또는 저렴한 비용',
        '지자체 어르신 여행 지원: 지역마다 지원 여부와 금액이 다르므로 거주지에 확인',
        '문화누리카드: 기초생활수급자·차상위계층 대상 연 15만 원(2026년), 숙박·관광 가맹점에서 사용',
      ],
    },
    {
      type: 'numbered-list',
      heading: '시니어 여행 지원 신청 방법',
      items: [
        '복지로(bokjiro.go.kr) 접속 또는 주민센터 방문',
        '거주지 기준 지원 가능한 여행 프로그램 검색',
        '신청서 작성 및 서류 제출 (신분증, 프로그램이 요구하는 자격 확인 서류)',
        '선발 결과 통보 후 참가비 납부 (무료 또는 소액)',
        '출발 전 여행 일정 및 준비물 확인',
      ],
    },
    {
      type: 'list',
      heading: '신청 시 필요한 서류',
      items: [
        '신분증(주민등록증 또는 운전면허증)',
        '수급자·차상위 확인서 또는 기초연금 수급 확인서 (소득 기준이 있는 프로그램인 경우)',
        '신청서 (각 기관 양식)',
        '건강보험료 납부확인서 (소득 기준 확인 시)',
      ],
    },
    {
      type: 'tip',
      heading: '여행 비용을 더 줄이는 방법',
      body: '시니어 여행 지원에 [[senior-discount-legal-support-guide|노인 할인 혜택]]을 더하면 비용을 크게 줄일 수 있습니다. 고궁·능원과 국공립 박물관·미술관·공원은 노인복지법 시행령 별표 1에 따라 만 65세 이상 무료이고, KTX·새마을호는 코레일 자체 할인으로 토·일·공휴일을 뺀 날 30%, 무궁화호는 요일과 관계없이 30% 할인됩니다. 문화누리카드 잔액이 있다면 숙박·체험 프로그램에도 사용 가능합니다. 문의: ☎ 129(보건복지상담센터)',
    },
    {
      type: 'info',
      heading: '여행 지원 신청 처리 기간',
      body: '지자체 여행 지원 사업과 단체 여행 프로그램은 모집 시기와 결과 통보 시점이 기관마다 다르고, 정원이 차면 일찍 마감되기도 합니다. 관심 있는 프로그램이 있다면 노인복지관이나 주민센터에 모집 일정을 미리 물어 두세요.',
    },
    {
      type: 'summary',
      heading: '핵심 정리',
      items: [
        '만 65세 이상이면 정부·지자체 여행 지원 신청 가능',
        '기초생활수급자·차상위계층은 문화누리카드 이용 가능',
        '신청 창구: 주민센터, 노인복지관, 복지로, ☎ 129',
        '문화누리카드·노인 교통 할인과 함께 쓰면 비용 절감',
        '예산 소진 전 조기 신청 권장',
      ],
    },
  ],

  relatedCalculator: {
    brand: siteConfig.calculatorSiteName,
    name: '만 나이 계산기',
    url: 'https://www.jptcalc.kr/calc/date/age/',
    openMode: 'new-tab',
    category: 'finance',
    crossSiteTrackingKey: 'guide-senior-travel-support',
  },
  calculatorCTA: {
    text: '부모님 만 나이 확인해보기 (65세 기준)',
    subText: `${siteConfig.calculatorSiteName} · 무료`,
  },
};

export default article;
