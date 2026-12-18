import type { ContentItem } from '@/types/content';
import { siteConfig } from '@/config/siteConfig';

const article: ContentItem = {
  slug: 'housing-pension',
  title: '주택연금 신청 방법과 수령액 계산',
  seoTitle: '주택연금 신청 방법 - 자격과 월 수령액 계산',
  seoDescription: '집을 담보로 맡기고 매달 연금을 받으면서 계속 거주할 수 있는 주택연금. 자격 기준, 집값별 월 수령액 예시, 신청 절차와 해지 방법을 한눈에 정리했습니다.',
  category: 'finance-safety',
  template: 'policy',
  targetUser: 'both',

  createdAt: '2025-03-08',
  updatedAt: '2026-12-18',
  effectiveDate: '2026-01-01',
  reviewStatus: 'current',

  summary:
    '집을 소유하고 있지만 노후 소득이 부족하다면 주택연금을 고려해보세요. 집을 담보로 맡기고 매달 연금을 받는 제도로, 사망 시까지 거주하면서 수령할 수 있습니다.',
  heroDescription:
    '주택연금은 한국주택금융공사가 운영하는 역모기지 제도입니다. 보유 주택을 담보로 제공하고 매달 일정 금액을 연금처럼 받으면서 집에 계속 거주할 수 있습니다.',

  keyPoints: [
    '만 55세 이상, 공시가격 12억 원 이하 주택 보유자 신청 가능',
    '사망 시까지 거주 + 매달 연금 수령 보장',
    '부부 중 한 명이 사망해도 배우자가 계속 수령',
  ],

  tags: ['주택연금', '역모기지', '노후소득', '부동산', '연금'],
  hubKey: ['retirement-income', 'financial-safety'],
  order: 2,
  isFeatured: true,

  officialSources: [
    {
      name: '한국주택금융공사',
      url: 'https://www.hf.go.kr',
      note: '주택연금 신청 및 수령액 계산',
    },
    { name: '금융감독원', url: 'https://www.fss.or.kr', note: '관련 안내' },
  ],

  sections: [
    {
      type: 'text',
      heading: '주택연금이란?',
      body: '집은 있는데 매달 생활비가 빠듯하다면 어떻게 해야 할까요? 집을 팔자니 살 곳이 없어지고, 자녀에게 손 벌리기는 불편하고. 주택연금은 이 딜레마를 해결해주는 제도입니다. 보유 주택을 한국주택금융공사에 담보로 맡기고 매달 연금을 받으면서 같은 집에서 계속 거주할 수 있습니다. 주택연금과 상속의 관계가 궁금하다면 [[inheritance-gift-planning|상속·증여 준비 방법]]을 참고하세요.',
    },
    {
      type: 'info',
      heading: '2026년 신청 자격',
      body: '아래 조건을 모두 충족해야 신청할 수 있습니다.',
    },
    {
      type: 'list',
      items: [
        '연령: 부부 중 한 명이 만 55세 이상',
        '주택: 공시가격 12억 원 이하 주택 보유 (다주택자도 공시가격 합계 12억 원 이하이면 가능, 합계 12억 원 초과 2주택자는 3년 이내 1주택 처분 조건으로 가능)',
        '거주: 신청 주택에 실제 거주 중이어야 함',
      ],
    },
    {
      type: 'info',
      heading: '월 수령액 예시 (종신지급형 기준)',
      body: '집값과 나이에 따라 월 수령액이 달라집니다. 만 70세, 주택 가격 3억 원 기준 약 월 92만 원, 5억 원 기준 약 월 153만 원 수준입니다 (2026년 기준). 정확한 금액은 주택금융공사 홈페이지에서 무료로 모의계산할 수 있습니다.',
    },
    {
      type: 'numbered-list',
      heading: '신청 절차',
      items: [
        '사전 상담: 주택금융공사 콜센터(1688-8114) 또는 가까운 지사 방문',
        '신청서 접수: 지사 방문 또는 온라인(hf.go.kr)',
        '주택 가격 평가: 공사에서 주택 가격 감정',
        '보증 심사: 공사가 보증 신청일부터 1개월 이내에 승인 여부를 결정 (주택담보노후연금보증규정 제28조)',
        '계약 체결 및 연금 수령 시작',
      ],
    },
    {
      type: 'tip',
      heading: '이런 분께 특히 적합합니다',
      body: '[[basic-pension-application|기초연금]]이나 국민연금만으로는 생활비가 부족하지만 자녀에게 부담을 주기 싫은 분, 집을 팔기는 싫지만 노후 소득이 걱정되는 분에게 유용합니다. 가입 시점의 집값이 높을수록 월 수령액이 많습니다.',
    },
    {
      type: 'warning',
      heading: '주의: 재산세·관리비는 계속 부담',
      body: '주택연금을 받아도 재산세, 관리비, 화재보험료 등 주택 유지 비용은 본인이 계속 부담해야 합니다. 또한 주택을 타인에게 임대하거나 용도를 변경하면 계약이 해지될 수 있습니다.',
    },
    {
      type: 'list',
      heading: '신청 시 필요한 서류',
      items: [
        '신분증',
        '부동산 등기부등본',
        '주택 임대차계약서(임차인 있는 경우)',
        '통장 사본',
      ],
    },
    {
      type: 'info',
      heading: '문의 및 처리 기간',
      body: '한국주택금융공사 ☎ 1688-8114로 문의하세요. 보증 승인은 신청일부터 1개월 이내가 원칙이고, 2026년 1~9월에는 신청부터 대출 실행(첫 지급)까지 평균 31일 이상 걸렸습니다(국정감사 제출 자료). 한 달 넘게 걸릴 수 있다고 보고 일정을 잡으세요.',
    },
  ],

  faq: [
    {
      question: '주택연금을 해지하면 어떻게 되나요?',
      answer:
        '언제든지 해지할 수 있습니다. 해지 시 그동안 받은 연금 총액과 이자를 합산해 상환하면 집의 소유권이 완전히 돌아옵니다. 3년 이내 해지 시 초기 보증료 일부를 환급받을 수 있습니다.',
    },
    {
      question: '부부 중 한 명이 먼저 사망하면 연금이 줄어드나요?',
      answer:
        '주택연금은 부부 중 나이가 더 적은 사람을 기준으로 수령액이 산정됩니다. 배우자가 사망해도 생존한 배우자가 동일 금액을 사망 시까지 계속 받을 수 있습니다.',
    },
    {
      question: '다주택자도 신청할 수 있나요?',
      answer:
        '다주택자라도 공시가격 합계가 12억 원 이하라면 신청 가능합니다. 합계가 12억 원을 초과하는 2주택자는 3년 이내에 1주택을 처분하는 조건으로 가입할 수 있습니다.',
    },
    {
      question: '주택연금을 받으면 기초연금 수급에 영향을 주나요?',
      answer:
        '주택연금 월지급금은 기초연금 소득인정액의 소득 항목(기초연금법 시행령 제2조)에 들어 있지 않습니다. 주택 가격은 그대로 재산으로 잡히지만, 그동안 받은 연금 누적액은 대출금이라 재산에서 부채로 빠지는 구조입니다(기초연금법 시행규칙 제4조, 기초생활보장 사업안내도 누적액 전액 차감). 그래서 가입 자체로 기초연금이 줄지는 않고, 받은 돈을 쓰지 않고 예금으로 쌓아 두면 그 예금이 금융재산으로 잡힙니다. 실제 반영 방식은 신청 전 주민센터 또는 국민연금공단(☎ 1355)에서 확인해 보세요.',
    },
  ],

  cautionNote:
    '이 글은 2026년 1월 기준 정보를 바탕으로 작성되었습니다. 수령액과 자격 기준은 변경될 수 있으니 신청 전 한국주택금융공사(1688-8114)에서 최신 내용을 확인하시기 바랍니다.',

  relatedSlugs: ['retirement-asset-option-comparison-guide', 'retirement-preparation-checklist-guide', 'farmland-pension'],
  relatedCalculator: {
    brand: siteConfig.calculatorSiteName,
    name: '주택연금(역모기지) 계산기',
    url: 'https://www.jptcalc.kr/calc/pension-welfare/housing-pension/',
    openMode: 'new-tab',
    category: 'pension',
    crossSiteTrackingKey: 'guide-housing-pension',
  },
  calculatorCTA: {
    text: '집값·나이로 예상 월 수령액 계산하기',
    subText: `${siteConfig.calculatorSiteName} · 무료`,
  },
};

export default article;
