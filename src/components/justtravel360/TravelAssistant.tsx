import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, MessageCircle, Send, Trash2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  getTravelAssistantAnswer,
  listTravelPreferences,
  recordTravelPreference,
  travelAssistantFallback,
  travelAssistantQuickQuestions,
  travelAssistantWelcome,
  updateTravelPreferences,
  type TravelPreferenceField,
  type TravelPreferences,
} from "@/lib/travel-assistant";
import { whatsappHref } from "@/lib/justtravel360";

type Message = {
  id: string;
  role: "assistant" | "traveller";
  content: string;
};

const preferencePrompts: { field: TravelPreferenceField; label: string; question: string }[] = [
  { field: "destination", label: "Add destination", question: "What destination or kind of place are you considering?" },
  { field: "travelDates", label: "Add travel dates", question: "When are you hoping to travel? A month or date range is enough." },
  { field: "departureCity", label: "Add departure city", question: "Which city would you be departing from?" },
  { field: "travellerCount", label: "Add traveller count", question: "How many travellers should I note?" },
];

function TravelAssistantMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      <path d="M8 29c7 0 6-16 17-16h3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 3" />
      <circle cx="8" cy="29" r="3.5" fill="currentColor" />
      <path d="M28 9.5c-3.5 0-6.3 2.8-6.3 6.3 0 4.7 6.3 11 6.3 11s6.3-6.3 6.3-11c0-3.5-2.8-6.3-6.3-6.3Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="28" cy="15.8" r="2" fill="currentColor" />
    </svg>
  );
}

function getWhatsAppMessage(preferences: TravelPreferences) {
  const details = listTravelPreferences(preferences);
  return `Hi JUSTTRAVEL360, I'd like to speak with a travel expert about my next journey.${details.length ? `\n${details.join("\n")}` : ""}`;
}

function getNextPrompts(preferences: TravelPreferences) {
  const missing = preferencePrompts
    .filter(({ field }) => !preferences[field])
    .map(({ label }) => label);
  return missing;
}

export function TravelAssistantButton() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: "welcome", role: "assistant", content: travelAssistantWelcome },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>([...travelAssistantQuickQuestions]);
  const [preferences, setPreferences] = useState<TravelPreferences>({});
  const [awaitingPreference, setAwaitingPreference] = useState<TravelPreferenceField | null>(null);
  const [typing, setTyping] = useState(false);
  const launchButtonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messageListRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(0);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    else launchButtonRef.current?.focus();
  }, [open]);

  useEffect(() => {
    messageListRef.current?.scrollTo({
      top: messageListRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing]);

  useEffect(() => () => {
    if (replyTimerRef.current !== null) window.clearTimeout(replyTimerRef.current);
  }, []);

  function addMessage(role: Message["role"], content: string) {
    const id = `message-${nextIdRef.current}`;
    nextIdRef.current += 1;
    setMessages((current) => [...current, { id, role, content }]);
  }

  function scheduleReply(content: string, nextSuggestions: string[]) {
    setTyping(true);
    if (replyTimerRef.current !== null) window.clearTimeout(replyTimerRef.current);
    replyTimerRef.current = window.setTimeout(() => {
      addMessage("assistant", content);
      setTyping(false);
      setSuggestions(nextSuggestions);
      replyTimerRef.current = null;
    }, 360);
  }

  function sendMessage(rawText: string) {
    const text = rawText.trim();
    if (!text || typing) return;

    addMessage("traveller", text);
    setInput("");

    const parsedPreferences = updateTravelPreferences(text, preferences);
    const nextPreferences = awaitingPreference
      ? recordTravelPreference(awaitingPreference, text, parsedPreferences)
      : parsedPreferences;
    setPreferences(nextPreferences);

    if (awaitingPreference) {
      const fieldLabel = preferencePrompts.find(({ field }) => field === awaitingPreference)?.label.replace("Add ", "") ?? "trip detail";
      setAwaitingPreference(null);
      scheduleReply(
        `Thanks — I’ve noted your ${fieldLabel} for this conversation. Add another detail or chat with the travel team when you’re ready.`,
        getNextPrompts(nextPreferences),
      );
      return;
    }

    const answer = getTravelAssistantAnswer(text);
    const collected = listTravelPreferences(nextPreferences);
    const changed = collected.length > listTravelPreferences(preferences).length;
    const response = answer !== travelAssistantFallback
      ? answer
      : changed
        ? `Thanks — I’ve noted ${collected.join(", ")} for this conversation. You can add another detail or chat with the travel team when you’re ready.`
        : answer;

    scheduleReply(response, getNextPrompts(nextPreferences));
  }

  function handleSuggestion(label: string) {
    const prompt = preferencePrompts.find((item) => item.label === label);
    if (!prompt) {
      sendMessage(label);
      return;
    }

    setAwaitingPreference(prompt.field);
    addMessage("assistant", prompt.question);
    setSuggestions([]);
    inputRef.current?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(input);
  }

  function clearConversation() {
    if (replyTimerRef.current !== null) window.clearTimeout(replyTimerRef.current);
    replyTimerRef.current = null;
    nextIdRef.current = 0;
    setMessages([{ id: "welcome", role: "assistant", content: travelAssistantWelcome }]);
    setSuggestions([...travelAssistantQuickQuestions]);
    setPreferences({});
    setAwaitingPreference(null);
    setInput("");
    setTyping(false);
    inputRef.current?.focus();
  }

  return (
    <div className="fixed bottom-4 right-4 z-[60] sm:bottom-5 sm:right-5">
      {open ? (
        <section
          role="dialog"
          aria-labelledby="travel-assistant-title"
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpen(false);
          }}
          className="travel-chat-popover absolute bottom-[calc(100%+0.75rem)] right-0 flex h-[min(42rem,calc(100dvh-6rem))] max-h-[calc(100dvh-6rem)] w-[min(24rem,calc(100vw-1rem))] flex-col overflow-hidden rounded-lg border border-ocean/15 bg-brand-white text-charcoal shadow-travel"
        >
          <div className="flex shrink-0 items-center gap-3 border-b border-ocean/10 px-4 py-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold/20 text-ocean">
              <TravelAssistantMark className="size-7" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[0.65rem] font-semibold uppercase text-terracotta">Journey desk</p>
              <h2 id="travel-assistant-title" className="font-display text-base font-semibold leading-5 text-ocean">Your travel assistant</h2>
            </div>
            <Button type="button" variant="ghost" size="icon" aria-label="Clear conversation" title="Clear conversation" onClick={clearConversation} className="size-9 shrink-0 text-ocean hover:bg-ivory">
              <Trash2 aria-hidden="true" className="size-4" />
            </Button>
            <Button type="button" variant="ghost" size="icon" aria-label="Close travel assistant" onClick={() => setOpen(false)} className="size-9 shrink-0 text-ocean hover:bg-ivory">
              <X aria-hidden="true" className="size-4" />
            </Button>
          </div>

          <div ref={messageListRef} role="log" aria-label="Travel assistant messages" aria-live="polite" aria-relevant="additions text" className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === "traveller" ? "justify-end" : "justify-start"}`}>
                <p className={`max-w-[88%] whitespace-pre-wrap rounded-lg px-3.5 py-2.5 text-sm leading-5 ${message.role === "traveller" ? "bg-ocean text-brand-white" : "border border-ocean/10 bg-ivory text-charcoal"}`}>
                  {message.content}
                </p>
              </div>
            ))}
            {typing ? (
              <div role="status" aria-label="Travel assistant is typing" className="flex justify-start">
                <span className="travel-typing-indicator rounded-lg border border-ocean/10 bg-ivory px-4 py-3 text-ocean" aria-hidden="true">
                  <i /><i /><i />
                </span>
              </div>
            ) : null}
          </div>

          {suggestions.length > 0 ? (
            <div className="shrink-0 border-t border-ocean/10 px-4 pb-3 pt-3">
              <p className="mb-2 text-[0.65rem] font-semibold uppercase text-terracotta">{messages.length === 1 ? "Quick questions" : "Add trip details"}</p>
              <div className="grid max-h-28 grid-cols-2 gap-1.5 overflow-y-auto">
                {suggestions.map((suggestion) => (
                  <Button
                    key={suggestion}
                    type="button"
                    variant="outline"
                    disabled={typing}
                    onClick={() => handleSuggestion(suggestion)}
                    className="h-auto min-h-9 justify-start whitespace-normal rounded-md border-ocean/15 bg-brand-white px-2.5 py-2 text-left text-xs leading-4 text-ocean hover:bg-gold/10 hover:text-ocean"
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="flex shrink-0 items-center gap-2 border-t border-ocean/10 p-3">
            <Input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={awaitingPreference ? "Type your trip detail…" : "Ask about your next journey…"}
              aria-label={awaitingPreference ? "Enter your travel preference" : "Ask the travel assistant"}
              maxLength={500}
              className="h-11 min-w-0 rounded-full border-ocean/20 bg-ivory px-4 text-sm"
            />
            <Button type="submit" size="icon" aria-label="Send message" disabled={!input.trim() || typing} className="size-11 shrink-0 rounded-full bg-ocean text-brand-white hover:bg-ocean/90">
              <Send aria-hidden="true" className="size-4" />
            </Button>
          </form>

          <div className="shrink-0 px-3 pb-3">
            <Button asChild className="min-h-10 w-full rounded-full bg-whatsapp text-brand-white hover:bg-whatsapp/90">
              <a href={whatsappHref(getWhatsAppMessage(preferences))} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" />
                Chat with the travel team
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>
      ) : null}

      <Button
        ref={launchButtonRef}
        type="button"
        size="icon"
        aria-label={open ? "Close travel assistant" : "Open travel assistant"}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="size-14 rounded-full bg-whatsapp text-brand-white shadow-travel transition-transform duration-300 hover:-translate-y-1 hover:bg-whatsapp/90 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <TravelAssistantMark className="size-8" />}
      </Button>
    </div>
  );
}