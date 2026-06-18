# 🎓 Edu-Next AI Landing Page Studio (`에듀-넥스트 AI 랜딩 페이지 스튜디오`)

> **K-에듀테크와 AI 교육 가이드라인 실증을 위한 고품격 인터랙티브 랜딩 페이지 및 시스템 프롬프트 발전소**
>
> 본 레포지토리는 제공된 22개의 에듀테크 백서 및 트렌드 데이터에 근거하여, '초개인화 맞춤형 학습', '교직원의 행정 업무 다이어트(칼퇴 보장)', '정교한 AI 오남용/환각 방지(Human-In-The-Loop)', '지방 교육 격차 해소(보편 평등)' 및 '경량 샌드박스 도입 사이클'의 5대 무결성 가치를 시뮬레이션하고, 이를 타겟 고객(교사, 학부모, 장학사, 스타트업)과 마케팅 톤앤매너(공감, 도전, 학술, 실용)에 맞춰 완벽한 복사용 프롬프트와 완성형 카피라이팅을 추출하기 위해 설계된 **풀스택 React + Express 시뮬레이터**입니다.

<br />

## 🌟 주요 기능 (Key Features)

1. **실시간 프리셋 매트릭스**
   - **정서적 공감 (Empathetic):** 지식 전달은 AI에게 미루어 두고, 참된 스승은 학생의 마음에 몰입하는 부드러운 기조.
   - **파괴적 도전 (Bold):** 19세기 공장식 일괄 수업 방식을 적극 규탄하며 학습 지수 성과를 폭발시키는 성취 지향 기조.
   - **학술적 실증 (Scholarly):** 인지 심리학 교수 공학 및 증거 기반(Evidence-based) 통계를 활용한 정밀 기여 기조.
   - **실속 직관 (Practical):** 불필요한 연수나 계약 품의 없이 오늘 저녁 당장 12시간의 야근을 제거하는 극적 효율 기조.
2. **동적 파라미터 튜닝**
   - 솔루션 브랜드명, 타겟 페르소나, 핵심 소구점, 선생님만의 특별 결합 컨셉을 자유롭게 튜닝해 실시간 렌더 피드백 제공.
3. **인터랙티브 기능성 모니터 (Widgets)**
   - **학생 이해수준 추천 경로 시뮬레이터:** 게이지 튜닝에 맞춰 적응 경로, 난이도 피팅, 성취율 예측 시각 구현.
   - **교사 업무 절감 계산기:** 시험 채점, 서무 활동 입력 수치에 맞춰 주간 절약 시간 및 퇴근 보장 시뮬레이션.
   - **환각/오남용 방지 가드:** 휴먼-인-더-루프(HITL) 작동 활성화에 따른 오류 필터링 시연.
4. **Gemini 3.5 Flash 실시간 API 연계 및 1급 프롬프트 전사**
   - 설정 매트릭스를 그대로 파싱하여 최적의 에듀테크 마케팅 구조를 지닌 LLM 시스템 프롬프트를 원클릭으로 정밀 기획 추출.

---

## 🛠️ 기술 스택 (Tech Stack)

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Vite
- **Backend:** Express v4, Intelligent Gemini v2 SDK (`@google/genai`)
- **Dev Tools:** Esbuild (CJS Bunlder), TSX (TypeScript direct-run runner)
- **Deployment Support:** Netlify Static (`netlify.toml` SPA Redirects 구비)

---

## 🚀 로컬 실행 방법 (Local Development)

### 1) 의존성 설치
```bash
npm install
```

### 2) 환경 변수 설정
프로젝트 루트 폴더에 `.env` 파일을 생성하고 아래 키를 입력하세요.
```env
# Gemini API Key (마케팅 문구 정밀 고도화를 희망할 때 필수 설정)
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
```

### 3) 개발 서버 원 클릭 가동
```bash
npm run dev
```
- 브라우저를 열어 `http://localhost:3000`에서 완전히 동작하는 스튜디오를 확인하십시오.

---

## 📦 Netlify 배포 가이드 (Netlify Deploy Manual)

본 레포지토리는 Netlify 정적 배포 시 라우팅 서포트를 위한 `netlify.toml`이 이미 구비되어 있습니다.

### 방법 1: 우측 상단 Zip 다운로드 및 드랍 배포
1. 툴이나 설정에서 번들링된 소스코드 전체를 ZIP 파일로 다운로드합니다.
2. 로컬에서 빌드를 한 번 거칩니다:
   ```bash
   npm run build
   ```
3. 생성된 `dist` 폴더를 통째로 압축해 [Netlify Drop](https://app.netlify.com/drop) 화면에 가볍게 드래그 앤 드롭하시면 3초 만에 호스팅 완료됩니다!

### 방법 2: Git 연동 배포 (CI/CD)
1. 깃허브에 레포지토리를 만들고 소스를 올립니다.
2. Netlify 대시보드에서 `New site from Git`을 누르고 본 레포지토리를 선택하십시오.
3. 아래 설정값을 그대로 입력하세요:
   - **Build Command:** `npm run build`
   - **Publish directory:** `dist`
4. 배포 버튼을 누르면 끝입니다! (SPA 경로 유실 방지 가드인 `netlify.toml`에 따라 새로고침 시에도 완벽 작동합니다)

---

## 💻 깃허브 업로드 명령어 가이드 (GitHub Push Blueprint)

깃허브 새 저장소에 첫 코드를 푸시할 때 아래 명령을 한 줄씩 터미널에 복사해 입력하세요.

```bash
# 1. 깃 저장소 초기화 및 기본 환경 정비
git init

# 2. 모든 개발 파일 인덱싱 (불필요한 빌드 부산물은 .gitignore가 자동 제외)
git add .

# 3. 기념비적인 첫 커밋 남기기
git commit -m "feat: Edu-Next Landing Studio 첫 정식 수립 릴리즈"

# 4. 브랜치명을 메인으로 단일화
git branch -M main

# 5. 본인의 깃허브 원격 주소를 등록하세요
git remote add origin https://github.com/당신의계정/레포지토리이름.git

# 6. 전속력으로 첫 푸시 이행!
git push -u origin main
```

---

*본 프로그램은 교사 중심의 교육 혁신 가치와 실리주의 학술 신뢰를 중시합니다. 추가 기여나 버그 보고는 Pull Request를 통해 남겨주세요.*
