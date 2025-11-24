import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AppSidebar } from "@/components/AppSidebar";
import { MainContent } from "@/components/MainContent";
import { Button } from "@/components/ui/button";

export interface IncidentData {
  childproc_count: number;
  created_time: string;
  crossproc_count: number;
  description: string;
  feed_name: string;
  filemod_count: number;
  hostname: string;
  interface_ip: string;
  ioc_type: string;
  ioc_value: string;
  md5: string;
  modload_count: number;
  netconn_count: number;
  os_type: string;
  process_id: string;
  process_name: string;
  process_path: string;
  process_unique_id: string;
  regmod_count: number;
  segment_id: number;
  watchlist_name: string;
  ioc_attr_direction: string;
  ioc_attr_dns_name?: string;
  ioc_attr_local_ip: string;
  ioc_attr_local_port: number;
  ioc_attr_port: number;
  ioc_attr_protocol: string;
  ioc_attr_remote_ip: string;
  ioc_attr_remote_port: number;
  criticite: 'CRITIQUE' | 'ELEVE' | 'MOYEN' | 'FAIBLE';
}

export interface SummaryData {
  total_incidents: number;
  critical_count: number;
  high_count: number;
  medium_count: number;
  low_count: number;
}

export interface AnalysisResult {
  summary: SummaryData;
  incidents: IncidentData[];
}

export interface ConversationHistory {
  id: string;
  fileName: string;
  timestamp: Date;
  summary: SummaryData;
}

const Index = () => {
  const [conversations, setConversations] = useState<ConversationHistory[]>([]);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  useEffect(() => {
    // Récupérer l'historique à chaque chargement ou après une analyse
    const fetchHistory = async () => {
      try {
        const res = await fetch('http://localhost:8000/history');
        if (!res.ok) throw new Error('Erreur lors de la récupération de l\'historique');
        const history = await res.json();
        // Adapter le format pour ConversationHistory
        setConversations(
          history.map((item: any) => ({
            id: item._id,
            fileName: item.fileName || 'Analyse',
            timestamp: new Date(item.timestamp),
            summary: item.summary
          }))
        );
      } catch (e) {
        setConversations([]);
      }
    };
    fetchHistory();
  }, [currentAnalysis]);

  const handleFileAnalysis = async (file: File) => {
    setIsLoading(true);
    
    try {
      // Appel réel à l'API backend
      const formData = new FormData();
      formData.append('file', file);
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: formData
      });
      if (!response.ok) {
        throw new Error(await response.text());
      }
      const report = await response.json();
      // Adapter le format du rapport backend à AnalysisResult si besoin
      setCurrentAnalysis(report);
      
      // Ajouter à l'historique
      const newConversation: ConversationHistory = {
        id: report._id, // Utilise l'id MongoDB du backend
        fileName: file.name,
        timestamp: new Date(report.timestamp),
        summary: report.summary
      };
      
      setConversations(prev => [newConversation, ...prev]);
      
    } catch (error) {
      console.error('Erreur lors de l\'analyse:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConversationSelect = (conversation: ConversationHistory) => {
    // La navigation est maintenant gérée dans AppSidebar
    setCurrentAnalysis(null); // Optionnel : reset l'analyse courante
  };

  const toggleSidebar = () => {
    setIsSidebarVisible(!isSidebarVisible);
  };

  return (
    <div className="min-h-screen flex w-full">
      {/* Partie gauche - Sidebar avec bouton de fermeture */}
      {isSidebarVisible && (
        <div className="w-1/5 bg-background relative">
          {/* Bouton pour cacher la sidebar */}
          <Button
            onClick={toggleSidebar}
            variant="ghost"
            size="sm"
            className="absolute top-4 right-2 z-20"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          
          <AppSidebar 
            conversations={conversations}
            onConversationSelect={handleConversationSelect}
          />
        </div>
      )}
      
      {/* Partie droite - Contenu principal */}
      <div className={`${isSidebarVisible ? 'w-4/5' : 'w-full'} flex flex-col relative`}>
        {/* Bouton pour réafficher la sidebar (visible seulement quand sidebar cachée) */}
        {!isSidebarVisible && (
          <Button
            onClick={toggleSidebar}
            variant="outline"
            size="icon"
            className="absolute top-4 left-4 z-10 h-8 w-8"
          >
            <ArrowRight className="h-4 w-4" />
          </Button>
        )}
        
        <MainContent 
          currentAnalysis={currentAnalysis}
          isLoading={isLoading}
          onFileAnalysis={handleFileAnalysis}
        />
      </div>
    </div>
  );
};

export default Index;
