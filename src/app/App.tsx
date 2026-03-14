import { useState, useEffect } from "react";
import { FeedbackForm } from "./components/FeedbackForm";
import { FeedbackCard } from "./components/FeedbackCard";
import { MessageSquareHeart, Zap, TrendingUp } from "lucide-react";
import { toast, Toaster } from "sonner";
import { projectId, publicAnonKey } from "/utils/supabase/info";

interface Feedback {
  id: string;
  nome: string;
  departamento: string;
  tipo: string;
  mensagem: string;
  timestamp: number;
}

export default function App() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [serverError, setServerError] = useState(false);

  const API_URL = `https://${projectId}.supabase.co/functions/v1/make-server-b90c036c`;

  // Fetch feedbacks
  const fetchFeedbacks = async () => {
    try {
      console.log("Fetching feedbacks from:", `${API_URL}/feedbacks`);
      console.log("Using Authorization Bearer:", publicAnonKey.substring(0, 20) + "...");
      
      const response = await fetch(`${API_URL}/feedbacks`, {
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Error response:", errorText);
        throw new Error(`Failed to fetch feedbacks: ${response.status}`);
      }

      const data = await response.json();
      console.log("Fetched feedbacks:", data);
      setFeedbacks(data.feedbacks || []);
      setServerError(false);
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
      setServerError(true);
      // Don't show error toast on initial load, just set empty array
      setFeedbacks([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // First check if server is healthy
    const checkServer = async () => {
      try {
        console.log("Checking server health...");
        const healthResponse = await fetch(`${API_URL}/health`, {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        });
        console.log("Health check response:", healthResponse.status);
        
        if (healthResponse.ok) {
          const healthData = await healthResponse.json();
          console.log("Server is healthy:", healthData);
        }
      } catch (error) {
        console.error("Health check failed:", error);
      }
      
      // Then fetch feedbacks
      fetchFeedbacks();
    };
    
    checkServer();
  }, []);

  // Submit new feedback
  const handleSubmitFeedback = async (feedbackData: {
    nome: string;
    departamento: string;
    tipo: string;
    mensagem: string;
  }) => {
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/feedbacks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify(feedbackData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit feedback");
      }

      const data = await response.json();
      setFeedbacks([data.feedback, ...feedbacks]);
      toast.success("✨ Feedback enviado com sucesso!");
    } catch (error) {
      console.error("Error submitting feedback:", error);
      toast.error("Erro ao enviar feedback");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete feedback
  const handleDeleteFeedback = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/feedbacks/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete feedback");
      }

      setFeedbacks(feedbacks.filter((f) => f.id !== id));
      toast.success("Feedback removido!");
    } catch (error) {
      console.error("Error deleting feedback:", error);
      toast.error("Erro ao remover feedback");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-cyan-100">
      <Toaster position="top-right" richColors />
      
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 text-white py-12 shadow-2xl">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-4 mb-4">
            <MessageSquareHeart className="w-16 h-16 animate-bounce" />
            <h1 className="text-5xl md:text-7xl font-black text-center drop-shadow-lg">
              RH Feedbacks
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-center font-semibold text-purple-100">
            💬 Sistema de Gestão de Feedbacks Contínuos
          </p>
        </div>
      </header>

      {/* Stats */}
      <div className="container mx-auto px-4 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-8 border-purple-500 transform hover:scale-105 transition-all">
            <div className="flex items-center gap-3">
              <MessageSquareHeart className="w-10 h-10 text-purple-600" />
              <div>
                <p className="text-3xl font-black text-gray-800">{feedbacks.length}</p>
                <p className="text-sm text-gray-600 font-semibold">Total de Feedbacks</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-8 border-pink-500 transform hover:scale-105 transition-all">
            <div className="flex items-center gap-3">
              <Zap className="w-10 h-10 text-pink-600" />
              <div>
                <p className="text-3xl font-black text-gray-800">
                  {feedbacks.filter((f) => f.tipo === "positivo").length}
                </p>
                <p className="text-sm text-gray-600 font-semibold">Feedbacks Positivos</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-8 border-cyan-500 transform hover:scale-105 transition-all">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-10 h-10 text-cyan-600" />
              <div>
                <p className="text-3xl font-black text-gray-800">
                  {feedbacks.filter((f) => f.tipo === "sugestao").length}
                </p>
                <p className="text-sm text-gray-600 font-semibold">Sugestões</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <FeedbackForm onSubmit={handleSubmitFeedback} isSubmitting={isSubmitting} />
            </div>
          </div>

          {/* Feedbacks List */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-3xl font-black text-gray-800 flex items-center gap-3">
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Feedbacks Recebidos
                </span>
                <span className="text-2xl">🎯</span>
              </h2>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600"></div>
              </div>
            ) : feedbacks.length === 0 ? (
              <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
                <MessageSquareHeart className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-400 mb-2">
                  Nenhum feedback ainda
                </h3>
                <p className="text-gray-500">
                  Seja o primeiro a compartilhar um feedback! 🚀
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {feedbacks.map((feedback) => (
                  <FeedbackCard
                    key={feedback.id}
                    feedback={feedback}
                    onDelete={handleDeleteFeedback}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}