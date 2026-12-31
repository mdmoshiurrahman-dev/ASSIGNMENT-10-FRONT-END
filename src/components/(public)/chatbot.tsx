"use client";
import { ThreeDots } from "react-loader-spinner";
import * as React from "react";
import {
  MessageSquare,
  SendHorizontal,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { Streamdown } from "streamdown";
import "streamdown/styles.css";
import { ENVIRONMENTVARIABLES } from "@/app/env";
import { fetcher } from "@/lib/fetcher";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content: [
      "Hey there! 👋 Welcome to **PixelMart**!",
      "",
      "I'm your PixelMart Assistant, here to make your experience easier. Whether you're exploring digital products or need a little guidance, I'm happy to help!",
      "",
      "**Here's what we can explore together:**",
      "",
      "- 💳 Learn about pricing, payments, and licenses",
      "- 🛍️ Get started as a seller",
      "- 💬 Find answers and get support",
      "",
      "What brings you here today? 😊",
    ].join("\n"),
  },
];

const QUICK_PROMPTS = [
  "How payment works",
  "How to become a seller?",
  "How to create account?",
];

export function Chatbot() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] =
    React.useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const lastId =
    messages[messages.length - 1].role === "assistant"
      ? messages[messages.length - 1].id
      : null;
  React.useEffect(() => {
    if (!isOpen) return;

    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  React.useEffect(() => {
    if (!isOpen) return;

    textareaRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  const handleSubmit = async (event?: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        role: "user",
        content: trimmed,
      },
    ]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetcher(
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/ai`,
        undefined,
        "POST",
        {
          message: trimmed,
          id:
            lastId !== "welcome" && lastId?.split(" ")[0] !== "error"
              ? lastId
              : null,
        },
      );

      const data = (await response.json().catch(() => null)) as {
        answer?: string;
        id?: string;
      } | null;

      setMessages((prev) => [
        ...prev,
        {
          id:
            response.ok && data?.id ? data.id : `error ${crypto.randomUUID()}`,
          role: "assistant",
          content: response.ok
            ? data?.answer || "*(Empty response from AI API)*"
            : `**Error (${response.status}):** ${data?.answer || "Failed to reach AI API."}`,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content:
            error instanceof Error
              ? `**Request failed:** ${error.message}`
              : "**Request failed:** Unable to reach AI API.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    setInput("");
    textareaRef.current?.focus();
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
    textareaRef.current?.focus();
  };

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
    >
      <div
        id="public-chatbot-panel"
        role="dialog"
        aria-label="PixelMart AI chat assistant"
        aria-hidden={!isOpen}
        className={cn(
          "origin-bottom-right transition-all duration-200 ease-out",
          isOpen
            ? "visible pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "invisible pointer-events-none translate-y-3 scale-95 opacity-0",
        )}
      >
        <Card className="w-[calc(100vw-2rem)] max-w-[390px] gap-0 overflow-hidden rounded-2xl border border-border/80 bg-card/95 p-0 shadow-2xl shadow-foreground/10 backdrop-blur-md md:w-[440px] md:max-w-[440px] lg:w-[480px] lg:max-w-[480px]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b border-border/70 bg-muted/40 px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative shrink-0">
                <Avatar className="size-9 ring-2 ring-primary/15">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Sparkles className="size-4" />
                  </AvatarFallback>
                </Avatar>
                <span
                  className="absolute right-0 bottom-0 size-2.5 rounded-full bg-emerald-500 ring-2 ring-card"
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="truncate font-heading text-sm font-semibold text-foreground">
                    PixelMart Assistant
                  </h2>
                </div>
                <p className="truncate text-xs text-muted-foreground">
                  Ask anything about the marketplace
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={handleReset}
                aria-label="Reset conversation"
                title="Reset conversation"
                className="text-muted-foreground hover:text-foreground"
              >
                <Trash2 className="size-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                title="Close chat"
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="flex h-[360px] flex-col overflow-y-auto px-4 py-4">
            <div className="flex flex-col gap-3.5">
              {messages.map((message) => {
                const isAssistant = message.role === "assistant";

                return (
                  <div
                    key={message.id}
                    className={cn(
                      "flex items-end gap-2",
                      isAssistant ? "justify-start" : "justify-end",
                    )}
                  >
                    {isAssistant && (
                      <Avatar size="sm" className="mb-0.5 shrink-0">
                        <AvatarFallback className="bg-secondary text-secondary-foreground">
                          <Sparkles className="size-3" />
                        </AvatarFallback>
                      </Avatar>
                    )}

                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed break-words",
                        isAssistant
                          ? "rounded-bl-sm border border-border/70 bg-muted/60 text-foreground"
                          : "rounded-br-sm bg-primary text-primary-foreground",
                      )}
                    >
                      {isAssistant ? (
                        <div className="[&_a]:text-primary [&_a]:underline [&_code]:rounded [&_code]:bg-background/80 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_li]:my-0.5 [&_ol]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-4 [&_p]:my-1 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_ul]:my-1.5 [&_ul]:list-disc [&_ul]:pl-4">
                          <Streamdown mode="static">
                            {message.content}
                          </Streamdown>
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      )}
                    </div>
                  </div>
                );
              })}
              {isLoading && (
                <div className="flex items-end gap-2 justify-start">
                  <Avatar size="sm" className="mb-0.5 shrink-0">
                    <AvatarFallback className="bg-secondary text-secondary-foreground">
                      <Sparkles className="size-3 animate-pulse" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="rounded-2xl flex gap-1 items-end rounded-bl-sm border border-border/70 bg-muted/60 px-3.5 py-2.5 text-sm font-mono text-muted-foreground">
                    Thinking{" "}
                    <ThreeDots
                      height={15}
                      width={20}
                      color="#888"
                      radius={9}
                      ariaLabel="typing"
                      visible={true}
                    />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length === 1 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <Button
                    key={prompt}
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() => handleQuickPrompt(prompt)}
                    className="rounded-full border-border/80 bg-background/80 text-xs font-normal text-muted-foreground hover:border-primary/40 hover:bg-secondary/60 hover:text-foreground"
                  >
                    {prompt}
                  </Button>
                ))}
              </div>
            )}
          </CardContent>

          <Separator />

          <CardFooter className="flex flex-col items-stretch gap-2 rounded-b-2xl bg-card px-3.5 py-3">
            <form
              onSubmit={handleSubmit}
              className="flex items-end gap-2 rounded-xl border border-input bg-background px-2.5 py-1 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/20"
            >
              <Textarea
                ref={textareaRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                placeholder="Type your message..."
                aria-label="Chat message input (text only)"
                className="max-h-28 min-h-9 flex-1 resize-none border-0 bg-transparent px-1 py-1.5 text-sm shadow-none focus-visible:border-transparent focus-visible:ring-0"
              />
              <Button
                type="submit"
                size="icon"
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
                className="size-9 shrink-0 rounded-lg"
              >
                <SendHorizontal className="size-4" />
              </Button>
            </form>
          </CardFooter>
        </Card>
      </div>

      {!isOpen && (
        <Button
          type="button"
          size="icon-lg"
          onClick={() => setIsOpen(true)}
          aria-expanded={isOpen}
          aria-controls="public-chatbot-panel"
          aria-label="Open chat assistant"
          className="pointer-events-auto size-13 rounded-full shadow-lg shadow-primary/25 transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          <MessageSquare className="size-5.5" />
        </Button>
      )}
    </div>
  );
}
