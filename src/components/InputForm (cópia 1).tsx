import React, { useState } from 'react';
import { ArrowLeft, Sparkles, Key, Settings, Palette, Sliders, Info } from 'lucide-react';
import { Template, GenerationSettings } from '../types';

interface InputFormProps {
  template: Template;
  onBack: () => void;
  onGenerate: (input: string, apiKey: string, model: string, settings: GenerationSettings) => void;
  isVisible: boolean;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({
  template,
  onBack,
  onGenerate,
  isVisible,
  isLoading
}) => {
  const [input, setInput] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState('gemini-2.0-flash-exp');
  const [showSettings, setShowSettings] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  const [settings, setSettings] = useState<GenerationSettings>({
    style: 'professional',
    colorScheme: 'blue',
    complexity: 'detailed',
    includeIcons: true,
    includeLegend: true,
    responsive: true,
    language: 'pt-BR',
    outputFormat: 'standard',
    customInstructions: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && apiKey.trim()) {
      onGenerate(input, apiKey, model, settings);
    }
  };

  const updateSettings = (key: keyof GenerationSettings, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-chumbo-50 to-chumbo-100 transition-all duration-500 ease-in-out ${
      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none absolute inset-0'
    }`}>
      <div className="flex flex-col min-h-screen">
        {/* Header */}
        <div className="bg-white/90 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-8 py-6">
            <div className="flex items-center justify-between">
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 transition-colors duration-200 group font-body"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-medium">Voltar aos Templates</span>
              </button>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center space-x-2 text-slate-600 hover:text-chumbo-600 transition-colors duration-200 font-body"
                >
                  <Sliders className="w-5 h-5" />
                  <span className="font-medium">Configurações Avançadas</span>
                </button>
                
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="flex items-center space-x-2 text-slate-600 hover:text-chumbo-600 transition-colors duration-200 font-body"
                >
                  <Settings className="w-5 h-5" />
                  <span className="font-medium">API</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-8">
          <div className="max-w-6xl mx-auto">
            {/* Template Header */}
            <div className="text-center mb-12">
              
              <h2 className="text-4xl font-bold text-slate-800 mb-4 font-serif">{template.title}</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-body">{template.description}</p>
              
              {/* Template Info */}
              <div className="flex justify-center space-x-6 mt-6 text-sm">
                <div className="flex items-center space-x-2 text-slate-500 font-body">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Complexidade: {template.complexity}</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-500 font-body">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Categoria: {template.category}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* API Settings Panel */}
              {showSettings && (
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 shadow-lg">
                  <h3 className="font-bold text-slate-800 flex items-center space-x-2 mb-6 font-serif">
                    <Key className="w-6 h-6 text-blue-600" />
                    <span>Configuração da API Google Gemini</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3 font-body">
                        Chave da API
                      </label>
                      <input
                        type="password"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        placeholder="Digite sua chave da API do Google AI Studio..."
                        className="w-full px-4 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-chumbo-500 focus:border-transparent transition-all duration-200 bg-white/50 font-body"
                        required
                      />
                      <p className="text-xs text-slate-500 mt-2 font-body">
                        Obtenha sua chave em: <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google AI Studio</a>
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3 font-body">
                        Modelo de IA
                      </label>
                      <select
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        className="w-full px-4 py-4 border border-chumbo-300 rounded-xl focus:ring-2 focus:ring-chumbo-500 focus:border-transparent transition-all duration-200 bg-white/50 font-body"
                      >
                        <option value="gemini-2.5-pro">Gemini 2.5 Pro (Preview)</option>
                        <option value="gemini-2.5-flash">Gemini 2.5 Flash (Custo-Benefício)</option>
                        <option value="gemini-2.0-flash">Gemini 2.0 Flash (Rápido e Moderno)</option>
                        <option value="gemini-1.5-pro-latest">Gemini 1.5 Pro (Avançado)</option>
                        <option value="gemini-1.5-flash-latest">Gemini 1.5 Flash (Rápido)</option>
                        <option value="gemini-pro">Gemini 1.0 Pro (Estável)</option>
                      </select>
                      <p className="text-xs text-slate-500 mt-2 font-body">
                        Recomendado: Gemini 2.0 Flash para melhor performance
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Advanced Settings Panel */}
              {showAdvanced && (
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 shadow-lg">
                  <h3 className="font-bold text-slate-800 flex items-center space-x-2 mb-6 font-serif">
                    <Palette className="w-6 h-6 text-purple-600" />
                    <span>Configurações Avançadas de Geração</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Style */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3 font-body">
                        Estilo Visual
                      </label>
                      <select
                        value={settings.style}
                        onChange={(e) => updateSettings('style', e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/50 font-body"
                      >
                        <option value="professional">Profissional Corporativo</option>
                        <option value="modern">Moderno e Contemporâneo</option>
                        <option value="minimalist">Minimalista Clean</option>
                        <option value="detailed">Detalhado e Informativo</option>
                      </select>
                    </div>

                    {/* Color Scheme */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3 font-body">
                        Esquema de Cores
                      </label>
                      <select
                        value={settings.colorScheme}
                        onChange={(e) => updateSettings('colorScheme', e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/50 font-body"
                      >
                        <option value="blue">Azul Profissional</option>
                        <option value="gray">Cinza Neutro</option>
                        <option value="green">Verde Jurídico</option>
                        <option value="purple">Roxo Executivo</option>
                        <option value="red">Vermelho Alerta</option>
                        <option value="orange">Laranja Energia</option>
                      </select>
                    </div>

                    {/* Complexity */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3 font-body">
                        Nível de Detalhamento
                      </label>
                      <select
                        value={settings.complexity}
                        onChange={(e) => updateSettings('complexity', e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/50 font-body"
                      >
                        <option value="simple">Simples e Direto</option>
                        <option value="detailed">Detalhado</option>
                        <option value="comprehensive">Abrangente e Completo</option>
                      </select>
                    </div>

                    {/* Output Format */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-3 font-body">
                        Formato de Saída
                      </label>
                      <select
                        value={settings.outputFormat}
                        onChange={(e) => updateSettings('outputFormat', e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/50 font-body"
                      >
                        <option value="standard">Padrão Digital</option>
                        <option value="presentation">Otimizado para Apresentação</option>
                        <option value="print">Otimizado para Impressão</option>
                      </select>
                    </div>
                  </div>

                  {/* Checkboxes */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.includeIcons}
                        onChange={(e) => updateSettings('includeIcons', e.target.checked)}
                        className="w-5 h-5 text-purple-600 border-slate-300 rounded focus:ring-purple-500"
                      />
                      <span className="text-sm font-medium text-slate-700 font-body">Incluir Ícones</span>
                    </label>
                    
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.includeLegend}
                        onChange={(e) => updateSettings('includeLegend', e.target.checked)}
                        className="w-5 h-5 text-purple-600 border-slate-300 rounded focus:ring-purple-500"
                      />
                      <span className="text-sm font-medium text-slate-700 font-body">Incluir Legenda</span>
                    </label>
                    
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.responsive}
                        onChange={(e) => updateSettings('responsive', e.target.checked)}
                        className="w-5 h-5 text-purple-600 border-slate-300 rounded focus:ring-purple-500"
                      />
                      <span className="text-sm font-medium text-slate-700 font-body">Layout Responsivo</span>
                    </label>
                  </div>

                  {/* Custom Instructions */}
                  <div className="mt-6">
                    <label className="block text-sm font-semibold text-slate-700 mb-3 font-body">
                      Instruções Personalizadas (Opcional)
                    </label>
                    <textarea
                      value={settings.customInstructions}
                      onChange={(e) => updateSettings('customInstructions', e.target.value)}
                      placeholder="Adicione instruções específicas para personalizar ainda mais a geração..."
                      rows={3}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none bg-white/50 font-body"
                    />
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <label className="text-xl font-bold text-slate-800 font-serif">
                    Digite seu conteúdo jurídico
                  </label>
                  <div className="flex items-center space-x-2 text-sm text-slate-500 font-body">
                    <Info className="w-4 h-4" />
                    <span>Seja específico e detalhado para melhores resultados</span>
                  </div>
                </div>
                
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={template.placeholder}
                  rows={16}
                  className="w-full px-6 py-6 border border-slate-300 rounded-xl focus:ring-2 focus:ring-chumbo-500 focus:border-transparent transition-all duration-200 resize-none text-slate-700 leading-relaxed bg-white/70 backdrop-blur-sm font-body"
                  required
                />
                
                <div className="mt-4 flex justify-between items-center text-sm text-slate-500 font-body">
                  <span>{input.length} caracteres</span>
                  <span>Recomendado: mínimo 200 caracteres para melhor qualidade</span>
                </div>
              </div>

              {/* Generate Button */}
              <div className="text-center">
                <button
                  type="submit"
                  disabled={isLoading || !input.trim() || !apiKey.trim()}
                  className="inline-flex items-center space-x-4 bg-gradient-to-r from-chumbo-600 to-chumbo-700 hover:from-chumbo-700 hover:to-chumbo-800 disabled:from-slate-400 disabled:to-slate-500 text-white font-bold px-12 py-5 rounded-2xl transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl font-serif"
                >
                  {isLoading ? (
                    <>
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-lg">IA está criando sua visualização...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-6 h-6" />
                      <span className="text-lg">Gerar Visual Law Avançado</span>
                    </>
                  )}
                </button>
                
                {!apiKey.trim() && (
                  <p className="mt-4 text-sm text-red-600 font-body">
                    ⚠️ Configure sua chave da API do Google Gemini para continuar
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};