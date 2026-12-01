#!/usr/bin/env python3
"""2026-12-01 계산기 연결 확대: relatedCalculator가 없던 글 중 연관 있는 제이퍼 계산기가 있는 29편에 연결 추가.
연관 계산기가 없는 글(보이스피싱·요금제·공공임대 등 22편)은 붙이지 않음. 이미 있는 글은 건너뜀."""
import re, glob, os
B = 'https://www.jptcalc.kr/calc/'
C = {  # 계산기 키 → (이름, 경로, 분류)
 'age': ('만 나이 계산기', 'date/age/', 'finance'), 'dday': ('D-day 계산기', 'date/dday/', 'finance'),
 'copay': ('본인부담상한제 환급금 계산기', 'tax/copay-ceiling/', 'finance'), 'medexp': ('의료비 세액공제 계산기', 'tax/medical-expense/', 'finance'),
 'basic': ('기초연금 수급 판정 계산기', 'pension-welfare/basic-pension/', 'pension'), 'ltc': ('장기요양 본인부담금 계산기', 'pension-welfare/long-term-care/', 'pension'),
 'np': ('국민연금 수령액 계산기', 'pension-welfare/national-pension/', 'pension'), 'ptax': ('연금소득세 계산기', 'pension-welfare/pension-tax/', 'pension'),
 'living': ('노후 생활비 계산기', 'pension-welfare/retirement-living/', 'pension'), 'inherit': ('상속세 계산기', 'realestate/inheritance/', 'finance'),
 'hourly': ('시급·일급 변환 계산기', 'salary/hourly-wage/', 'finance'), 'checkup': ('건강검진 수치 판정 계산기', 'health/checkup-result/', 'health'),
 'bmi': ('BMI 계산기', 'health/bmi/', 'health'), 'rhi': ('지역가입자 건강보험료 계산기', 'tax/regional-health-insurance/', 'finance'),
}
M = {  # 글 slug → (계산기, 버튼 문구)
 'medical-aid-system': ('basic', '부모님 기초연금 수급 가능성도 확인해보기'),
 'rehabilitation-insurance': ('copay', '병원비 본인부담상한제 환급금 계산해보기'),
 'senior-transport-discount': ('age', '부모님 만 나이 확인해보기 (65세 기준)'),
 'low-income-benefit-comparison-guide': ('basic', '기초연금 수급 자격 확인해보기'),
 'senior-travel-support': ('age', '부모님 만 나이 확인해보기 (65세 기준)'),
 'dementia-family-action-plan': ('ltc', '장기요양 본인부담금 계산해보기'),
 'after-death-admin': ('inherit', '예상 상속세 계산해보기'),
 'caregiver-certification': ('hourly', '요양보호사 시급으로 일급·월급 환산해보기'),
 'basic-livelihood-benefit': ('basic', '기초연금 수급 자격도 확인해보기'),
 'disability-pension': ('basic', '기초연금 수급 자격 확인해보기'),
 'dementia-inheritance-protection-guide': ('inherit', '예상 상속세 계산해보기'),
 'care-service-selection-guide': ('ltc', '돌봄서비스 본인부담금 계산해보기'),
 'senior-chronic-disease-guide': ('bmi', '부모님 BMI 확인해보기'),
 'funeral-preparation-guide': ('inherit', '예상 상속세 계산해보기'),
 'dementia-care-center': ('ltc', '장기요양 본인부담금 계산해보기'),
 'senior-expense-review-guide': ('medexp', '부모님 의료비 세액공제 계산해보기'),
 'pension-tax-benefit-guide': ('ptax', '연금소득세 계산해보기'),
 'national-pension-receiving-strategy-guide': ('np', '국민연금 예상 수령액 계산해보기'),
 'parent-care-preparation-guide': ('ltc', '장기요양 본인부담금 계산해보기'),
 'retirement-preparation-checklist-guide': ('rhi', '퇴직 후 지역가입자 건강보험료 계산해보기'),
 'senior-job-2027-recruitment-guide': ('age', '신청 나이 기준 확인해보기'),
 'senior-discount-legal-support-guide': ('np', '국민연금 예상 수령액 계산해보기'),
 'pension-income-public-rental-eligibility': ('np', '국민연금 예상 수령액 계산해보기'),
 'culture-nuri-card-year-end-balance': ('dday', '12월 31일까지 남은 날 계산해보기'),
 'energy-voucher-winter-use-guide': ('dday', '사용 기한까지 남은 날 계산해보기'),
 'shingles-vaccine-local-government-support': ('age', '부모님 만 나이 확인해보기'),
 'senior-pneumonia-prevention': ('age', '부모님 만 나이 확인해보기 (65세 기준)'),
 'senior-checkup-surgery-guide': ('checkup', '건강검진 수치 판정해보기'),
 'retirement-asset-option-comparison-guide': ('living', '노후 생활비 계산해보기'),
}
done = 0
for f in sorted(glob.glob('src/data/articles/*/*.ts')):
    if f.endswith('index.ts'): continue
    s = open(f, encoding='utf-8').read()
    slug = re.search(r"slug:\s*'([^']+)'", s).group(1)
    if slug not in M or 'relatedCalculator' in s: continue
    k, cta = M[slug]; name, path, cat = C[k]
    assert os.path.exists(os.path.expanduser('~/jptcalc/calc/' + path + 'index.html')), path
    block = (f"\n  relatedCalculator: {{\n    brand: siteConfig.calculatorSiteName,\n    name: '{name}',\n    url: '{B}{path}',\n"
             f"    openMode: 'new-tab',\n    category: '{cat}',\n    crossSiteTrackingKey: 'guide-{slug}',\n  }},\n"
             f"  calculatorCTA: {{\n    text: '{cta}',\n    subText: `${{siteConfig.calculatorSiteName}} · 무료`,\n  }},\n")
    end = s.rindex('};')
    body = s[:end].rstrip()
    if not body.endswith(','): body += ','
    s = body + '\n' + block + s[end:]
    if "import { siteConfig }" not in s:
        s = s.replace("import type { ContentItem } from '@/types/content';", "import type { ContentItem } from '@/types/content';\nimport { siteConfig } from '@/config/siteConfig';", 1)
        assert "import { siteConfig }" in s, f
    open(f, 'w', encoding='utf-8').write(s); done += 1; print('추가', slug, '→', name)
print('추가한 글', done, '/ 대상', len(M))
# 같은 날 추가 수정: relatedCalculator는 있었지만 calculatorCTA가 없어 화면에 안 나오던 3편(irp-pension-savings-comparison,
# critical-illness-copay-reduction, turning-65-benefit-guide)에 버튼 문구를 채움(이 스크립트 밖에서 1회 처리).
