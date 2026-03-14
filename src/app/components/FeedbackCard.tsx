import { Trash2, MessageSquare, User, Briefcase } from "lucide-react";
import { Button } from "./ui/button";

interface FeedbackCardProps {
  feedback: {
    id: string;
    nome: string;
    departamento: string;
    tipo: string;
    mensagem: string;
    timestamp: number;
  };
  onDelete: (id: string) => void;
}

export function FeedbackCard({ feedback, onDelete }: FeedbackCardProps) {
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case "positivo":
        return "bg-gradient-to-r from-green-500 to-emerald-500";
      case "negativo":
        return "bg-gradient-to-r from-red-500 to-pink-500";
      case "sugestao":
        return "bg-gradient-to-r from-blue-500 to-cyan-500";
      case "reconhecimento":
        return "bg-gradient-to-r from-purple-500 to-fuchsia-500";
      default:
        return "bg-gradient-to-r from-orange-500 to-yellow-500";
    }
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-2 border-transparent hover:border-gradient-to-r">
      <div className={`h-2 ${getTipoColor(feedback.tipo)}`} />
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-purple-600" />
              <h3 className="text-xl font-bold text-gray-800">{feedback.nome}</h3>
            </div>
            
            <div className="flex items-center gap-2 text-gray-600">
              <Briefcase className="w-4 h-4" />
              <span className="text-sm">{feedback.departamento}</span>
            </div>
          </div>

          <Button
            onClick={() => onDelete(feedback.id)}
            variant="ghost"
            size="sm"
            className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        <div className={`inline-block px-3 py-1 rounded-full text-white text-xs font-semibold mb-3 ${getTipoColor(feedback.tipo)}`}>
          {feedback.tipo.toUpperCase()}
        </div>

        <div className="flex items-start gap-2 mb-3">
          <MessageSquare className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" />
          <p className="text-gray-700 leading-relaxed">{feedback.mensagem}</p>
        </div>

        <p className="text-xs text-gray-400 text-right mt-4">
          {formatDate(feedback.timestamp)}
        </p>
      </div>
    </div>
  );
}
