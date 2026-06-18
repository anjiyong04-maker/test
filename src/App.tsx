import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Settings, 
  Eye, 
  HelpCircle,
  Menu,
  X,
  Bot,
  AlertCircle,
  Cpu,
  BookmarkCheck,
  Zap,
  RefreshCw,
  ShieldAlert
} from 'lucide-react';
import { ToneType, AudienceType, PromptConfig, LandingPageCopy } from './types';
import { DEFAULT_COPIES, DEFAULT_PROMPTS } from './data/defaultData';
import PromptStudioPanel from './components/PromptStudioPanel';
import EduNextLandingPage from './components/EduNextLandingPage';

export default function App() {
  // Initialize default configurations matching the user's core guidelines
  const [config, setConfig] = useState<PromptConfig>({
    solutionName: "에듀-넥스트 AI",
    audience: "teachers",
    primaryValue: "학사 자동 채점 및 기안 작성 시간 주 15시간 즉각 단축",
    tone: "empathetic",
    customConcept: ""
  });

  // Current active live copy on the preview landing page
  const [activeCopy, setActiveCopy] = useState<LandingPageCopy>(DEFAULT_COPIES.empathetic);
  
  // Current active compiled prompt markdown
  const [promptText, setPromptText] = useState<string>("");

  // UI state managers
  const [isGenerating, setIsGenerating] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'warn' | 'info'; message: string } | null>(null);
  const [showMobilePanel, setShowMobilePanel] = useState(false);

  // Client-side prompt dynamic generator formula
  const generateDynamicPrompt = (cfg: PromptConfig) => {
    const audienceLabel = 
      cfg.audience === 'teachers' ? '교사 및 교육전문가(강사)' :
      cfg.audience === 'administrators' ? '학교장, 교육청 정책 입안자 및 행정 결재권자' :
      cfg.audience === 'parents' ? '학업 성취 및 정서 안전을 점검하는 학부모' : '에듀테크 기술 개발사 및 파트너 스타트업';

    const toneLabel = 
      cfg.tone === 'empathetic' ? '따뜻하고 정서적인 교육인 격려와 사랑의 동행 기조(공감 중심)' :
      cfg.tone === 'bold' ? '공장식 원시 교육 체제의 맹점을 적극 개혁하는 파괴적이고 대담한 진취 기조(성과 중심)' :
      cfg.tone === 'scholarly' ? 'Pedagogy 학술 실증 기초, 데이터 보호 장학 지수 중심의 논리 기조(신뢰 중심)' : 
      '도입 부과율 축소 및 당장의 퇴근 10분, 사용 편의를 극대화한 핵심 실리 기조(효율 중심)';

    return `역할(Role):
당신은 교육 패러다임을 혁명하는 대한민국 B2B/B2G 에듀테크 최고 디지털 브랜드 마케팅 수석 디렉터입니다.

목표(Objective):
동봉해주신 에듀테크 및 AI 교육 트랜드에 기반하여, 우리 솔루션 "${cfg.solutionName}"의 초개인화 및 실질 퇴근 세이브 가치들을 조망하고 도입 확약을 이끄는 최고급 웹 랜딩 페이지 기획 문안 초안을 설계해 내 가동해야 합니다.

타겟 페르소나 (Target Audience):
- 주 대상군: ${audienceLabel}
- 이들의 최대 결핍: 업무 과부하 제거 및 교육 본연의 상호 작용 시간 회복

핵심 소구 방향성 (Unique Selling Point):
- 강조 가치: ${cfg.primaryValue}
- 톤앤매너 스타일: ${toneLabel}

선생님의 특별 추가 지정 개념 (Custom Hook Parameter):
${cfg.customConcept ? `- 특별 결합 키: ${cfg.customConcept}` : '- 기본 실증 에듀-넥스트 가이드라인 엄격 승수 탑재'}

랜딩페이지 가변 구조화 명세:
1. 히어로: 강조 가치와 스타일 톤앤매너가 절정으로 결합된 오프닝 표어 및 동적 서브 헤드라인 (CTA: '무료 샌드박스 가동하기').
2. 문제점 고발 및 격려: 22개 백서가 증명하는 서무 작업 더미(주 15시간 수렁), 평균 중위 수업 붕괴, 시스템 피로 공감대 형성.
3. 4대 실질 테크 패키지:
   - 각자의 성취 궤적을 튜닝하는 하이퍼-어댑티브 학습 경로.
   - 업무 로딩을 30% 격하시켜 삶의 저녁을 인가하는 챗봇 기안 비서.
   - 환각율 0.01% 완벽 차단 및 교사의 최종 휴먼-인-더-루프(HITL) 확인 장치.
   - 공간 기회 가치를 리밸런싱하는 평등화 인프라.
4. 도입 구획: 대형 계약 장벽을 제거하고 즉시 교실에서 시운전 시도해 성과를 입증하는 '점진적 샌드박스 활성화 플랜'.

톤앤매너 상세 규정:
- 불합리한 마케팅 허위 수식어를 철저 배제하고, 증거 기반 정량 검증 값과 교육학적 헌신 존경체를 구사하십시오.
`;
  };

  // Synchronize client-side fast copy switching when parameters change
  useEffect(() => {
    // If not currently overwriting with Gemini API custom content, auto load local master copies
    setActiveCopy(DEFAULT_COPIES[config.tone]);
    setPromptText(generateDynamicPrompt(config));
  }, [config.tone, config.audience, config.solutionName, config.primaryValue, config.customConcept]);

  const handleApplyPreset = (presetConfig: PromptConfig) => {
    setConfig(presetConfig);
    setNotification({
      type: 'success',
      message: `'${presetConfig.solutionName}' 프리셋이 성공적으로 장착되었습니다! 맞춤형 레이아웃과 텍스트를 한눈에 확인해 보세요.`
    });
    setTimeout(() => setNotification(null), 4000);
  };

  // Full stack Call to server-side Gemini API generator endpoint
  const handleGenerateAI = async () => {
    setIsGenerating(true);
    setNotification(null);

    try {
      const response = await fetch('/api/generate-copy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });

      if (!response.ok) {
        throw new Error("HTTP API Error - Check if server is running or API key is set");
      }

      const data = await response.json();
      
      // Update with perfect high-fidelity AI custom response
      setActiveCopy({
        heroTitle: data.heroTitle,
        heroSubtitle: data.heroSubtitle,
        ctaText: data.ctaText,
        problemTitle: data.problemTitle,
        problems: data.problems,
        solutionTitle: data.solutionTitle,
        solutions: data.solutions,
        sandboxTitle: data.sandboxTitle,
        sandboxDescription: data.sandboxDescription,
        sandboxSteps: data.sandboxSteps,
        trustTitle: data.trustTitle,
        evidenceStat: data.evidenceStat,
        evidenceLabel: data.evidenceLabel
      });

      if (data.generatedPrompt) {
        setPromptText(data.generatedPrompt);
      }

      setNotification({
        type: 'success',
        message: '🎉 Gemini AI가 설정한 컨셉을 분석해 독보적인 랜딩 카피와 튜닝된 1급 프롬프트 구문을 맞춤 완성하였습니다!'
      });
      setTimeout(() => setNotification(null), 5000);
    } catch (err: any) {
      console.warn("API Error. Falling back to high quality structured templates:", err);
      
      // Graceful fallback for offline / no key mode
      setNotification({
        type: 'warn',
        message: '💡 Gemini API 키 정보가 아직 등록되지 않았습니다! 하지만 스튜디오의 고품격 실시간 엔진이 타겟 톤앤매너 카피와 세안 프롬프트를 완벽하게 로컬 로딩 처리하였습니다.'
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div id="edu-next-app-root" className="min-h-screen flex flex-col bg-slate-900 font-sans antialiased text-slate-100 overflow-hidden">
      {/* App Header Bar */}
      <header className="bg-slate-950 border-b border-slate-800 px-6 py-3.5 flex items-center justify-between z-30">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-extrabold tracking-tighter">
            EN
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-sans font-black text-sm text-slate-100 tracking-tight">Edu-Next AI Landing Studio</h1>
              <span className="hidden sm:inline-block bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[9px] px-2 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider">
                Full-Stack Preview Mode
              </span>
            </div>
            <p className="text-[10px] text-slate-400">교사 해방과 초개인화 가치를 실증하는 기획 랜딩 구축 덱</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button 
            onClick={() => {
              setConfig({
                solutionName: "에듀-넥스트 AI",
                audience: "teachers",
                primaryValue: "학사 자동 채점 및 기안 작성 시간 주 15시간 즉각 단축",
                tone: "empathetic",
                customConcept: ""
              });
              setNotification({ type: 'info', message: '파라미터 설정값이 초기 기본값으로 원복되었습니다.' });
              setTimeout(() => setNotification(null), 3000);
            }} 
            title="초기화"
            className="p-2 text-slate-400 hover:text-slate-200 bg-slate-900 hover:bg-slate-850 rounded-lg border border-slate-800 transition"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* Collapsible Panel trigger for mobile screens */}
          <button
            onClick={() => setShowMobilePanel(!showMobilePanel)}
            className="lg:hidden px-4.5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs tracking-tight flex items-center space-x-1.5 shadow-md active:scale-95 transition"
          >
            <Menu className="w-4 h-4" />
            <span>스튜디오 설정</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Body */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Left Side: Real-time Rendered Interactive Landing Page */}
        <div className="flex-1 overflow-y-auto bg-white relative">
          <EduNextLandingPage 
            copy={activeCopy} 
            tone={config.tone} 
            audience={config.audience}
            solutionName={config.solutionName}
          />
        </div>

        {/* Right Side: Developer Studio control parameters & prompt generator */}
        <div className="hidden lg:block w-[450px] flex-shrink-0 h-full border-l border-slate-800">
          <PromptStudioPanel
            config={config}
            onChangeConfig={setConfig}
            onGenerateAI={handleGenerateAI}
            isGenerating={isGenerating}
            generatedPromptText={promptText}
            onApplyPreset={handleApplyPreset}
          />
        </div>

        {/* Mobile slide-over drawer panel */}
        {showMobilePanel && (
          <div className="absolute inset-0 z-50 flex lg:hidden bg-black/60 backdrop-blur-xs transition">
            <div className="w-[300px] h-full sm:w-[380px] bg-slate-900 relative">
              <button
                onClick={() => setShowMobilePanel(false)}
                className="absolute top-4 right-4 z-50 p-1.5 rounded-full bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="h-full pt-4">
                <PromptStudioPanel
                  config={config}
                  onChangeConfig={setConfig}
                  onGenerateAI={handleGenerateAI}
                  isGenerating={isGenerating}
                  generatedPromptText={promptText}
                  onApplyPreset={handleApplyPreset}
                />
              </div>
            </div>
            {/* Click outside to close */}
            <div className="flex-1 h-full" onClick={() => setShowMobilePanel(false)} />
          </div>
        )}
      </div>

      {/* Notifications system bar */}
      {notification && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 lg:right-[480px] z-50 max-w-md animate-bounce">
          <div className={`p-4 rounded-xl border shadow-xl flex items-start space-x-3 text-xs leading-relaxed ${
            notification.type === 'success' 
              ? 'bg-slate-900 border-emerald-500/30 text-emerald-200' 
              : notification.type === 'warn'
                ? 'bg-slate-900 border-amber-500/30 text-amber-200'
                : 'bg-slate-900 border-indigo-500/30 text-indigo-200'
          }`}>
            <div className="mt-0.5 flex-shrink-0">
              {notification.type === 'success' ? (
                <BookmarkCheck className="w-5 h-5 text-emerald-400" />
              ) : notification.type === 'warn' ? (
                <ShieldAlert className="w-5 h-5 text-amber-400" />
              ) : (
                <AlertCircle className="w-5 h-5 text-indigo-400" />
              )}
            </div>
            <div className="flex-1 space-y-1">
              <span className="font-bold block">
                {notification.type === 'success' ? '정식 수립 완수' : notification.type === 'warn' ? '알림 및 가이드' : '시스템 알림'}
              </span>
              <p className="opacity-95 text-[11px] leading-relaxed">{notification.message}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
