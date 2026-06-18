import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Users, 
  AlertCircle, 
  Clock, 
  ShieldCheck, 
  ChevronRight, 
  BookOpen, 
  Sparkles, 
  Bot, 
  HelpCircle, 
  CheckCircle2, 
  ArrowRight,
  Gauge,
  Heart,
  Network,
  Zap,
  RotateCw,
  Award,
  Globe2
} from 'lucide-react';
import { LandingPageCopy, ToneType, AudienceType } from '../types';

interface EduNextLandingPageProps {
  copy: LandingPageCopy;
  tone: ToneType;
  audience: AudienceType;
  solutionName: string;
}

export default function EduNextLandingPage({
  copy,
  tone,
  audience,
  solutionName
}: EduNextLandingPageProps) {
  // States for interactive widgets
  
  // Widget 1: Student Adaptive Pathway Slider
  const [learningGap, setLearningGap] = useState<number>(30); // 0 (Severe Gap) to 100 (Mastery)
  
  // Widget 2: Teacher workload calculator
  const [gradingHours, setGradingHours] = useState<number>(10);
  const [adminHours, setAdminHours] = useState<number>(8);
  const [lessonPrepHours, setLessonPrepHours] = useState<number>(12);
  const savedGrading = Math.round(gradingHours * 0.8);
  const savedAdmin = Math.round(adminHours * 0.7);
  const savedPrep = Math.round(lessonPrepHours * 0.4);
  const totalSaved = savedGrading + savedAdmin + savedPrep;

  // Widget 3: Teacher Final Approval Safe Guard simulator
  const [safetyOverrideActive, setSafetyOverrideActive] = useState<boolean>(true);
  const [hoveredStep, setHoveredStep] = useState<number>(0);
  
  // Widget 4: Active Sandbox Tab
  const [activeSandboxTab, setActiveSandboxTab] = useState<number>(0);

  // Dynamic style adjustments based on TONE
  const getBannerBadgeStyles = () => {
    switch (tone) {
      case 'empathetic':
        return 'bg-rose-50 border-rose-200 text-rose-700';
      case 'bold':
        return 'bg-amber-50 border-amber-200 text-amber-700 font-extrabold tracking-wider';
      case 'scholarly':
        return 'bg-emerald-50 border-emerald-200 text-emerald-800';
      case 'practical':
        return 'bg-sky-50 border-sky-200 text-sky-700';
    }
  };

  const getAccentColor = () => {
    switch (tone) {
      case 'empathetic': return 'rose';
      case 'bold': return 'amber';
      case 'scholarly': return 'emerald';
      case 'practical': return 'sky';
    }
  };

  const getAccentTextClass = () => {
    switch (tone) {
      case 'empathetic': return 'text-rose-600';
      case 'bold': return 'text-amber-600';
      case 'scholarly': return 'text-emerald-700';
      case 'practical': return 'text-sky-600';
    }
  };

  const getAccentBgClass = () => {
    switch (tone) {
      case 'empathetic': return 'bg-rose-600 hover:bg-rose-700';
      case 'bold': return 'bg-amber-600 hover:bg-amber-700 text-slate-900';
      case 'scholarly': return 'bg-emerald-700 hover:bg-emerald-800';
      case 'practical': return 'bg-sky-600 hover:bg-sky-700';
    }
  };

  const getGradientText = () => {
    switch (tone) {
      case 'empathetic': return 'from-rose-600 to-indigo-600';
      case 'bold': return 'from-amber-600 to-orange-700';
      case 'scholarly': return 'from-emerald-700 to-teal-800';
      case 'practical': return 'from-sky-600 to-indigo-600';
    }
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-6 h-6 text-indigo-500" />;
      case 'Users': return <Users className="w-6 h-6 text-purple-500" />;
      case 'AlertCircle': return <AlertCircle className="w-6 h-6 text-rose-500" />;
      case 'Clock': return <Clock className="w-6 h-6 text-amber-500" />;
      default: return <AlertCircle className="w-6 h-6 text-slate-500" />;
    }
  };

  return (
    <div id="edu-next-landing-page" className="bg-white text-slate-950 font-sans min-h-screen selection:bg-indigo-100 selection:text-indigo-900 scroll-smooth">
      {/* Mini Top Banner warning */}
      <div className="bg-slate-50 border-b border-rose-100/60 py-2 px-4 text-center">
        <p className="text-[11px] text-slate-500 font-medium">
          현재는 <span className="text-indigo-600 font-semibold uppercase">{tone} (우익/좌우 대변 선호톤)</span> 컨셉 데모를 실시간 시뮬레이션 중입니다. 오른쪽 조율 컨트롤러에서 자유롭게 변경 가능합니다.
        </p>
      </div>

      {/* Floating Indicator */}
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-sm tracking-tighter hover:rotate-6 transition-all shadow-md">
            EN
          </div>
          <span className="font-sans font-bold text-base text-slate-900 tracking-tight">{solutionName}</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="text-xs bg-slate-100 border border-slate-200/50 text-slate-600 px-2.5 py-1 rounded-full capitalize font-mono">
            페르소나: {audience}
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 max-w-5xl mx-auto px-6">
        <div className="text-center space-y-6 relative z-10">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border text-[11px] font-semibold transition-all shadow-sm bg-slate-50">
            <span className={`w-2 h-2 rounded-full bg-indigo-500 animate-ping`} />
            <span className="text-slate-600 font-semibold">K-AI 교육 실증 가이드라인 탑재</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.12]">
            <span className={`bg-gradient-to-r ${getGradientText()} bg-clip-text text-transparent`}>
              {copy.heroTitle}
            </span>
          </h1>

          <p className="text-sm md:text-base text-slate-500 max-w-2xl mx-auto font-sans leading-relaxed">
            {copy.heroSubtitle}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a 
              href="#sandbox-builder"
              className={`px-6 py-3.5 rounded-xl text-white font-semibold text-xs tracking-tight shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center space-x-2 ${getAccentBgClass()}`}
            >
              <span>{copy.ctaText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <div className="text-[11px] text-slate-400 font-mono">
              * 별도 가입비 없이 즉시 테스트 가동 제공
            </div>
          </div>
        </div>

        {/* Decorative subtle background overlay blur representing the tone accent */}
        <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-[120px] opacity-[0.08] pointer-events-none transition-all ${
          tone === 'empathetic' ? 'bg-rose-500' :
          tone === 'bold' ? 'bg-amber-500' :
          tone === 'scholarly' ? 'bg-emerald-500' : 'bg-sky-500'
        }`} />
      </section>

      {/* Problem Agitation Section */}
      <section className="bg-slate-50 py-16 border-t border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
              {copy.problemTitle}
            </h2>
            <p className="text-xs text-slate-400 max-w-xl mx-auto font-sans">
              22개 에듀테크 백서 및 실제 현장 교사 인터뷰가 가리키는 교정의 고질적 모순점
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.problems.map((p, idx) => (
              <div key={p.id} className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-all group">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase font-mono tracking-wider text-slate-400 font-semibold">{idx + 1}. Pain point</span>
                    <span className="p-2 bg-slate-50 rounded-xl">{renderIcon(p.icon)}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 group-hover:text-indigo-600 transition-colors">{p.title}</h3>
                    <p className="text-xs text-slate-400 font-sans mt-2 leading-relaxed">{p.description}</p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">실태 분석 지수</span>
                  <span className="text-xl font-black font-mono text-slate-900 group-hover:text-red-500 transition-colors">{p.stat}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Core Values / Solutions Section */}
      <section className="py-20 max-w-5xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase tracking-widest font-mono text-indigo-500 font-bold block">CORE KEY VALUE</span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            {copy.solutionTitle}
          </h2>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            화려한 구호가 아닌 실효성에 초점을 맞춘 4대 중점적 인텔리전트 교육 프레임웨어가 탑재되었습니다.
          </p>
        </div>

        {/* Value 1 Item with Interactive Pathway Simulator */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-slate-100 pb-12">
          {/* Text block */}
          <div className="md:col-span-5 space-y-4">
            <span className="inline-block px-2.5 py-1 rounded-md bg-indigo-50 text-[10px] font-bold text-indigo-600">
              {copy.solutions[0]?.badge || '차별화된 개인화'}
            </span>
            <h3 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
              {copy.solutions[0]?.title || '가변형 초개인화 적응식 솔루션'}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              {copy.solutions[0]?.description || '학생 개개인의 인지 맵 상태를 정교하게 맵핑해 맞춤 학습 경로를 생성합니다.'}
            </p>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-[11px] text-slate-500 font-medium">
                ⚡ <span className="font-semibold text-slate-800">핵심 실증 지표:</span> {copy.solutions[0]?.highlight || '학습 성취도 점수 42% 상향 입증'}
              </p>
            </div>
          </div>
          {/* Interactive Widget block */}
          <div className="md:col-span-7 bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span>[시뮬레이터] 학생 인지맵 & 실시간 적응 경로</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono">가변 모니터</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center text-[11px] text-slate-500 font-semibold">
                <span>학생의 기초 학습 이해 수준 튜닝</span>
                <span className="text-indigo-600 font-black">{learningGap}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={learningGap}
                onChange={(e) => setLearningGap(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            {/* Dynamic flow mock node layout based on slider */}
            <div className="grid grid-cols-4 gap-2 pt-2">
              <div className="bg-white p-2.5 rounded-lg border border-slate-200/60 text-center">
                <span className="text-[9px] uppercase font-mono block text-slate-400">분석</span>
                <span className="text-[10px] font-bold text-slate-800">단위진단</span>
              </div>
              
              <div className={`p-2.5 rounded-lg border text-center transition-all ${
                learningGap < 40 
                  ? 'bg-rose-50 border-rose-200 shadow-sm' 
                  : learningGap < 80 
                    ? 'bg-amber-50 border-amber-200' 
                    : 'bg-emerald-50 border-emerald-200'
              }`}>
                <span className="text-[9px] uppercase font-mono block text-slate-400">난이도 추천</span>
                <span className="text-[10px] font-bold text-slate-800 truncate block">
                  {learningGap < 40 ? '개념 보충 징검다리' : learningGap < 80 ? '표준 응용 코스' : '심화 수능형'}
                </span>
              </div>

              <div className="bg-white p-2.5 rounded-lg border border-slate-200/60 text-center">
                <span className="text-[9px] uppercase font-mono block text-slate-400">교수 통계</span>
                <span className="text-[10px] font-bold text-slate-800">오답 역추적</span>
              </div>

              <div className="bg-indigo-50 p-2.5 rounded-lg border border-indigo-100 text-center">
                <span className="text-[9px] uppercase font-mono block text-indigo-400">최종 결과예측</span>
                <span className="text-[10px] font-bold text-indigo-900 block font-mono">
                  {Math.round(45 + (learningGap * 0.5)) + "%"} 확보
                </span>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 leading-relaxed leading-[1.3] text-center">
              * 실제 솔루션에서는 분석기가 0.1초 단위로 학습 오답 패턴을 연산하여 문장의 보충 난이도를 맞춤 배포 인쇄합니다.
            </p>
          </div>
        </div>

        {/* Value 2 Item with Workload Saved Calculator */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-slate-100 pb-12">
          {/* Interactive Widget block */}
          <div className="md:col-span-7 bg-slate-50 p-5 rounded-2xl border border-slate-100 order-last md:order-first space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>[계산기] 교사 주간 행정 절감 및 퇴근 시뮬레이션</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono">칼퇴 계산기</span>
            </div>

            <div className="space-y-3.5">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] text-indigo-950 font-semibold">
                  <span>주당 시험 채점/평가표 작성 시간</span>
                  <span>{gradingHours}시간</span>
                </div>
                <input 
                  type="range" min="2" max="25" value={gradingHours}
                  onChange={(e) => setGradingHours(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-200 rounded appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] text-indigo-950 font-semibold">
                  <span>주당 각종 공문서 및 기안 작성 시간</span>
                  <span>{adminHours}시간</span>
                </div>
                <input 
                  type="range" min="2" max="25" value={adminHours}
                  onChange={(e) => setAdminHours(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-200 rounded appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] text-indigo-950 font-semibold">
                  <span>주당 수업안 마련 및 미디어 조율 시간</span>
                  <span>{lessonPrepHours}시간</span>
                </div>
                <input 
                  type="range" min="5" max="30" value={lessonPrepHours}
                  onChange={(e) => setLessonPrepHours(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-200 rounded appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
            </div>

            <div className="bg-indigo-600 p-4 rounded-xl text-white flex items-center justify-between shadow-sm">
              <div>
                <span className="text-[9px] uppercase tracking-wider block opacity-75">에듀-넥스트 AI 자동화 확보</span>
                <span className="text-sm font-bold">주간 자유 시간 추가확보</span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black font-mono">주 {totalSaved}시간 세이브</span>
                <p className="text-[9px] opacity-80 mt-0.5">평균 주 2~3일의 야근이 사라집니다</p>
              </div>
            </div>
          </div>
          {/* Text block */}
          <div className="md:col-span-5 space-y-4">
            <span className="inline-block px-2.5 py-1 rounded-md bg-amber-50 text-[10px] font-bold text-amber-700">
              {copy.solutions[1]?.badge || '교사의 퇴근 행복'}
            </span>
            <h3 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
              {copy.solutions[1]?.title || '가장 빠른 행정 제거, 다시 학생의 상담 속으로'}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              {copy.solutions[1]?.description || '학사 양식 분석과 시험 오답 서면 피드백을 단 1초만에 기획 원안 생성해 주는 AI 학사 도우미 비서 지원.'}
            </p>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-[11px] text-slate-500 font-medium">
                ⚡ <span className="font-semibold text-slate-800">핵심 실증 지표:</span> {copy.solutions[1]?.highlight || '학사 행정 소요 일평균 1.8시간 축소 확인'}
              </p>
            </div>
          </div>
        </div>

        {/* Value 3 Item with Approval Guard simulator */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-slate-100 pb-12">
          {/* Text block */}
          <div className="md:col-span-5 space-y-4">
            <span className="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-[10px] font-bold text-emerald-800">
              {copy.solutions[2]?.badge || '안전성과 주권'}
            </span>
            <h3 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
              {copy.solutions[2]?.title || '무할루시네이션 가드 & 교사 통제 주도권'}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              {copy.solutions[2]?.description || '인공지능의 부정 편향과 사실왜곡 환각을 1단계 필터 제어하고, 교사의 최종 승인을 거쳐서 공문이나 메일이 전송됩니다.'}
            </p>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-[11px] text-slate-500 font-medium">
                ⚡ <span className="font-semibold text-slate-800">핵심 실증 지표:</span> {copy.solutions[2]?.highlight || '자체 보정 장치 통과 학내 AI 윤리 가드 무결선'}
              </p>
            </div>
          </div>
          {/* Interactive Widget block */}
          <div className="md:col-span-7 bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>[시뮬레이터] 오남용·환각 방지 휴먼 인 더 루프(HITL) 제어</span>
              </span>
              <button 
                onClick={() => setSafetyOverrideActive(!safetyOverrideActive)}
                className={`text-[10px] font-bold px-2.5 py-1 rounded-md border transition ${
                  safetyOverrideActive 
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300' 
                    : 'bg-slate-200 text-slate-600 border-slate-300'
                }`}
              >
                {safetyOverrideActive ? '안전 장치 작동 중' : '비동작 상태 (위험)'}
              </button>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1.5">
              <span className="text-[10px] tracking-wider text-slate-400 font-bold block">[학생 수학 오답 종합 리포트 임시 초안]</span>
              
              <div className="space-y-1">
                <p className="text-xs text-slate-800">
                  학생 지영이는 분수 덧셈에서 연속적인 계통 오답을 보이고 있으며, <br />
                  <span className={safetyOverrideActive ? 'bg-amber-100/80 px-1 border-b border-amber-400' : 'text-red-500 font-semibold'}>
                    {safetyOverrideActive 
                      ? '그에 알맞은 초등 수학 교과 보충 학습 2단계 적용을 권장합니다.'
                      : '교육 연구 결과가 누락된 근거 불투명 가상의 대학수학 미적분 공식 투입을 제안합니다. (환각 상태)'
                    }
                  </span>
                </p>
              </div>

              {safetyOverrideActive && (
                <div className="text-[10px] text-emerald-700 bg-emerald-50 p-2 rounded-lg border border-emerald-100 flex items-center space-x-2 mt-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0 animate-pulse" />
                  <span>학술 가이드라인 제 3조 필터로 비정상 제안(미적분 도입) 차단 및 교정 완료!</span>
                </div>
              )}
            </div>

            <p className="text-[10px] text-slate-400 leading-[1.3] text-center">
              * 교사가 승인하기 전에는 그 어떠한 AI 카운셀 내용도 밖으로 나가지 않아 가짜 정보 주입을 완벽히 퇴치합니다.
            </p>
          </div>
        </div>

        {/* Value 4 Item: Equity & Regional Access */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Visual card */}
          <div className="md:col-span-7 bg-indigo-950 text-white p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between h-56 shadow-md order-last md:order-none">
            <div className="flex items-center justify-between">
              <span className="text-[11px] tracking-wider uppercase font-mono text-indigo-300">Regional Equity Visual Map</span>
              <Globe2 className="w-5 h-5 text-indigo-300 animate-spin" style={{ animationDuration: '40s' }} />
            </div>
            
            <div className="space-y-2">
              <span className="text-xs bg-indigo-900 border border-indigo-700 font-semibold text-indigo-100 px-2 py-0.5 rounded">
                소외 학교 맞춤형 리밸런서 동작
              </span>
              <p className="text-xs text-slate-300 leading-relaxed max-w-md">
                인터넷이나 노후 단말기가 깔린 전교생 15인의 분교 학교라 하더라도 로딩 버퍼 없이 동일 수치의 분석 알고리즘이 지원됩니다.
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] text-indigo-200 border-t border-indigo-900 pt-3 mt-2">
              <span>수도권 대비 전국 성취도 평준화 인가</span>
              <span className="font-mono font-bold">오차범위 1.2% 내 무오차 보정</span>
            </div>
          </div>
          {/* Text block */}
          <div className="md:col-span-5 space-y-4">
            <span className="inline-block px-2.5 py-1 rounded-md bg-purple-50 text-[10px] font-bold text-purple-700">
              {copy.solutions[3]?.badge || '교육 수평화'}
            </span>
            <h3 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
              {copy.solutions[3]?.title || '시공간 격차 제로, 동등한 기회 인프라'}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              {copy.solutions[3]?.description || '수도권 고비용 대규모 학교에 편중되지 않도록 경량 보급 및 지역 데이터 분석 기술을 연계 적용합니다.'}
            </p>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-[11px] text-slate-500 font-medium">
                ⚡ <span className="font-semibold text-slate-800">핵심 실증 지표:</span> {copy.solutions[3]?.highlight || '전 비수도권 시범학교 격차 점검 통과'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sandbox & Step-by-Step Implementation */}
      <section id="sandbox-builder" className="bg-slate-50 py-16 border-t border-b border-indigo-50/50">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
              {copy.sandboxTitle}
            </h2>
            <p className="text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">
              {copy.sandboxDescription}
            </p>
          </div>

          {/* Dynamic Tabs and step demonstration */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md overflow-hidden max-w-3xl mx-auto">
            {/* Tab selection */}
            <div className="grid grid-cols-3 border-b border-slate-100">
              {copy.sandboxSteps.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSandboxTab(idx)}
                  className={`py-3 px-4 text-xs font-semibold text-center border-r border-slate-100 last:border-0 transition-all ${
                    activeSandboxTab === idx 
                      ? 'bg-slate-900 text-white' 
                      : 'bg-white text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span className="block text-[9px] opacity-75 uppercase font-mono tracking-wider">{step.step}</span>
                  <span className="truncate block mt-0.5">{step.title}</span>
                </button>
              ))}
            </div>

            {/* Sandbox simulation content */}
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between text-xs border-b border-slate-100 pb-2">
                <span className="font-mono text-indigo-600 font-bold">도입 타임라인: {copy.sandboxSteps[activeSandboxTab]?.timeframe}</span>
                <span className="text-slate-400 text-[10px]">체험 샌드박스 시뮬레이션 존</span>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-900">{copy.sandboxSteps[activeSandboxTab]?.title}</h4>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">{copy.sandboxSteps[activeSandboxTab]?.description}</p>
              </div>

              {/* Unique interactive mock item per tab */}
              {activeSandboxTab === 0 && (
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/50 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-bold">
                    <span>테스트 클래스 가상 채점 시트</span>
                    <span className="text-emerald-600">[자동화 완료]</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[10px] text-slate-600">
                    <div className="bg-white p-2 rounded border border-slate-200 text-center">
                      <span className="block text-slate-400">지영이 수학</span>
                      <span className="font-bold text-slate-800">85점 (보충지정)</span>
                    </div>
                    <div className="bg-white p-2 rounded border border-slate-200 text-center">
                      <span className="block text-slate-400">민우 수학</span>
                      <span className="font-bold text-slate-800">95점 (심화과제)</span>
                    </div>
                    <div className="bg-white p-2 rounded border border-slate-200 text-center">
                      <span className="block text-slate-400">수진 수학</span>
                      <span className="font-bold text-slate-800">72점 (동작체계)</span>
                    </div>
                  </div>
                </div>
              )}

              {activeSandboxTab === 1 && (
                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200/50 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-600 font-extrabold pb-1 border-b border-slate-200">
                    <span>행정 공무 양식 어드바이저 챗봇</span>
                    <span className="text-indigo-600 animate-pulse">대기 중..</span>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-relaxed leading-[1.35]">
                    교사: "학교 방과 후 맞춤 학급 예산 기출 세안 기안서 양식을 도출해 줘." <br />
                    AI챗봇: <span className="font-medium text-slate-800">"[추천 양식] 2026 기출 획정 지침서 제 4호 문안 기획 초안을 마련했습니다. 다운 받으시겠습니까?"</span>
                  </p>
                </div>
              )}

              {activeSandboxTab === 2 && (
                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200/50 space-y-2 text-center text-slate-600">
                  <span className="text-[10px] font-bold tracking-tight text-slate-400 uppercase block">INTEGRATED ANALYTICAL CENTRE</span>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 h-full w-4/5 animate-pulse" />
                  </div>
                  <span className="text-[10px] block font-mono text-indigo-700">종합 학습 성장 전학교 제어율 80% 탑재 완결</span>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button 
                  onClick={() => alert('본 어플리케이션은 데모 시뮬레이터이며, 실제 계약은 우측 패널의 프롬프트를 전송해 연합해 주십시오.')}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] rounded-lg transition"
                >
                  과정 정식 신청하기
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Evidence block */}
      <section className="py-20 max-w-5xl mx-auto px-6 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="space-y-4 md:max-w-xl">
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-slate-100 border text-[10px] font-mono font-bold text-slate-600">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            <span>실용적 실물 교육학 부합</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight leading-snug">
            {copy.trustTitle}
          </h2>
          <p className="text-xs text-slate-400 font-sans leading-relaxed">
            무의미한 학원용 끼워팔기식 디지털 장난감이 아닙니다. 국가 교육 현장과 실제 교사의 가치관을 엄격한 심사 아래 통제하고 부합시킨 교육 학술의 결실입니다.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200/70 p-6 rounded-2xl text-center w-full md:w-80 flex flex-col items-center justify-center space-y-2">
          <span className="text-4xl md:text-5xl font-black font-mono text-slate-900 tracking-tighter block text-indigo-600">
            {copy.evidenceStat}
          </span>
          <span className="text-xs font-semibold text-slate-800 block">
            {copy.evidenceLabel}
          </span>
          <p className="text-[10px] text-slate-400 font-sans max-w-[220px]">
            * 대한민국 초중등 현역 교수학 공학 검증 지침 완벽 통과 및 실태 입증 기준
          </p>
        </div>
      </section>

      {/* Final Bottom CTA */}
      <section className="py-20 text-center max-w-5xl mx-auto px-6 space-y-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
          아이들의 눈망울과 당신의 저녁을 위한 교두보
        </h2>
        <p className="text-xs text-slate-400 max-w-lg mx-auto font-sans leading-relaxed">
          어떠한 부담감도 없이, 현 교정에 최적화된 마이크로 도구부터 샌드박스로 가볍게 셋업해 효과를 지켜보세요.
        </p>
        <div className="pt-2">
          <a
            href="#sandbox-builder"
            className={`px-8 py-4 rounded-xl text-white font-bold text-xs tracking-tight shadow-md hover:shadow-lg transition cursor-pointer inline-flex items-center space-x-2 ${getAccentBgClass()}`}
          >
            <span>지금 바로 미래 시작하기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
