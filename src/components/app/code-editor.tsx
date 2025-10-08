'use client';

import { useFormStatus } from 'react-dom';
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
import { Loader2, ScanLine } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
        </>
      ) : (
        <>
          <ScanLine className="mr-2 h-4 w-4" /> Analyze Code
        </>
      )}
    </Button>
  );
}

type CodeEditorProps = {
  formAction: (payload: FormData) => void;
};

export default function CodeEditor({ formAction }: CodeEditorProps) {
  return (
    <form action={formAction} className="flex h-full flex-col">
      <Card className="flex h-full flex-col border-0 shadow-none rounded-none">
        <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                 <CardTitle className="text-2xl font-headline">Code Sentinel</CardTitle>
                 <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Label htmlFor="language" className="whitespace-nowrap">Language</Label>
                    <Select name="language" defaultValue="javascript">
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
        <CardContent className="flex-grow p-0 relative">
          <ScrollArea className="h-full">
            <Textarea
              name="code"
              className="h-full min-h-[300px] w-full resize-none border-0 rounded-none bg-background focus-visible:ring-0 focus-visible:ring-offset-0 p-6 font-code text-sm"
              placeholder="Paste your code here to begin analysis..."
              required
            />
          </ScrollArea>
        </CardContent>
        <CardFooter className="justify-end">
          <SubmitButton />
        </CardFooter>
      </Card>
    </form>
  );
}
