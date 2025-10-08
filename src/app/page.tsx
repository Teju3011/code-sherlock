'use client';

import { useState, useEffect, useCallback } from 'react';
import { analyseCode, type AnalysisState } from '@/app/actions';
import CodeEditor from '@/components/app/code-editor';
import AnalysisReport from '@/components/app/analysis-report';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { useDebounce } from '@/hooks/use-debounce';
import { SUPPORTED_LANGUAGES } from '@/config/languages';

export default function Home() {
  const { toast } = useToast();
  const [state, setState] = useState<AnalysisState>({
    status: 'initial',
    data: null,
    error: null,
  });
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState(SUPPORTED_LANGUAGES[0].value);

  const debouncedCode = useDebounce(code, 750);

  const performAnalysis = useCallback(async () => {
    if (debouncedCode.length < 10) {
      setState({ status: 'initial', data: null, error: null });
      return;
    }

    setState({ status: 'loading', data: null, error: null });

    try {
      const result = await analyseCode(debouncedCode, language);
      setState({ status: 'success', data: result, error: null });
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to analyze code. Please try again.';
      setState({ status: 'error', data: null, error: errorMessage });
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: errorMessage,
      });
    }
  }, [debouncedCode, language, toast]);

  useEffect(() => {
    performAnalysis();
  }, [performAnalysis]);
  
  const handleApplyFix = (suggestedCode: string) => {
    setCode(suggestedCode);
    toast({
      title: 'Changes Applied',
      description: 'The suggested code has been applied to the editor.',
    });
  };

  return (
    <main className="h-screen max-h-screen overflow-hidden bg-background text-foreground">
      <div className="flex h-full flex-col md:flex-row">
        <div className="w-full md:w-1/2 h-1/2 md:h-full">
          <CodeEditor
            code={code}
            language={language}
            onCodeChange={setCode}
            onLanguageChange={setLanguage}
            isLoading={state.status === 'loading'}
          />
        </div>
        <Separator orientation="vertical" className="hidden md:block" />
        <div className="w-full md:w-1/2 h-1/2 md:h-full">
          <AnalysisReport state={state} onApplyFix={handleApplyFix} />
        </div>
      </div>
    </main>
  );
}
