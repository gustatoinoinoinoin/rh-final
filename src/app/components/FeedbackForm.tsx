import { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface FeedbackFormProps {
  onSubmit: (feedback: {
    nome: string;
    departamento: string;
    tipo: string;
    mensagem: string;
  }) => void;
  isSubmitting: boolean;
}

export function FeedbackForm({ onSubmit, isSubmitting }: FeedbackFormProps) {
  const [nome, setNome] = useState("");
  const [departamento, setDepartamento] = useState("");
  const [tipo, setTipo] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!nome || !departamento || !tipo || !mensagem) {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    onSubmit({ nome, departamento, tipo, mensagem });
    
    // Reset form
    setNome("");
    setDepartamento("");
    setTipo("");
    setMensagem("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-transparent bg-gradient-to-br from-purple-50 via-pink-50 to-cyan-50">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-8 h-8 text-purple-600" />
        <h2 className="text-3xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">
          Novo Feedback
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <Label htmlFor="nome" className="text-gray-700 font-semibold mb-2 block">
            Nome Completo
          </Label>
          <Input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Digite seu nome"
            className="border-2 border-purple-200 focus:border-purple-500 rounded-xl h-12"
            required
          />
        </div>

        <div>
          <Label htmlFor="departamento" className="text-gray-700 font-semibold mb-2 block">
            Departamento
          </Label>
          <Input
            id="departamento"
            type="text"
            value={departamento}
            onChange={(e) => setDepartamento(e.target.value)}
            placeholder="Ex: TI, RH, Vendas"
            className="border-2 border-pink-200 focus:border-pink-500 rounded-xl h-12"
            required
          />
        </div>
      </div>

      <div className="mb-6">
        <Label htmlFor="tipo" className="text-gray-700 font-semibold mb-2 block">
          Tipo de Feedback
        </Label>
        <Select value={tipo} onValueChange={setTipo} required>
          <SelectTrigger className="border-2 border-cyan-200 focus:border-cyan-500 rounded-xl h-12">
            <SelectValue placeholder="Selecione o tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="positivo">✅ Positivo</SelectItem>
            <SelectItem value="negativo">⚠️ Negativo</SelectItem>
            <SelectItem value="sugestao">💡 Sugestão</SelectItem>
            <SelectItem value="reconhecimento">⭐ Reconhecimento</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="mb-6">
        <Label htmlFor="mensagem" className="text-gray-700 font-semibold mb-2 block">
          Mensagem
        </Label>
        <Textarea
          id="mensagem"
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          placeholder="Compartilhe seu feedback aqui..."
          className="border-2 border-orange-200 focus:border-orange-500 rounded-xl min-h-32 resize-none"
          required
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-14 text-lg font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 hover:from-purple-700 hover:via-pink-700 hover:to-cyan-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
      >
        {isSubmitting ? (
          "Enviando..."
        ) : (
          <>
            <Send className="w-5 h-5 mr-2" />
            Enviar Feedback
          </>
        )}
      </Button>
    </form>
  );
}
