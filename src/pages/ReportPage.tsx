import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AppSidebar } from '@/components/AppSidebar';
import { MainContent } from '@/components/MainContent';
import { Button } from '@/components/ui/button';

const ReportPage = () => {
  const { reportId } = useParams();
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  useEffect(() => {
    // Récupérer l'historique pour la sidebar
    const fetchHistory = async () => {
      try {
        const res = await fetch('http://localhost:8000/history');
        if (!res.ok) throw new Error('Erreur lors de la récupération de l\'historique');
        const history = await res.json();
        setConversations(
          history.map((item) => ({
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
  }, [reportId]);

  useEffect(() => {
    if (!reportId) return;
    setIsLoading(true);
    fetch(`http://localhost:8000/history/${reportId}`)
      .then(res => {
        if (!res.ok) throw new Error('Erreur lors de la récupération du rapport');
        return res.json();
      })
      .then(data => {
        setReport(data);
        setError(null);
      })
      .catch(err => setError(err.message))
      .finally(() => setIsLoading(false));
  }, [reportId]);

  const handleConversationSelect = () => {
    // Navigation gérée dans AppSidebar
  };

  const toggleSidebar = () => {
    setIsSidebarVisible(!isSidebarVisible);
  };

  return (
    <div className="min-h-screen flex w-full">
      {isSidebarVisible && (
        <div className="w-1/5 bg-background relative">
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
      <div className={`${isSidebarVisible ? 'w-4/5' : 'w-full'} flex flex-col relative`}>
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
        <MainContent currentAnalysis={report} isLoading={isLoading} onFileAnalysis={() => {}} />
      </div>
    </div>
  );
};

export default ReportPage;
