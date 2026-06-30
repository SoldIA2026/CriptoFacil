import { MessageCircle } from "lucide-react";

export default function FloatingButtons() {
  return (
    <>
      {/* AI Agent Button - Inactive */}
      <div
        className="floating-btn w-auto h-14 rounded-full flex items-center justify-center text-white shadow-lg px-4 opacity-75 cursor-not-allowed"
        style={{ right: '20px', backgroundColor: '#6B7280' }}
        data-testid="button-floating-ai-agent"
      >
        <MessageCircle className="h-5 w-5 mr-2" />
        <span className="text-sm font-medium whitespace-nowrap">Próximo agente IA</span>
      </div>
    </>
  );
}
