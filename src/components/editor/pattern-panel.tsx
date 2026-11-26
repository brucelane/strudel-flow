import { useCopyText } from '@/hooks/use-copy-text';
import { Copy, Send } from 'lucide-react';
import { useState } from 'react';
import { Panel } from '@xyflow/react';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useAppStore } from '@/store/app-store';

// videodromm (2026-11-26): embedded in Reymenta's online Jam (live.videodromm.com), "Send to jam" hands the code to
// the page around it, which checks this app's origin and offers it as the player's Strudel part.
const embedded = typeof window !== 'undefined' && window.parent !== window;

/** The same, as a big button on the canvas (bottom right), only when embedded: the code panel sits deep in the Patches
 *  popover, which players on a phone didn't find (2026-11-26). */
export function SendToJamPanel() {
  const raw = useAppStore((s) => s.pattern);
  const [sent, setSent] = useState(false);
  if (!embedded) return null;
  return (
    <Panel position="bottom-right" className="m-4! sm:m-6!">
      <Button
        size="lg"
        disabled={!raw}
        onClick={() => {
          window.parent.postMessage({ type: 'strudel-flow-code', code: raw }, '*');
          setSent(true);
          window.setTimeout(() => setSent(false), 1500);
        }}
      >
        <Send className="size-4" />
        {sent ? 'Sent' : 'Send to jam'}
      </Button>
    </Panel>
  );
}

export function PatternPanel() {
  const raw = useAppStore((s) => s.pattern);
  const pattern = raw || 'No pattern.';
  const { copy: handleCopy, status } = useCopyText(pattern);
  const [sent, setSent] = useState(false);
  const sendToJam = () => {
    if (!raw) return;
    window.parent.postMessage({ type: 'strudel-flow-code', code: raw }, '*');
    setSent(true);
    window.setTimeout(() => setSent(false), 1500);
  };

  return (
    <div className="flex w-full min-w-0 flex-col ">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium">Strudel code</span>
        {embedded && (
          <Button aria-label="Send to jam" variant="secondary" size="sm" onClick={sendToJam} disabled={!raw}>
            <Send className="size-4" />
            {sent ? 'Sent' : 'Send to jam'}
          </Button>
        )}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              aria-label="Copy code"
              variant="ghost"
              size="sm"
              onClick={handleCopy}
            >
              <Copy className="size-4" />
            </Button>
          </PopoverTrigger>
          {status === 'copied' && (
            <PopoverContent
              align="center"
              sideOffset={10}
              className="w-auto p-2 text-sm"
            >
              Copied!
            </PopoverContent>
          )}
        </Popover>
      </div>
      <pre className="max-h-[30vh] min-h-16 overflow-auto whitespace-pre-wrap rounded border border-border bg-background p-3 font-mono text-xs leading-relaxed text-foreground">
        {pattern}
      </pre>
    </div>
  );
}
