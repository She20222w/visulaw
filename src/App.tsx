import { useReducer, lazy, Suspense } from 'react';
import LoadingSpinner from './components/LoadingSpinner';

const TemplateGallery = lazy(() => import('./components/TemplateGallery').then(m => ({ default: m.TemplateGallery })));
const InputForm = lazy(() => import('./components/InputForm').then(m => ({ default: m.InputForm })));
const ResultDisplay = lazy(() => import('./components/ResultDisplay').then(m => ({ default: m.ResultDisplay })));
import { GeminiApiService } from './services/geminiApi';
import { AppState, Template, GenerationSettings } from './types';

const geminiService = new GeminiApiService();

type Action =
  | { type: 'SELECT_TEMPLATE'; payload: Template }
  | { type: 'BACK' }
  | { type: 'START_GENERATION'; payload: { input: string; apiKey: string; model: string; settings: GenerationSettings } }
  | { type: 'GENERATION_SUCCESS'; payload: string }
  | { type: 'GENERATION_ERROR'; payload: string };

const initialState: AppState = {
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
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SELECT_TEMPLATE':
      return {
        ...state,
        selectedTemplate: action.payload,
        currentView: 'input',
        error: null,
      };
    case 'BACK':
      return {
        ...state,
        currentView: state.currentView === 'result' ? 'input' : 'templates',
        error: null,
      };
    case 'START_GENERATION':
      return {
        ...state,
        isLoading: true,
        error: null,
        userInput: action.payload.input,
        apiKey: action.payload.apiKey,
        model: action.payload.model,
        generationSettings: action.payload.settings,
      };
    case 'GENERATION_SUCCESS':
      return {
        ...state,
        generatedHTML: action.payload,
        currentView: 'result',
        isLoading: false,
      };
    case 'GENERATION_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleSelectTemplate = (template: Template) => {
    dispatch({ type: 'SELECT_TEMPLATE', payload: template });
  };

  const handleBack = () => {
    dispatch({ type: 'BACK' });
  };

  const handleGenerate = async (
    input: string,
    apiKey: string,
    model: string,
    settings: GenerationSettings
  ) => {
    if (!state.selectedTemplate) return;

    dispatch({ type: 'START_GENERATION', payload: { input, apiKey, model, settings } });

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

      dispatch({ type: 'GENERATION_SUCCESS', payload: generatedHTML });

      console.log('✅ Geração concluída com sucesso');
    } catch (error) {
      console.error('❌ Erro na geração:', error);
      const errorMessage = error instanceof Error ? error.message : 'Ocorreu um erro inesperado na geração';
      dispatch({ type: 'GENERATION_ERROR', payload: errorMessage });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 flex flex-col items-center justify-center">
        <Suspense fallback={<LoadingSpinner />}>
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
        </Suspense>
      </main>
      <footer className="w-full text-center py-4 text-sm text-prata mt-8">
        Software desenvolvido por Prados e Silva Advocacia Especializada
      </footer>
    </div>
  );
}

export default App;
