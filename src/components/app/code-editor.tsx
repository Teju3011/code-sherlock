'use client';

import { useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { SUPPORTED_LANGUAGES } from '@/config/languages';
import { Loader2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { cn } from '@/lib/utils';

type CodeEditorProps = {
  code: string;
  language: string;
  onCodeChange: (code: string) => void;
  onLanguageChange: (language: string) => void;
  isLoading: boolean;
};

export default function CodeEditor({ code, language, onCodeChange, onLanguageChange, isLoading }: CodeEditorProps) {
  const lineNumbers = useMemo(() => {
    const lines = code.split('\n').length;
    return Array.from({ length: lines }, (_, i) => i + 1).join('\n');
  }, [code]);
  
  return (
    <div className="flex h-full flex-col">
      <Card className="flex h-full flex-col border-0 shadow-none rounded-none">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CardTitle className="text-2xl font-headline">Code Sherlock</CardTitle>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Label htmlFor="language" className="whitespace-nowrap">Language</Label>
              <Select name="language" value={language} onValueChange={onLanguageChange}>
                <SelectTrigger id="language" className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-0 relative flex">
          <div className="w-12 text-right pr-4 pt-6 text-muted-foreground select-none font-code text-sm">
              <pre className='whitespace-pre-wrap'>{lineNumbers}</pre>
          </div>
          <ScrollArea className="h-full flex-1">
            <Textarea
              name="code"
              value={code}
              onChange={(e) => onCodeChange(e.target.value)}
              className="h-full min-h-[300px] w-full resize-none border-0 rounded-none bg-background focus-visible:ring-0 focus-visible:ring-offset-0 p-6 font-code text-sm"
              placeholder="Paste your code here to begin analysis..."
            />
          </ScrollArea>
        </CardContent>
        <CardFooter className="justify-end h-16">
          {isLoading && (
              <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Analyzing...</span>
              </div>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
