'use client';

import type { AnalysisState } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, ShieldCheck, ShieldOff, WandSparkles } from 'lucide-react';
import VulnerabilityCard from './vulnerability-card';
import { Button } from '../ui/button';
import { useMemo } from 'react';

type AnalysisReportProps = {
  state: AnalysisState;
  onApplyFix: (code: string) => void;
};

function ReportPlaceholder() {
  return (
    <div className="flex h-full items-center justify-center p-8">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <Shield size={64} className="text-primary" />
        </div>
        <h3 className="text-2xl font-bold font-headline text-primary">Ready to Scan</h3>
        <p className="mt-2 text-muted-foreground">
          Your vulnerability report will appear here as you type your code in the editor.
        </p>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-4 w-2/3" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
      </div>
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="p-4 border rounded-lg space-y-3">
            <div className="flex justify-between">
              <Skeleton className="h-5 w-1/4" />
              <Skeleton className="h-5 w-16" />
            </div>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="flex justify-end">
              <Skeleton className="h-4 w-1/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


function NoVulnerabilitiesFound() {
    return (
        <div className="flex flex-col h-full items-center justify-center text-center p-8">
            <ShieldCheck className="w-16 h-16 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-accent">No Vulnerabilities Found</h3>
            <p className="text-muted-foreground mt-2">Our analysis did not detect any known vulnerabilities in your code. Great job!</p>
        </div>
    )
}

function ErrorState() {
    return (
        <div className="flex flex-col h-full items-center justify-center text-center p-8">
            <ShieldOff className="w-16 h-16 text-destructive mb-4" />
            <h3 className="text-xl font-semibold text-destructive">Analysis Error</h3>
            <p className="text-muted-foreground mt-2">Something went wrong during the analysis. Please check your code and try again.</p>
        </div>
    )
}

function SuggestedFixDisplay({ code }: { code: string }) {
  const formattedCode = useMemo(() => {
    const lines = code.split('\n');
    return lines.map((line, index) => {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith('//') || trimmedLine.startsWith('#') || trimmedLine.startsWith('/*') || trimmedLine.endsWith('*/') || trimmedLine.startsWith('*')) {
        return (
          <span key={index} className="text-blue-400">
            {line}
            <br />
          </span>
        );
      }
      return (
        <span key={index}>
          {line}
          <br />
        </span>
      );
    });
  }, [code]);

  return (
    <div className="bg-card rounded-md border p-4">
      <pre className="font-code text-sm whitespace-pre-wrap">
        <code>{formattedCode}</code>
      </pre>
    </div>
  );
}

export default function AnalysisReport({ state, onApplyFix }: AnalysisReportProps) {
  if (state.status === 'loading') {
    return <LoadingSkeleton />;
  }

  if(state.status === 'initial') {
    return <ReportPlaceholder />;
  }

  if(state.status === 'error') {
    return <ErrorState />;
  }
  
  if (state.status === 'success' && state.data) {
    const { vulnerabilities, codeSuggestions, codeSuggestionsWithComments } = state.data;
    
    if (vulnerabilities.length === 0) {
        return <NoVulnerabilitiesFound />;
    }

    return (
      <Card className="h-full border-0 shadow-none rounded-none">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Analysis Report</CardTitle>
          <CardDescription>
            {vulnerabilities.length} potential vulnerabilit{vulnerabilities.length === 1 ? 'y' : 'ies'} found.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[calc(100%-120px)]">
          <Tabs defaultValue="vulnerabilities" className="flex flex-col h-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="vulnerabilities">Vulnerabilities</TabsTrigger>
              <TabsTrigger value="suggestions">Suggested Fix</TabsTrigger>
            </TabsList>
            <TabsContent value="vulnerabilities" className="flex-grow relative mt-4">
              <ScrollArea className="h-full pr-4">
                <div className="space-y-4">
                  {vulnerabilities.map((vuln, index) => (
                    <VulnerabilityCard key={index} vulnerability={vuln} />
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
            <TabsContent value="suggestions" className="flex-grow relative mt-4 flex flex-col gap-4">
              <div className="flex justify-end gap-2">
                <Button onClick={() => onApplyFix(codeSuggestionsWithComments)} variant="outline">
                  <WandSparkles className="mr-2 h-4 w-4" />
                  Apply with Comments
                </Button>
                <Button onClick={() => onApplyFix(codeSuggestions)}>
                  <WandSparkles className="mr-2 h-4 w-4" />
                  Apply without Comments
                </Button>
              </div>
              <ScrollArea className="h-full flex-1">
                <SuggestedFixDisplay code={codeSuggestionsWithComments} />
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    );
  }

  return <ReportPlaceholder />;
}
