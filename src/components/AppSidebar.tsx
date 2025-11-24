import { Calendar, FileText, History } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import type { ConversationHistory } from "@/pages/Index";
import { Button } from "@/components/ui/button";

interface AppSidebarProps {
  conversations: ConversationHistory[];
  onConversationSelect: (conversation: ConversationHistory) => void;
}

export function AppSidebar({ conversations, onConversationSelect }: AppSidebarProps) {
  const navigate = useNavigate();

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="flex flex-col h-screen w-full bg-sidebar text-sidebar-foreground">
      <div className="sticky top-0 z-10 bg-sidebar">
        <div className="p-4">
          <h2 className="text-lg font-semibold">AlertSorter</h2>
        </div>
        <div className="p-4 pb-0">
          <Button
            onClick={() => {
              if (window.location.pathname === "/") {
                window.location.reload();
              } else {
                navigate("/");
              }
            }}
            className="mb-4 w-full flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <FileText className="w-4 h-4 mr-2" />
            Nouvelle analyse
          </Button>
          <div className="flex items-center gap-2 mb-4">
            <History className="w-4 h-4" />
            <span className="text-sm font-medium">Historique des analyses</span>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 pt-0">
        <div className="space-y-2">
          {conversations.length === 0 ? (
            <div className="p-4 text-sm text-muted-foreground">
              Aucune analyse effectuée
            </div>
          ) : (
            [...conversations]
              .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
              .map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => {
                    onConversationSelect(conversation);
                    navigate(`/${conversation.id}`);
                  }}
                  className="w-full flex flex-col items-start gap-1 p-3 rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors text-left"
                >
                  <div className="flex items-center gap-2 w-full">
                    <FileText className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate text-sm font-medium">
                      {conversation.fileName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 w-full text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(conversation.timestamp)}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {conversation.summary.total_incidents} incidents
                  </div>
                </button>
              ))
          )}
        </div>
      </div>
    </div>
  );
}
