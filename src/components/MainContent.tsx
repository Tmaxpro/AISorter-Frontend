import { FileUpload } from "@/components/FileUpload";
import { AnalysisResults } from "@/components/AnalysisResults";
import type { AnalysisResult } from "@/pages/Index";

interface MainContentProps {
  currentAnalysis: AnalysisResult | null;
  isLoading: boolean;
  onFileAnalysis: (file: File) => void;
}

export function MainContent({ currentAnalysis, isLoading, onFileAnalysis }: MainContentProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex h-16 shrink-0 items-center gap-2 px-4">
        <div className="ml-auto">
          <h1 className="text-lg font-semibold">AlertSorter</h1>
        </div>
      </header>
      
      <main className="flex-1 p-6 overflow-y-auto custom-scrollbar" style={{ maxHeight: '100vh', minHeight: '100vh' }}>
        {!currentAnalysis && !isLoading ? (
          <FileUpload onFileSelect={onFileAnalysis} />
        ) : (
          <AnalysisResults 
            analysis={currentAnalysis} 
            isLoading={isLoading}
          />
        )}
      </main>
    </div>
  );
}
