'use client';

import { useFormState } from 'react-dom';
import { analyseCode, type AnalysisState } from '@/app/actions';
import CodeEditor from '@/components/app/code-editor';
import AnalysisReport from '@/components/app/analysis-report';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const initialState: AnalysisState = {
  status: 'initial',
  data: null,
  error: null,
};

export default function Home() {
  const { toast } = useToast();
  const [state, formAction] = useFormState(analyseCode, initialState);

  useEffect(() => {
    if (state.status === 'error' && state.error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <main className="h-screen max-h-screen overflow-hidden bg-background text-foreground">
      <div className="flex h-full flex-col md:flex-row">
        <div className="w-full md:w-1/2 h-1/2 md:h-full">
          <CodeEditor formAction={formAction} />
        </div>
        <Separator orientation="vertical" className="hidden md:block" />
        <div className="w-full md:w-1/2 h-1/2 md:h-full">
          <AnalysisReport state={state} />
        </div>
      </div>
    </main>
  );
}
