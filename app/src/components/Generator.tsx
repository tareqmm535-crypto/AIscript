import React, { useState, useRef, useCallback } from 'react';
import {
  Wand2,
  Terminal,
  Monitor,
  Settings,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { generateScript, type GeneratorOptions } from '../hooks/useSystemPrompt';
import CodeEditor from './CodeEditor';

const Generator: React.FC = () => {
  const { ref: sectionRef, isInView } = useInView({ threshold: 0.1 });

  const [description, setDescription] = useState('');
  const [options, setOptions] = useState<GeneratorOptions>({
    scriptType: 'LocalScript',
    environment: 'StarterPlayerScripts',
    complexity: 2,
    includeComments: true,
  });
  const [apiKey, setApiKey] = useState('');
  const [provider, setProvider] = useState<'openai' | 'anthropic'>('openai');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationError, setValidationError] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleGenerate = async () => {
    setValidationError('');
    setError('');

    if (!description.trim()) {
      setValidationError('الرجاء كتابة وصف للسكريبت');
      return;
    }

    if (!apiKey.trim()) {
      setValidationError('الرجاء إدخال مفتاح API');
      return;
    }

    setIsLoading(true);
    setGeneratedCode('');

    try {
      const code = await generateScript(description, options, apiKey, provider);
      // Extract code from markdown code blocks if present
      const codeBlockMatch = code.match(/```(?:lua)?\n?([\s\S]*?)```/);
      const cleanCode = codeBlockMatch ? codeBlockMatch[1].trim() : code;
      setGeneratedCode(cleanCode);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'حدث خطأ غير متوقع';
      setError(`حدث خطأ أثناء التوليد: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOptionChange = useCallback(
    <K extends keyof GeneratorOptions>(key: K, value: GeneratorOptions[K]) => {
      setOptions((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const complexityLabels = { 1: 'بسيط', 2: 'متوسط', 3: 'متقدم' };

  return (
    <section
      id="generator"
      ref={sectionRef}
      className="py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div
          className={`text-center mb-10 transition-all duration-600 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <h2 className="font-cairo font-bold text-3xl text-roblox-text-primary">
            منطقة التوليد
          </h2>
          <p className="mt-2 text-roblox-text-secondary">
            اكتب وصفاً مفصلاً واحصل على سكريبت جاهز
          </p>
        </div>

        {/* Generator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar - Options */}
          <div
            className={`transition-all duration-600 ${
              isInView
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-5'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            <div className="bg-roblox-surface border border-roblox-border rounded-xl p-5 space-y-5">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="w-5 h-5 text-roblox-accent" />
                <h3 className="font-semibold text-roblox-text-primary">
                  خيارات التوليد
                </h3>
              </div>

              {/* API Key Input */}
              <div className="space-y-2">
                <label className="text-sm text-roblox-text-secondary block">
                  مفتاح API
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk-... أو ant-..."
                  className="w-full px-3 py-2.5 bg-roblox-bg border border-roblox-border rounded-lg text-roblox-text-primary text-sm placeholder:text-roblox-text-muted focus:outline-none focus:border-roblox-accent focus:ring-1 focus:ring-roblox-accent/20 transition-all"
                />
              </div>

              {/* Provider Selection */}
              <div className="space-y-2">
                <label className="text-sm text-roblox-text-secondary block">
                  مزود الخدمة
                </label>
                <div className="flex rounded-lg overflow-hidden border border-roblox-border">
                  <button
                    onClick={() => setProvider('openai')}
                    className={`flex-1 py-2 text-sm font-medium transition-all ${
                      provider === 'openai'
                        ? 'bg-roblox-accent text-roblox-bg'
                        : 'bg-roblox-bg text-roblox-text-secondary hover:text-roblox-text-primary'
                    }`}
                  >
                    OpenAI
                  </button>
                  <button
                    onClick={() => setProvider('anthropic')}
                    className={`flex-1 py-2 text-sm font-medium transition-all ${
                      provider === 'anthropic'
                        ? 'bg-roblox-accent text-roblox-bg'
                        : 'bg-roblox-bg text-roblox-text-secondary hover:text-roblox-text-primary'
                    }`}
                  >
                    Anthropic
                  </button>
                </div>
              </div>

              {/* Script Type */}
              <div className="space-y-2">
                <label className="text-sm text-roblox-text-secondary flex items-center gap-2">
                  <Terminal className="w-4 h-4" />
                  نوع السكريبت
                </label>
                <div className="flex rounded-lg overflow-hidden border border-roblox-border">
                  <button
                    onClick={() => handleOptionChange('scriptType', 'LocalScript')}
                    className={`flex-1 py-2 text-sm font-medium transition-all ${
                      options.scriptType === 'LocalScript'
                        ? 'bg-roblox-accent text-roblox-bg'
                        : 'bg-roblox-bg text-roblox-text-secondary hover:text-roblox-text-primary'
                    }`}
                  >
                    LocalScript
                  </button>
                  <button
                    onClick={() => handleOptionChange('scriptType', 'Script')}
                    className={`flex-1 py-2 text-sm font-medium transition-all ${
                      options.scriptType === 'Script'
                        ? 'bg-roblox-accent text-roblox-bg'
                        : 'bg-roblox-bg text-roblox-text-secondary hover:text-roblox-text-primary'
                    }`}
                  >
                    Script
                  </button>
                </div>
              </div>

              {/* Environment */}
              <div className="space-y-2">
                <label className="text-sm text-roblox-text-secondary flex items-center gap-2">
                  <Monitor className="w-4 h-4" />
                  بيئة التشغيل
                </label>
                <select
                  value={options.environment}
                  onChange={(e) =>
                    handleOptionChange(
                      'environment',
                      e.target.value as GeneratorOptions['environment']
                    )
                  }
                  className="w-full px-3 py-2.5 bg-roblox-bg border border-roblox-border rounded-lg text-roblox-text-primary text-sm focus:outline-none focus:border-roblox-accent focus:ring-1 focus:ring-roblox-accent/20 transition-all appearance-none cursor-pointer"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394A3B8' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'left 0.75rem center',
                  }}
                >
                  <option value="StarterPlayerScripts">StarterPlayerScripts</option>
                  <option value="ServerScriptService">ServerScriptService</option>
                  <option value="ReplicatedStorage">ReplicatedStorage</option>
                  <option value="StarterGui">StarterGui</option>
                </select>
              </div>

              {/* Complexity Slider */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm text-roblox-text-secondary">
                    مستوى التعقيد
                  </label>
                  <span className="text-sm font-medium text-roblox-accent">
                    {complexityLabels[options.complexity]}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={1}
                  value={options.complexity}
                  onChange={(e) =>
                    handleOptionChange('complexity', Number(e.target.value) as 1 | 2 | 3)
                  }
                  className="w-full h-2 bg-roblox-border rounded-full appearance-none cursor-pointer accent-roblox-accent"
                  style={{
                    accentColor: '#00B06F',
                  }}
                />
                <div className="flex justify-between text-xs text-roblox-text-muted">
                  <span>بسيط</span>
                  <span>متوسط</span>
                  <span>متقدم</span>
                </div>
              </div>

              {/* Include Comments Toggle */}
              <div className="flex items-center justify-between">
                <label className="text-sm text-roblox-text-secondary">
                  تضمين شرح مفصل
                </label>
                <button
                  onClick={() =>
                    handleOptionChange('includeComments', !options.includeComments)
                  }
                  className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                    options.includeComments ? 'bg-roblox-accent' : 'bg-roblox-border'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-200 ${
                      options.includeComments
                        ? 'translate-x-5 rtl:translate-x-5'
                        : 'translate-x-0.5 rtl:translate-x-0.5'
                    }`}
                  />
                </button>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-base bg-roblox-accent text-roblox-bg hover:bg-roblox-accent-hover transition-all duration-150 shadow-accent hover:shadow-accent-hover active:scale-[0.97] disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    جاري التوليد...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    توليد السكريبت
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Main Area - Input & Code */}
          <div
            className={`lg:col-span-2 transition-all duration-600 ${
              isInView
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-5'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            <div className="space-y-4">
              {/* Description Textarea */}
              <div>
                <textarea
                  ref={textareaRef}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setValidationError('');
                  }}
                  placeholder="صف السكريبت الذي تريده بالتفصيل... (مثال: صمم لي لوحة UI تحتوي على زر طيران وزر زيادة سرعة اللاعب)"
                  className="w-full h-32 px-4 py-3 bg-roblox-bg border border-roblox-border rounded-xl text-roblox-text-primary placeholder:text-roblox-text-muted focus:outline-none focus:border-roblox-accent focus:ring-1 focus:ring-roblox-accent/20 transition-all resize-y font-cairo"
                />
                {validationError && (
                  <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{validationError}</span>
                  </div>
                )}
              </div>

              {/* Code Editor or Loading State */}
              {isLoading ? (
                <div className="bg-roblox-code-bg border border-roblox-code-border rounded-xl overflow-hidden">
                  {/* Code Header Skeleton */}
                  <div className="flex items-center justify-between px-4 py-3 bg-roblox-code-header border-b border-roblox-code-border">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-roblox-code-red" />
                      <div className="w-3 h-3 rounded-full bg-roblox-code-yellow" />
                      <div className="w-3 h-3 rounded-full bg-roblox-code-green" />
                    </div>
                    <div className="h-4 w-32 bg-roblox-code-border rounded animate-shimmer" />
                    <div className="h-7 w-20 bg-roblox-code-border rounded animate-shimmer" />
                  </div>
                  {/* Code Body Skeleton */}
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-roblox-code-border rounded animate-shimmer w-full" />
                    <div className="h-4 bg-roblox-code-border rounded animate-shimmer w-4/5" />
                    <div className="h-4 bg-roblox-code-border rounded animate-shimmer w-3/4" />
                    <div className="h-4 bg-roblox-code-border rounded animate-shimmer w-5/6" />
                    <div className="h-4 bg-roblox-code-border rounded animate-shimmer w-2/3" />
                  </div>
                </div>
              ) : error ? (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-red-400">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm">{error}</span>
                  </div>
                </div>
              ) : generatedCode ? (
                <CodeEditor code={generatedCode} />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Generator;
