import React, { useState } from 'react';
import { 
  Sparkles, 
  Settings, 
  Copy, 
  Check, 
  Sliders, 
  BookOpen, 
  Compass, 
  MessageSquare, 
  X, 
  Cpu, 
  Layers,
  HelpCircle,
  FileCode
} from 'lucide-react';
import { ToneType, AudienceType, PromptConfig } from '../types';
import { PRESETS, DEFAULT_PROMPTS } from '../data/defaultData';

interface PromptStudioPanelProps {
  config: PromptConfig;
  onChangeConfig: (newConfig: PromptConfig) => void;
  onGenerateAI: () => void;
  isGenerating: boolean;
  generatedPromptText: string;
  onApplyPreset: (presetConfig: PromptConfig) => void;
}

export default function PromptStudioPanel({
  config,
  onChangeConfig,
  onGenerateAI,
  isGenerating,
  generatedPromptText,
  onApplyPreset
}: PromptStudioPanelProps) {
  const [activeTab, setActiveTab] = useState<'settings' | 'prompt'>('settings');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPromptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const audienceOptions: { value: AudienceType; label: string; desc: string }[] = [
    { value: 'teachers', label: '현직 교사 & 강사', desc: '업무 경감, 학생 소통 확대, 탈진 예방 중심' },
    { value: 'administrators', label: '교장, 장학사 & 교육청', desc: '거버넌스 안정, 실증 통계, 지역 격차 해결 중심' },
    { value: 'parents', label: '학부모', desc: '자녀 케어 정서, 안전한 AI, 학습 성취 입증 중심' },
    { value: 'startups', label: '에듀테크 비즈니스', desc: '프로토타이핑 이식 속도, 실증형 세일즈 설득 중심' }
  ];

  const toneOptions: { value: ToneType; label: string; icon: string; desc: string }[] = [
    { value: 'empathetic', label: '정서적 공감', icon: '❤️', desc: '교사의 가치 헌사와 교육 본질 예찬' },
    { value: 'bold', label: '파괴적 도전', icon: '🔥', desc: '일괄 교육 규탄 및 독보적 도약 선포' },
    { value: 'scholarly', label: '학술적 실증', icon: '🎓', desc: 'pedagogy 연구 부합과 오남용 방지 강조' },
    { value: 'practical', label: '실속 직관', icon: '⚡', desc: '사용법 연수 생략, 당장의 칼퇴 지원' }
  ];

  return (
    <div id="prompt-studio-panel" className="bg-slate-900 border-l border-slate-800 text-slate-100 flex flex-col h-full overflow-hidden shadow-2xl relative">
      {/* Panel Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/30">
            <Cpu className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <h2 className="font-sans font-semibold text-sm text-slate-200 tracking-tight">AI 에듀테크 프롬프트 스튜디오</h2>
            <p className="text-[10px] text-slate-500 font-mono">Edu-Next AI Copilot Studio v1.1</p>
          </div>
        </div>
        <div className="flex items-center space-x-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all ${
              activeTab === 'settings' 
                ? 'bg-indigo-600 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            기획설정
          </button>
          <button
            onClick={() => setActiveTab('prompt')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all flex items-center space-x-1 ${
              activeTab === 'prompt' 
                ? 'bg-indigo-600 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCode className="w-3 h-3" />
            <span>프롬프트 추출</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {activeTab === 'settings' ? (
          <>
            {/* Quick Preset Selector */}
            <div className="space-y-2">
              <label className="text-[11px] uppercase tracking-wider text-indigo-400 font-mono flex items-center space-x-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>검증된 즉시 적용 프리셋</span>
              </label>
              <div className="grid grid-cols-1 gap-2">
                {PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => onApplyPreset(preset.config)}
                    className="flex flex-col text-left p-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition"
                  >
                    <span className="text-xs font-medium text-slate-200 flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-amber-400 flex-shrink-0" />
                      <span className="truncate">{preset.name}</span>
                    </span>
                    <span className="text-[10px] text-slate-500 mt-1 truncate">
                      {preset.config.tone.toUpperCase()} • {preset.config.audience.toUpperCase()} Target
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Customizer */}
            <div className="space-y-4 pt-1">
              <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
                <Sliders className="w-4 h-4 text-slate-400" />
                <h3 className="text-xs font-semibold text-slate-300">포지셔닝 매트릭스 튜닝</h3>
              </div>

              {/* Solution Name */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400">솔루션 브랜드 이름</label>
                <input
                  type="text"
                  value={config.solutionName}
                  onChange={(e) => onChangeConfig({ ...config, solutionName: e.target.value })}
                  placeholder="예: 에듀-넥스트 AI"
                  className="w-full bg-slate-950 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-indigo-500 text-slate-200 transition"
                />
              </div>

              {/* Target Audience Dropdown */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400">타겟 페르소나 (Target Audience)</label>
                <div className="grid grid-cols-1 gap-1.5">
                  {audienceOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => onChangeConfig({ ...config, audience: opt.value })}
                      className={`flex flex-col text-left p-2 rounded-lg border text-xs transition ${
                        config.audience === opt.value
                          ? 'bg-indigo-950/20 border-indigo-500 text-indigo-200'
                          : 'bg-slate-950 border-slate-850 hover:bg-slate-900 text-slate-400'
                      }`}
                    >
                      <span className="font-semibold">{opt.label}</span>
                      <span className="text-[10px] opacity-80 mt-0.5">{opt.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tone Selection */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400">마케팅 필살기 톤앤매너</label>
                <div className="grid grid-cols-2 gap-2">
                  {toneOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => onChangeConfig({ ...config, tone: opt.value })}
                      className={`flex flex-col items-center justify-center p-2.5 rounded-lg border text-xs text-center transition ${
                        config.tone === opt.value
                          ? 'bg-indigo-950/20 border-indigo-500 text-indigo-200'
                          : 'bg-slate-950 border-slate-850 hover:bg-slate-900 text-slate-400'
                      }`}
                    >
                      <span className="text-lg mb-1">{opt.icon}</span>
                      <span className="font-semibold block">{opt.label}</span>
                      <span className="text-[9px] opacity-70 mt-0.5 leading-tight">{opt.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary Value Highlight */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400">핵심 소구점 (Value Proposition)</label>
                <input
                  type="text"
                  value={config.primaryValue}
                  onChange={(e) => onChangeConfig({ ...config, primaryValue: e.target.value })}
                  placeholder="예: 실시간 완전 적응형 개별 피드백망 구축"
                  className="w-full bg-slate-950 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-indigo-500 text-slate-200 transition"
                />
              </div>

              {/* Custom Concept TextArea */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400">선생님만의 특화 컨셉 추가 지정 (자유 기재)</label>
                <textarea
                  value={config.customConcept}
                  onChange={(e) => onChangeConfig({ ...config, customConcept: e.target.value })}
                  rows={3}
                  placeholder="예: 채점 툴을 사용할 때마다 지역 아동 공부방 예산 기금으로 자동 환원되는 착한 기술 캠페인을 강조하고 싶어."
                  className="w-full bg-slate-950 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-indigo-500 text-slate-200 transition resize-none leading-relaxed"
                />
              </div>
            </div>

            {/* Run with Gemini Button */}
            <div className="pt-2">
              <button
                onClick={onGenerateAI}
                disabled={isGenerating}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 hover:from-indigo-500 hover:to-fuchsia-500 text-white font-sans font-semibold text-xs transition-all shadow-md active:scale-95 disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center space-x-2"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Gemini AI 가 랜딩페이지 완전 재설정 중...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 animate-pulse text-amber-300" />
                    <span>Gemini API로 랜딩 카피 & 프롬프트 커스텀 생성</span>
                  </>
                )}
              </button>
              <p className="text-[10px] text-slate-500 text-center mt-1.5 leading-relaxed">
                * 위에서 설정한 파라미터를 기반으로 Gemini-3.5-Flash가 완벽한 문장과 <br />
                이에 최적화된 프롬프트 코드를 생성하고 마크업을 즉시 업데이트합니다.
              </p>
            </div>
          </>
        ) : (
          <div className="space-y-4 h-full flex flex-col">
            {/* Prompt Viewer Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <FileCode className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold text-slate-300">추출된 최고급 LLM 프롬프트</span>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center space-x-1 px-2.5 py-1 text-[11px] bg-slate-950 border border-slate-800 text-slate-300 rounded hover:bg-slate-800 hover:text-white transition"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-medium">복사 완료!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>클립보드 복사</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              이 프롬프트는 에듀테크와 에드넥스트 AI 요약의 5대 코어 가치(초개인화, 교사의 실효적 칼퇴, 인지 윤리 가드, 보편 평등, 샌드박스 도입)를 완벽하게 반영하여 타겟 오디언스에 맞게 구조화된 프롬프트입니다. 타 LLM에 붙여넣어 무제한 고도화 카피를 도출하세요.
            </p>

            {/* Prompt Viewport */}
            <div className="flex-1 bg-slate-950 border border-slate-800 p-3 rounded-xl overflow-auto select-all font-mono text-[11px] text-slate-300 leading-relaxed max-h-[460px] relative">
              <pre className="whitespace-pre-wrap">{generatedPromptText}</pre>
            </div>
          </div>
        )}
      </div>

      {/* Info Footer */}
      <div className="p-3 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-[10px] text-slate-500">
        <span className="flex items-center space-x-1">
          <BookOpen className="w-3" />
          <span>K-에듀테크 실증 실학 기조</span>
        </span>
        <span>AI Studio Project v1</span>
      </div>
    </div>
  );
}
