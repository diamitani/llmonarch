import { useState, useRef, useEffect, FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
  Send,
  AlertCircle,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  COMPANY_INFO,
  MONARCH_PRODUCTS,
  MonarchProduct,
  SLIDER_PRODUCTS,
  findMentionedProducts,
} from '../data/monarchCatalog';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface MonarchAgentViewProps {
  initialProductContext: MonarchProduct | null;
  onClearInitialContext: () => void;
  onSelectProduct: (productId: string) => void;
}

const STARTER_PROMPTS = [
  'I need to find a free or sliding-scale medical clinic near me.',
  'How can I look up my local elected officials and district meetings?',
  'Help me understand how Legalus supports self-represented court cases.',
  'Where can a beginner learn to build real apps with AI agents for free?',
  'How does Sentinel Trading handle market research and cited sources?',
  'Tell me about Monarch Super Intelligent Holdings and Diamitani Industries.',
];

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={index} className="h-2.5" />;
    }

    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const formatted = parts.map((part, pIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={pIdx} className="font-semibold text-[#F4F7FC]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={pIdx}>{part}</span>;
    });

    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      return (
        <div key={index} className="flex gap-2.5 pl-1">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" aria-hidden="true" />
          <p className="leading-relaxed">{formatted}</p>
        </div>
      );
    }

    return (
      <p key={index} className="leading-relaxed">
        {formatted}
      </p>
    );
  });
}

export function MonarchAgentView({
  initialProductContext,
  onClearInitialContext,
  onSelectProduct,
}: MonarchAgentViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [activeContextName, setActiveContextName] = useState<string | null>(null);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const handledContextIdRef = useRef<string | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isStreaming]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const sendMessage = async (promptText: string, contextLabel?: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || isStreaming) return;

    setErrorMessage(null);
    setLastFailedPrompt(null);
    setInput('');

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const assistantId = `assistant-${Date.now() + 1}`;
    const nextHistory = [...messages, userMsg];
    setMessages([...nextHistory, { id: assistantId, role: 'assistant', content: '' }]);
    setIsStreaming(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/monarch-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          productContext: contextLabel || activeContextName || undefined,
        }),
      });

      if (!response.ok) {
        const errPayload = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(
          errPayload.error || `Request failed with status ${response.status}.`
        );
      }

      if (!response.body) {
        throw new Error('Streaming response unavailable.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const chunks = buffer.split('\n\n');
        buffer = chunks.pop() ?? '';

        for (const chunk of chunks) {
          const line = chunk
            .split('\n')
            .find((l) => l.startsWith('data: '));
          if (!line) continue;

          const jsonText = line.slice(6).trim();
          if (!jsonText) continue;

          const parsed = JSON.parse(jsonText) as {
            type?: string;
            text?: string;
            message?: string;
          };

          if (parsed.type === 'delta' && parsed.text) {
            accumulated += parsed.text;
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, content: accumulated } : m
              )
            );
          } else if (parsed.type === 'error') {
            throw new Error(parsed.message || 'Monarch Agent returned an error.');
          }
        }
      }

      if (!accumulated.trim()) {
        throw new Error('Monarch Agent returned an empty response. Please try again.');
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        return;
      }
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach Monarch Agent right now.';
      setErrorMessage(msg);
      setLastFailedPrompt(trimmed);
      setMessages((prev) => prev.filter((m) => m.id !== assistantId));
    } finally {
      setIsStreaming(false);
    }
  };

  useEffect(() => {
    if (
      initialProductContext &&
      handledContextIdRef.current !== initialProductContext.id
    ) {
      handledContextIdRef.current = initialProductContext.id;
      setActiveContextName(initialProductContext.name);
      void sendMessage(initialProductContext.starterPrompt, initialProductContext.name);
      onClearInitialContext();
    }
  }, [initialProductContext, onClearInitialContext]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setMessages([]);
    setInput('');
    setIsStreaming(false);
    setErrorMessage(null);
    setLastFailedPrompt(null);
    setActiveContextName(null);
    handledContextIdRef.current = null;
  };

  return (
    <section className="bg-[#060D1F] py-10 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Top editorial title bar */}
        <div className="mb-8 flex flex-col gap-4 border-b border-[#A9C7F2]/14 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-medium text-[#A9C7F2]">
              Flagship Product · Monarch Agent & Lifestyle Dashboard
            </p>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-4xl">
              {COMPANY_INFO.secondaryMantra}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B8C7E0] sm:text-base">
              Ask Monarch Agent about healthcare clinics, pro se legal organization, city
              agencies, elected officials, fitness coaching, credit repair, market research,
              or AI training.
            </p>
          </div>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-md border border-[#A9C7F2]/22 bg-[#0C1B3A] px-4 py-2 text-xs font-medium text-[#D8E2F2] whitespace-nowrap transition-colors duration-150 hover:border-[#D4AF37]/50 hover:text-[#F4F7FC] md:self-auto"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>New Conversation</span>
            </button>
          )}
        </div>

        {/* 2-column workspace: Lifestyle Directory Rail + Live Agent Stream */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left rail: Connected Lifestyle Dashboard vertical tools */}
          <aside className="order-2 lg:order-1 lg:col-span-4">
            <div className="rounded-lg border border-[#A9C7F2]/14 bg-[#0C1B3A] p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#A9C7F2]/12 pb-4">
                <div>
                  <h2 className="font-display text-base font-semibold text-[#F4F7FC]">
                    Lifestyle Dashboard
                  </h2>
                  <p className="mt-0.5 text-xs text-[#9BB0CF]">
                    Connected Monarch vertical platforms
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#A9C7F2]">
                  {SLIDER_PRODUCTS.length} Apps
                </span>
              </div>

              <div className="divide-y divide-[#A9C7F2]/10">
                {SLIDER_PRODUCTS.map((tool) => (
                  <div
                    key={tool.id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <button
                      type="button"
                      onClick={() => void sendMessage(tool.starterPrompt, tool.name)}
                      disabled={isStreaming}
                      className="min-w-0 flex-1 text-left transition-colors duration-150 hover:text-[#E5C158] disabled:opacity-50"
                    >
                      <p className="truncate text-sm font-medium text-[#F4F7FC]">
                        {tool.name}
                      </p>
                      <p className="truncate text-xs text-[#9BB0CF]">{tool.role}</p>
                    </button>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(tool.id)}
                        className="text-xs font-medium text-[#9BB0CF] whitespace-nowrap hover:text-[#F4F7FC]"
                      >
                        Writeup
                      </button>
                      {tool.externalUrl && (
                        <a
                          href={tool.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#A9C7F2]/18 text-[#D4AF37] transition-colors hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/10"
                          aria-label={`Visit ${tool.name}`}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main column: Live Monarch Agent chat interface */}
          <div className="order-1 lg:order-2 lg:col-span-8">
            <div className="flex min-h-[560px] flex-col overflow-hidden rounded-lg border border-[#A9C7F2]/18 bg-[#0C1B3A]">
              {/* Conversation scroll area */}
              <div className="flex-1 space-y-6 overflow-y-auto p-6 sm:p-8 max-h-[620px]">
                {messages.length === 0 ? (
                  <div className="py-4">
                    <div className="mb-6 flex items-center gap-4">
                      <img
                        src={BRAND_ASSETS.logoMark}
                        alt="Monarch emblem"
                        className="h-12 w-12 object-contain"
                      />
                      <div>
                        <p className="font-display text-lg font-semibold text-[#F4F7FC]">
                          Monarch Agent
                        </p>
                        <p className="text-xs text-[#9BB0CF]">
                          Monarch Super Intelligent Holdings · AI for the people
                        </p>
                      </div>
                    </div>

                    <p className="mb-6 max-w-[64ch] text-sm leading-relaxed text-[#C6D4EA]">
                      Describe what you need help with today—finding affordable care,
                      organizing a legal matter, locating a government office or elected
                      official, starting a workout routine, repairing credit, researching
                      markets, or learning to build with AI—and Monarch Agent will guide you
                      to the right tool.
                    </p>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {STARTER_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => void sendMessage(prompt)}
                          className="group flex items-start justify-between gap-3 rounded-md border border-[#A9C7F2]/16 bg-[#060D1F]/70 p-4 text-left text-sm text-[#D8E2F2] transition-colors duration-150 hover:border-[#D4AF37]/50 hover:bg-[#060D1F]"
                        >
                          <span className="leading-snug">{prompt}</span>
                          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#9BB0CF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#D4AF37]" />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isUser = msg.role === 'user';
                    const matchedTools =
                      !isUser && msg.content
                        ? findMentionedProducts(msg.content)
                        : [];

                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                      >
                        <span className="mb-1.5 text-xs font-medium text-[#9BB0CF]">
                          {isUser ? 'You' : 'Monarch Agent'}
                        </span>

                        <div
                          className={`max-w-[92%] rounded-lg px-5 py-4 text-sm sm:max-w-[84%] sm:text-[15px] ${
                            isUser
                              ? 'bg-[#102D69] text-[#F4F7FC] border border-[#A9C7F2]/22'
                              : 'bg-[#060D1F]/80 text-[#D8E2F2] border border-[#A9C7F2]/14'
                          }`}
                        >
                          {msg.content ? (
                            <div className="space-y-1.5">
                              {renderFormattedText(msg.content)}
                            </div>
                          ) : (
                            <span className="text-sm text-[#9BB0CF]">
                              Thinking through the Monarch portfolio…
                            </span>
                          )}
                        </div>

                        {/* Matched clickable Monarch platform cards */}
                        {matchedTools.length > 0 && (
                          <div className="mt-3 grid w-full max-w-[92%] grid-cols-1 gap-2.5 sm:max-w-[84%] sm:grid-cols-2">
                            {matchedTools.map((tool) => (
                              <div
                                key={tool.id}
                                className="flex items-center justify-between gap-3 rounded-md border border-[#D4AF37]/28 bg-[#060D1F]/90 px-4 py-3"
                              >
                                <div className="min-w-0">
                                  <p className="truncate font-display text-sm font-semibold text-[#F4F7FC]">
                                    {tool.name}
                                  </p>
                                  <p className="truncate text-xs text-[#9BB0CF]">
                                    {tool.role}
                                  </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => onSelectProduct(tool.id)}
                                    className="text-xs font-medium text-[#A9C7F2] whitespace-nowrap hover:text-[#F4F7FC]"
                                  >
                                    Details
                                  </button>
                                  {tool.externalUrl && (
                                    <a
                                      href={tool.externalUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 rounded bg-[#D4AF37] px-2.5 py-1 text-xs font-semibold text-[#060D1F] whitespace-nowrap hover:bg-[#E5C158]"
                                    >
                                      <span>Open</span>
                                      <ArrowUpRight className="h-3 w-3" />
                                    </a>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex flex-col gap-3 rounded-md border border-amber-400/35 bg-amber-950/30 p-4 text-sm text-amber-100 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <span>{errorMessage}</span>
                    </div>
                    {lastFailedPrompt && (
                      <button
                        type="button"
                        onClick={() => void sendMessage(lastFailedPrompt)}
                        className="shrink-0 rounded-md border border-amber-300/40 px-3 py-1.5 text-xs font-medium text-amber-100 hover:bg-amber-300/15"
                      >
                        Retry
                      </button>
                    )}
                  </div>
                )}

                <div ref={scrollEndRef} />
              </div>

              {/* Input bar */}
              <form
                onSubmit={handleSubmit}
                className="border-t border-[#A9C7F2]/14 bg-[#060D1F]/70 p-4"
              >
                <div className="flex items-center gap-3">
                  <label htmlFor="monarch-agent-input" className="sr-only">
                    Ask Monarch Agent
                  </label>
                  <input
                    id="monarch-agent-input"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={isStreaming}
                    placeholder="Ask Monarch Agent about any everyday challenge or Monarch platform..."
                    className="min-h-[46px] flex-1 rounded-md border border-[#A9C7F2]/20 bg-[#0C1B3A] px-4 text-sm text-[#F4F7FC] placeholder:text-[#6B82A6] focus:border-[#D4AF37] focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={isStreaming || !input.trim()}
                    className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#D4AF37] px-5 text-sm font-semibold text-[#060D1F] whitespace-nowrap transition-colors duration-150 hover:bg-[#E5C158] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <span>{isStreaming ? 'Sending' : 'Send'}</span>
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { MONARCH_PRODUCTS };
