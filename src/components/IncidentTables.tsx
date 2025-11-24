import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { IncidentTable } from '@/components/IncidentTable';
import type { IncidentData } from '@/pages/Index';

interface IncidentTablesProps {
  incidents: IncidentData[];
}

const CRITICITE_CONFIG = {
  CRITIQUE: {
    label: 'Critique',
    bgColor: 'bg-red-500',
    textColor: 'text-white'
  },
  ELEVE: {
    label: 'Élevé',
    bgColor: 'bg-orange-600',
    textColor: 'text-white'
  },
  MOYEN: {
    label: 'Moyen',
    bgColor: 'bg-orange-300',
    textColor: 'text-black'
  },
  FAIBLE: {
    label: 'Faible',
    bgColor: 'bg-yellow-400',
    textColor: 'text-black'
  }
};

export function IncidentTables({ incidents }: IncidentTablesProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    CRITIQUE: true,
    ELEVE: false,
    MOYEN: false,
    FAIBLE: false
  });

  const toggleSection = (criticite: string) => {
    setOpenSections(prev => ({
      ...prev,
      [criticite]: !prev[criticite]
    }));
  };

  // Regrouper les incidents par criticality_level (backend)
  const groupedIncidents = incidents.reduce((acc, incident) => {
    const criticite = (incident.criticality_level || incident.criticite || '').toUpperCase();
    if (!acc[criticite]) {
      acc[criticite] = [];
    }
    acc[criticite].push(incident);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Incidents par criticité</h2>
      
      {Object.entries(CRITICITE_CONFIG).map(([criticite, config]) => {
        const incidentsForLevel = groupedIncidents[criticite] || [];
        const isOpen = openSections[criticite];
        
        return (
          <Collapsible
            key={criticite}
            open={isOpen}
            onOpenChange={() => toggleSection(criticite)}
          >
            <CollapsibleTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-between p-4 h-auto"
              >
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${config.bgColor} ${config.textColor}`}>
                    {config.label}
                  </span>
                  <span className="text-lg font-semibold">
                    {incidentsForLevel.length} incident{incidentsForLevel.length > 1 ? 's' : ''}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </Button>
            </CollapsibleTrigger>
            
            <CollapsibleContent className="mt-2">
              {incidentsForLevel.length > 0 ? (
                <IncidentTable 
                  incidents={incidentsForLevel} 
                  criticite={criticite}
                />
              ) : (
                <div className="p-4 text-center text-muted-foreground">
                  Aucun incident de niveau {config.label.toLowerCase()}
                </div>
              )}
            </CollapsibleContent>
          </Collapsible>
        );
      })}
    </div>
  );
}
