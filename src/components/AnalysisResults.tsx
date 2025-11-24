import { Loader2 } from 'lucide-react';
import { SummaryCards } from '@/components/SummaryCards';
import { IncidentTables } from '@/components/IncidentTables';
import type { AnalysisResult } from '@/pages/Index';

interface AnalysisResultWithFileName extends AnalysisResult {
  fileName?: string;
}

interface AnalysisResultsProps {
  analysis: AnalysisResultWithFileName | null;
  isLoading: boolean;
}

export function AnalysisResults({ analysis, isLoading }: AnalysisResultsProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p className="text-lg font-medium">Analyse en cours...</p>
          <p className="text-muted-foreground">
            Traitement des données EDR et classification des incidents
          </p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return null;
  }

  return (
    <div className="space-y-6">
      <SummaryCards summary={analysis.summary} fileName={analysis.fileName} />
      <IncidentTables incidents={analysis.incidents} />
    </div>
  );
}
