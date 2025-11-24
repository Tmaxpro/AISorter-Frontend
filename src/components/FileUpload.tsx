
import { useState, useRef } from 'react';
import { Upload, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

export function FileUpload({ onFileSelect }: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center max-w-md">
        <div
          className={`border-2 border-dashed rounded-lg p-8 transition-colors ${
            isDragOver ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">
            Soumettez vos données EDR
          </h3>
          <p className="text-muted-foreground mb-6">
            Importez un fichier d'événements EDR (CSV, Excel)
          </p>
          
          <Button onClick={handleButtonClick} className="mb-4">
            <FileText className="w-4 h-4 mr-2" />
            Choisir un fichier
          </Button>
          
          <p className="text-sm text-muted-foreground">
            ou glissez-déposez votre fichier ici
          </p>
          
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept=".csv,.xlsx,.xls"
            onChange={handleFileSelect}
          />
        </div>
        
        <div className="mt-6 text-sm text-muted-foreground">
          <p className="mb-2">Formats supportés :</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {['CSV', 'Excel'].map((format) => (
              <span key={format} className="px-2 py-1 bg-muted rounded text-xs">
                {format}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
