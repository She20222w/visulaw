import { useState, lazy, Suspense } from 'react';
import LoadingSpinner from './components/LoadingSpinner';

const TemplateGallery = lazy(() => import('./components/TemplateGallery').then(m => ({ default: m.TemplateGallery })));
const InputForm = lazy(() => import('./components/InputForm').then(m => ({ default: m.InputForm })));
const ResultDisplay = lazy(() => import('./components/ResultDisplay').then(m => ({ default: m.ResultDisplay })));
import { GeminiApiService } from './services/geminiApi';
import { AppState, Template, GenerationSettings } from './types';

const geminiService = new GeminiApiService();

function App() {
  const [state, setState] = useState<AppState>({
    currentView: 'templates',
    selectedTemplate: null,
    userInput: '',
    apiKey: '',
    model: 'gemini-2.0-flash-exp',
    isLoading: false,
    generatedHTML: '',
    error: null,
    generationSettings: {
      style: 'professional',
      colorScheme: 'chumbo',
      complexity: 'detailed',
      includeIcons: true,
      includeLegend: true,
      responsive: true,
      language: 'pt-BR',
      outputFormat: 'standard',
      customInstructions: ''
    }
  });

  const handleSelectTemplate = (template: Template) => {
    setState(prev => ({
      ...prev,
      selectedTemplate: template,
      currentView: 'input',
      error: null,
    }));
  };

  const handleBack = () => {
    setState(prev => ({
      ...prev,
      currentView: prev.currentView === 'result' ? 'input' : 'templates',
      error: null,
    }));
  };

  const handleGenerate = async (
    input: string, 
    apiKey: string, 
    model: string, 
    settings: GenerationSettings
  ) => {
    if (!state.selectedTemplate) return;

    setState(prev => ({ 
      ...prev, 
      isLoading: true, 
      error: null,
      userInput: input,
      apiKey,
      model,
      generationSettings: settings
    }));

    try {
      console.log('🚀 Iniciando geração avançada:', {
        template: state.selectedTemplate.title,
        model,
        settings: {
          style: settings.style,
          complexity: settings.complexity,
          colorScheme: settings.colorScheme
        }
      });

      const generatedHTML = await geminiService.generateVisual(
        state.selectedTemplate,
        input,
        apiKey,
        model,
        settings
      );

      setState(prev => ({
        ...prev,
        generatedHTML,
        currentView: 'result',
        isLoading: false,
      }));

      console.log('✅ Geração concluída com sucesso');
    } catch (error) {
      console.error('❌ Erro na geração:', error);
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Ocorreu um erro inesperado na geração',
        isLoading: false,
      }));
    }
  };

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <div className="font-inter antialiased relative min-h-screen bg-gradient-to-br from-chumbo-50 to-chumbo-100">
      <TemplateGallery
        onSelectTemplate={handleSelectTemplate}
        isVisible={state.currentView === 'templates'}
      />
      
      {state.selectedTemplate && (
        <InputForm
          template={state.selectedTemplate}
          onBack={handleBack}
          onGenerate={handleGenerate}
          isVisible={state.currentView === 'input'}
          isLoading={state.isLoading}
        />
      )}
      
      <ResultDisplay
        generatedHTML={state.generatedHTML}
        onBack={handleBack}
        isVisible={state.currentView === 'result'}
        error={state.error}
      />
          </div>
    </Suspense>
  );
}

export default App;