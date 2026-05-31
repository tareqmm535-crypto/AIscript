import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Copy, Check, Download } from 'lucide-react';
import Prism from 'prismjs';
import 'prismjs/components/prism-lua';

interface CodeEditorProps {
  code: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ code }) => {
  const [copied, setCopied] = useState(false);
  const [lineNumbers, setLineNumbers] = useState<number[]>([]);
  const codeRef = useRef<HTMLElement>(null);

  // Generate line numbers
  useEffect(() => {
    const lines = code.split('\n').length;
    setLineNumbers(Array.from({ length: lines }, (_, i) => i + 1));
  }, [code]);

  // Apply syntax highlighting
  useEffect(() => {
    if (codeRef.current) {
      codeRef.current.textContent = code;
      Prism.highlightElement(codeRef.current);
    }
  }, [code]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = code;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [code]);

  const handleDownload = useCallback(() => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'GeneratedScript.lua';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [code]);

  return (
    <div className="bg-roblox-code-bg border border-roblox-code-border rounded-xl overflow-hidden animate-fadeInUp">
      {/* Code Editor Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-roblox-code-header border-b border-roblox-code-border">
        {/* Window Controls */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-roblox-code-red" />
          <div className="w-3 h-3 rounded-full bg-roblox-code-yellow" />
          <div className="w-3 h-3 rounded-full bg-roblox-code-green" />
        </div>

        {/* Filename */}
        <span className="text-sm text-roblox-text-secondary font-code">
          GeneratedScript.lua
        </span>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-roblox-text-secondary hover:text-roblox-text-primary hover:bg-roblox-code-border transition-all duration-200"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-500" />
                <span className="text-green-500">تم النسخ!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                نسخ
              </>
            )}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-roblox-text-secondary hover:text-roblox-text-primary hover:bg-roblox-code-border transition-all duration-200"
          >
            <Download className="w-3.5 h-3.5" />
            تحميل
          </button>
        </div>
      </div>

      {/* Code Body */}
      <div className="flex overflow-x-auto" style={{ minHeight: '300px', maxHeight: '600px' }}>
        {/* Line Numbers */}
        <div className="flex-shrink-0 py-4 px-3 text-right select-none border-l border-roblox-code-border bg-roblox-code-bg">
          {lineNumbers.map((num) => (
            <div
              key={num}
              className="text-xs font-code leading-relaxed text-roblox-code-linenumber"
              style={{ minWidth: '1.5rem' }}
            >
              {num}
            </div>
          ))}
        </div>

        {/* Code Content */}
        <div className="flex-1 py-4 px-4 overflow-auto">
          <pre className="m-0 p-0 bg-transparent">
            <code
              ref={codeRef}
              className="language-lua font-code text-sm leading-relaxed"
            >
              {code}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
