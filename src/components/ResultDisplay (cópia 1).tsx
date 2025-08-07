import React, { useRef } from 'react';
import { ArrowLeft, Download, Copy, CheckCircle, AlertCircle } from 'lucide-react';
import html2canvas from 'html2canvas';

interface ResultDisplayProps {
  generatedHTML: string;
  onBack: () => void;
  isVisible: boolean;
  error: string | null;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({
  generatedHTML,
  onBack,
  isVisible,
  error
}) => {
  const resultRef = useRef<HTMLDivElement>(null);
    const [copySuccess, setCopySuccess] = React.useState(false);
  const [downloadingImage, setDownloadingImage] = React.useState(false);
  const [actionError, setActionError] = React.useState<string | null>(null);

  const handleDownloadImage = async () => {
    if (!resultRef.current) return;
    
    setDownloadingImage(true);
    try {
      const canvas = await html2canvas(resultRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        useCORS: true,
      });
      
      const link = document.createElement('a');
      link.download = 'visualaw-gerado.png';
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
            const message = error instanceof Error ? error.message : 'Falha ao gerar imagem.';
      setActionError(message);
      setTimeout(() => setActionError(null), 3000);
    } finally {
      setDownloadingImage(false);
    }
  };

  const handleCopyHTML = async () => {
    try {
      await navigator.clipboard.writeText(generatedHTML);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (error) {
            const message = error instanceof Error ? error.message : 'Falha ao copiar HTML.';
      setActionError(message);
      setTimeout(() => setActionError(null), 3000);
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 transition-all duration-500 ease-in-out ${
      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none absolute inset-0'
    }`}>
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 transition-colors duration-200 font-body"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Gerar Outro</span>
            </button>
            
            {!error && (
                            <div className="flex items-center space-x-4 relative">
                {actionError && (
                  <div className="absolute -top-12 right-0 bg-red-100 text-red-700 text-sm px-3 py-1 rounded-md shadow-lg">
                    {actionError}
                  </div>
                )}

                <button
                  onClick={handleDownloadImage}
                  disabled={downloadingImage}
                  className="flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg transition-colors duration-200 disabled:opacity-50 font-body"
                >
                  <Download className="w-4 h-4" />
                  <span>{downloadingImage ? 'Gerando...' : 'Baixar PNG'}</span>
                </button>
                
                <button
                  onClick={handleCopyHTML}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 font-body"
                >
                  {copySuccess ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar HTML</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-8">
        {error ? (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-red-800 mb-2 font-serif">Falha na Geração</h3>
            <p className="text-red-600 font-body">{error}</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div 
              ref={resultRef}
              dangerouslySetInnerHTML={{ __html: generatedHTML }}
              className="min-h-[400px]"
            />
          </div>
        )}
      </div>
    </div>
  );
};