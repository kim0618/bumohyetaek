import type { ContentItem } from '@/types/content';
import { siteConfig } from '@/config/siteConfig';

const article: ContentItem = {
  slug: 'funeral-preparation-guide',
  title: '장례 절차와 비용 준비 가이드 - 갑작스러운 상황에 당황하지 않으려면',
  seoTitle: '장례 절차 비용 준비 가이드 - 절차 순서와 비용 정리',
  seoDescription: '가족이 갑자기 돌아가시면 무엇부터 해야 할지 막막합니다. 사망신고부터 장례 절차, 평균 비용, 정부 지원금까지 미리 알아두면 당황하지 않을 수 있습니다.',
  category: 'finance-safety',
  template: 'checklist',
  targetUser: 'family',

  createdAt: '2025-03-20',
  updatedAt: '2026-11-20',
  reviewStatus: 'current',

  summary:
    '가족이 갑자기 돌아가셨을 때 해야 할 일을 순서대로 정리했습니다. 사망신고, 장례 진행, 비용, 정부 지원금까지 미리 알아두면 당황하지 않을 수 있습니다.',
  heroDescription:
    '장례는 갑작스럽게 찾아옵니다. 슬픔 속에서도 처리해야 할 행정 절차와 비용을 미리 알아두면 조금이나마 도움이 됩니다.',

  keyPoints: [
    '사망신고는 사망 사실을 안 날부터 1개월 이내 주민센터에 신고',
    '장례식장 가격은 법에 따라 게시·공개되므로 견적을 비교할 수 있고, 생계·의료·주거급여 수급자 사망 시 장제급여 80만 원',
    '장제급여는 실제로 장례를 치른 사람이 시·군·구(주민센터)에 신청, 차상위계층은 대상 아님',
  ],

  tags: ['장례절차', '장례비용', '사망신고', '장제급여', '상속'],
  hubKey: ['financial-safety'],
  order: 6,
  isFeatured: false,

  officialSources: [
    { name: '정부24', url: 'https://www.gov.kr/portal/onestopSvc/safeInheritance', note: '안심상속 원스톱 서비스(사망신고는 온라인 불가, 가족관계등록규칙 제36조의2)' },
    { name: '법제처 국가법령정보센터', url: 'https://www.law.go.kr', note: '국민기초생활보장법 제14조·시행규칙 제18조(장제급여), 장사 등에 관한 법률 제29조④(장례식장 가격 게시)' },
    { name: '보건복지부', url: 'https://www.mohw.go.kr', note: '장제급여 안내' },
  ],

  sections: [
    {
      type: 'text',
      heading: '사망 직후 해야 할 일',
      body: '밤늦게 부모님이 갑자기 위독해졌다는 연락을 받았을 때, 무엇을 먼저 해야 할지 알고 계신가요? 슬픔 속에서도 사망진단서 발급, 장례식장 선정, 사망신고 등 처리해야 할 일들이 빠르게 이어집니다. 병원에서 임종한 경우 병원에서, 자택이나 요양원에서 임종한 경우 의사나 119를 통해 사망 확인 후 사망진단서를 받습니다. [[after-death-admin|사망 후 행정처리]] 전체 절차와 함께 준비해두면 가족이 고인을 잘 보내는 데 집중할 수 있습니다.',
    },
    {
      type: 'numbered-list',
      heading: '장례 진행 순서',
      items: [
        '사망진단서 발급: 의사·병원에서 발급, 여러 장 받아두는 것이 좋음',
        '장례식장 결정: 병원 장례식장, 공립 장례식장, 사설 장례식장 중 선택',
        '장례 준비: 수의·관·꽃·음식 등 장례식장과 협의',
        '발인·화장 또는 매장: 3일장이면 셋째 날 발인, 화장장 예약 필수',
        '사망신고: 사망 사실을 안 날부터 1개월 이내 주민센터(시·구·읍·면) 방문 신고, 온라인 신고는 안 됨',
        '금융·연금 정리: 계좌 동결 해제, 연금 수령 중단·유족연금 신청',
        '상속 절차: [[inheritance-gift-planning|상속·증여]] 관련 세금 및 명의 이전',
      ],
    },
    {
      type: 'info',
      heading: '장례 비용 기준',
      body: '장례 비용은 빈소 규모·조문객 수·장례용품에 따라 크게 다릅니다. 장례식장은 임대료·수수료·장례용품 품목별 가격표를 게시하고 장사정보시스템(e하늘 장사정보)에 등록해야 하므로(장사 등에 관한 법률 제29조④), 계약 전에 여러 곳의 가격을 비교할 수 있습니다. 공립 장례식장이 사설보다 저렴하고, 자연장(수목장 등)은 비용이 낮습니다. 장례식장 이용 전 세부 항목별 견적을 꼭 확인하시기 바랍니다.',
    },
    {
      type: 'tip',
      heading: '생계·의료·주거급여 수급자라면 장제급여를 신청하세요',
      body: '생계·의료·주거급여 중 하나 이상을 받던 수급자가 사망하면, 실제로 장례를 치른 사람에게 장제급여가 지급됩니다(국민기초생활보장법 제14조). 2026년 금액은 80만 원입니다. 교육급여만 받던 가구와 차상위계층은 대상이 아닙니다. 장제급여지급신청서를 시·군·구에 내면 되고 주민센터에서도 접수합니다(시행규칙 제18조). 신청 기한은 법령에 따로 적혀 있지 않으니 사망 직후 주민센터나 보건복지상담센터(☎ 129)에 확인하세요.',
    },
    {
      type: 'numbered-list',
      heading: '사망 후 행정 처리 체크리스트',
      items: [
        '사망신고 (주민센터 방문, 안 날부터 1개월 이내)',
        '건강보험·국민연금 수급 중단 신고 (공단에 연락)',
        '[[survivor-pension|유족연금]] 신청 (국민연금공단 1355)',
        '금융계좌 정리: 은행에 사망 통보, 상속 계좌 이전',
        '부동산·자동차 명의 이전 (법무사 또는 시·군·구청)',
        '기초연금·수급자 자격 말소 (주민센터)',
      ],
    },
    {
      type: 'warning',
      heading: '상속 포기는 3개월 이내에 결정해야 합니다',
      body: '상속 재산보다 빚이 많다면 상속 포기 또는 한정승인을 고려해야 합니다. 사망을 안 날로부터 3개월 이내에 법원에 신청해야 하므로, 부채 여부를 빨리 파악하는 것이 중요합니다.',
    },
    {
      type: 'list',
      heading: '신청 시 필요한 서류',
      items: [
        '사망진단서 또는 시체검안서',
        '신분증(신고인)',
        '사망신고서(주민센터 비치 서식)',
      ],
    },
    {
      type: 'info',
      heading: '문의 및 처리 기간',
      body: '장례 관련 행정은 해당 지역 주민센터에 문의하세요. 장례비 지원(장제급여) 관련 상담은 보건복지상담센터(☎ 129)에서도 안내받을 수 있습니다. 사망 사실을 안 날부터 1개월 이내에 사망신고를 해야 하는 의무가 있고, 기한을 넘기면 과태료가 부과될 수 있습니다.',
    },
  ],

  faq: [
    {
      question: '사망신고를 안 하면 어떻게 되나요?',
      answer: '사망신고를 하지 않으면 고인 명의 연금·보험이 계속 지급될 수 있고, 나중에 이를 반환해야 할 수 있습니다. 또한 행정적 처리가 지연되어 상속·금융 정리에 어려움이 생깁니다. 1개월 이내에 꼭 신고하세요.',
    },
    {
      question: '화장장 예약은 얼마나 일찍 해야 하나요?',
      answer: '화장장은 예약이 몰리면 원하는 날짜·시간대에 자리가 없을 수 있습니다. 장례식장을 정한 즉시 화장장 예약을 함께 진행하는 것이 좋습니다. 장례식장에서 대행해주기도 합니다.',
    },
    {
      question: '고인의 카드 빚도 상속되나요?',
      answer: '네, 빚도 상속됩니다. 재산보다 빚이 많다면 상속 포기 또는 한정승인을 신청해야 합니다. 3개월의 기간이 있으므로 전문가(변호사·법무사)와 먼저 상담하세요.',
    },
  ],

  cautionNote:
    '이 글은 2026년 기준으로 작성되었습니다. 장제급여 금액, 사망신고 절차는 변경될 수 있으며 지자체마다 다를 수 있습니다. 구체적인 사항은 주민센터 또는 해당 기관에 문의하세요.',

  relatedSlugs: ['senior-expense-review-guide', 'survivor-pension', 'inheritance-gift-planning', 'dementia-inheritance-protection-guide', 'no-binso-funeral-procedure-cost-guide'],

  relatedCalculator: {
    brand: siteConfig.calculatorSiteName,
    name: '상속세 계산기',
    url: 'https://www.jptcalc.kr/calc/realestate/inheritance/',
    openMode: 'new-tab',
    category: 'finance',
    crossSiteTrackingKey: 'guide-funeral-preparation-guide',
  },
  calculatorCTA: {
    text: '예상 상속세 계산해보기',
    subText: `${siteConfig.calculatorSiteName} · 무료`,
  },
};

export default article;
