import { ChatPageClient } from "./_components/chat-page-client";
import { BotOff } from "lucide-react";

export const metadata = { title: "Asistente IA" };

export default function ChatPage() {
  if (!process.env.CLAUDE_API_KEY) {
    return (
      <div className="grid h-full place-items-center bg-muted/25 p-4">
        <div className="max-w-lg rounded-2xl border bg-background p-8 text-center shadow-sm">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-muted text-muted-foreground">
            <BotOff className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-serif text-2xl font-bold">Asistente temporalmente no disponible</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            La integración de IA no tiene una credencial activa. Puedes consultar directamente los indicadores y sus fuentes desde el menú principal.
          </p>
        </div>
      </div>
    );
  }
  return <ChatPageClient />;
}
