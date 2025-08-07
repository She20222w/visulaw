import React, { useState } from 'react';
import { ArrowLeft, Sparkles, Key, Settings, Palette, Sliders, Info } from 'lucide-react';
import { Template, GenerationSettings } from '../types';
import { SegmentedControl } from './SegmentedControl';
import { Slider } from './Slider';

interface InputFormProps {
  template: Template;
  onBack: () => void;
  onGenerate: (input: string, apiKey: string, model: string, settings: GenerationSettings) => void;
  isVisible: boolean;
  isLoading: boolean;
}

const styleOptions = [
  { value: 'professional', label: 'Prof' },
  { value: 'modern', label: 'Mod' },
  { value: 'minimalist', label: 'Clean' },
  { value: 'detailed', label: 'Detalhe' },
] as const;

const colorSchemeOptions = [
  { value: 'blue', label: 'Azul' },
  { value: 'gray', label: 'Cinza' },
  { value: 'green', label: 'Verde' },
  { value: 'purple', label: 'Roxo' },
  { value: 'red', label: 'Vermelho' },
  { value: 'orange', label: 'Laranja' },
] as const;

const outputFormatOptions = [
  { value: 'standard', label: 'Padrão' },
  { value: 'presentation', label: 'Apres' },
  { value: 'print', label: 'Imprimir' },
] as const;

const complexityLevels = { simple: 0, detailed: 1, comprehensive: 2 };
const complexityLabels: { [key: number]: string } = { 0: 'Simples', 1: 'Detalhado', 2: 'Abrangente' };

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
  const [showAdvanced, setShowAdvanced] = useState(true);
  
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
    if (!input.trim()) {
      alert('Por favor, insira um conteúdo jurídico válido.');
      return;
    }
    if (!apiKey.trim()) {
      alert('Por favor, insira uma chave de API válida.');
      return;
    }
    onGenerate(input, apiKey, model, settings);
  };

  const updateSettings = (key: keyof GenerationSettings, value: string | boolean | number) => {
    if (key === 'complexity') {
        const complexityValue = Object.keys(complexityLevels).find(k => complexityLevels[k as keyof typeof complexityLevels] === value) as keyof typeof complexityLevels;
        setSettings(prev => ({ ...prev, [key]: complexityValue }));
    } else {
        setSettings(prev => ({ ...prev, [key]: value }));
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 transition-all duration-500 ease-in-out ${
      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none absolute inset-0'
    }`}>
      <div className="flex flex-col min-h-screen">
        {/* Header */}
        <div className="bg-white/50 backdrop-blur-lg border-b border-white/20 sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-8 py-6">
            <div className="flex items-center justify-between">
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 group font-body"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-medium">Voltar aos Templates</span>
              </button>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 font-body"
                >
                  <Sliders className="w-5 h-5" />
                  <span className="font-medium">Configurações Avançadas</span>
                </button>
                
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 font-body"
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
              <h2 className="text-4xl font-bold text-gray-800 mb-4 font-serif">{template.title}</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-body">{template.description}</p>
              
              {/* Template Info */}
              <div className="flex justify-center space-x-6 mt-6 text-sm">
                <div className="flex items-center space-x-2 text-gray-500 font-body">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Complexidade: {template.complexity}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-500 font-body">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Categoria: {template.category}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* API Settings Panel */}
              {showSettings && (
                <div className="bg-white/60 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-lg">
                  <h3 className="font-bold text-gray-800 flex items-center space-x-2 mb-6 font-serif">
                    <Key className="w-6 h-6 text-blue-600" />
                    <span>Configuração da API Google Gemini</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3 font-body">
                        Chave da API
                      </label>
                      <input
                        type="password"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        placeholder="Digite sua chave da API do Google AI Studio..."
                        className="w-full px-4 py-4 bg-white/40 backdrop-blur-sm border border-white/30 rounded-xl text-gray-800 placeholder-gray-600 focus:ring-1 focus:ring-gray-500 focus:border-transparent transition-all duration-200 font-body"
                        required
                      />
                      <p className="text-xs text-gray-500 mt-2 font-body">
                        Obtenha sua chave em: <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google AI Studio</a>
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3 font-body">
                        Modelo de IA
                      </label>
                      <select
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        className="w-full px-4 py-4 bg-white/40 backdrop-blur-sm border border-white/30 rounded-xl text-gray-800 focus:ring-1 focus:ring-gray-500 focus:border-transparent transition-all duration-200 font-body"
                      >
                        <option value="gemini-2.5-pro">Gemini 2.5 Pro (Preview)</option>
                        <option value="gemini-2.5-flash">Gemini 2.5 Flash (Custo-Benefício)</option>
                        <option value="gemini-2.0-flash">Gemini 2.0 Flash (Rápido e Moderno)</option>
                        <option value="gemini-1.5-pro-latest">Gemini 1.5 Pro (Avançado)</option>
                        <option value="gemini-1.5-flash-latest">Gemini 1.5 Flash (Rápido)</option>
                        <option value="gemini-pro">Gemini 1.0 Pro (Estável)</option>
                      </select>
                      <p className="text-xs text-gray-500 mt-2 font-body">
                        Recomendado: Gemini 2.0 Flash para melhor performance
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Advanced Settings Panel */}
              {showAdvanced && (
                <div className="bg-white/60 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-lg">
                  <h3 className="font-bold text-gray-800 flex items-center space-x-2 mb-6 font-serif">
                    <Palette className="w-6 h-6 text-purple-600" />
                    <span>Configurações Avançadas de Geração</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <SegmentedControl
                      label="Estilo"
                      name="style"
                      options={styleOptions.map(o => o.label)}
                      value={styleOptions.find(o => o.value === settings.style)?.label || ''}
                      onChange={(label) => updateSettings('style', styleOptions.find(o => o.label === label)?.value || '')}
                      layout="vertical"
                    />
                    <SegmentedControl
                      label="Cores"
                      name="colorScheme"
                      options={colorSchemeOptions.map(o => o.label)}
                      value={colorSchemeOptions.find(o => o.value === settings.colorScheme)?.label || ''}
                      onChange={(label) => updateSettings('colorScheme', colorSchemeOptions.find(o => o.label === label)?.value || '')}
                      layout="vertical"
                    />
                    <SegmentedControl
                      label="Formato"
                      name="outputFormat"
                      options={outputFormatOptions.map(o => o.label)}
                      value={outputFormatOptions.find(o => o.value === settings.outputFormat)?.label || ''}
                      onChange={(label) => updateSettings('outputFormat', outputFormatOptions.find(o => o.label === label)?.value || '')}
                      layout="vertical"
                    />
                  </div>
                  <div className="mt-6">
                    <Slider
                        label="Detalhe"
                        min={0}
                        max={2}
                        step={1}
                        value={complexityLevels[settings.complexity]}
                        onChange={(value) => updateSettings('complexity', value)}
                        valueLabel={(value) => complexityLabels[value]}
                    />
                  </div>

                  {/* Checkboxes */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <SegmentedControl
                      label="Ícones"
                      name="includeIcons"
                      options={['Sim', 'Não']}
                      value={settings.includeIcons ? 'Sim' : 'Não'}
                      onChange={(value) => updateSettings('includeIcons', value === 'Sim')}
                      layout="horizontal"
                    />
                    <SegmentedControl
                      label="Legenda"
                      name="includeLegend"
                      options={['Sim', 'Não']}
                      value={settings.includeLegend ? 'Sim' : 'Não'}
                      onChange={(value) => updateSettings('includeLegend', value === 'Sim')}
                      layout="horizontal"
                    />
                    <SegmentedControl
                      label="Responsivo"
                      name="responsive"
                      options={['Sim', 'Não']}
                      value={settings.responsive ? 'Sim' : 'Não'}
                      onChange={(value) => updateSettings('responsive', value === 'Sim')}
                      layout="horizontal"
                    />
                  </div>

                  {/* Custom Instructions */}
                  <div className="mt-6">
                    <label className="block text-sm font-semibold text-gray-700 mb-3 font-body">
                      Instruções Personalizadas (Opcional)
                    </label>
                    <textarea
                      value={settings.customInstructions}
                      onChange={(e) => updateSettings('customInstructions', e.target.value)}
                      placeholder="Adicione instruções específicas para personalizar ainda mais a geração..."
                      rows={3}
                      className="w-full px-4 py-3 bg-white/40 backdrop-blur-sm border border-white/20 rounded-xl text-gray-800 placeholder-gray-600 focus:ring-1 focus:ring-gray-500 focus:border-transparent transition-all duration-200 resize-none font-body"
                    />
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="bg-white/60 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <label className="text-xl font-bold text-gray-800 font-serif">
                    Digite seu conteúdo jurídico
                  </label>
                  <div className="flex items-center space-x-2 text-sm text-gray-500 font-body">
                    <Info className="w-4 h-4" />
                    <span>Seja específico e detalhado para melhores resultados</span>
                  </div>
                </div>
                
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={template.placeholder}
                  rows={16}
                  className="w-full px-6 py-6 bg-white/40 backdrop-blur-sm border border-white/30 rounded-xl text-gray-800 placeholder-gray-600 leading-relaxed focus:ring-1 focus:ring-gray-500 focus:border-transparent transition-all duration-200 resize-none font-body"
                />
                
                <div className="mt-4 flex justify-between items-center text-sm text-gray-500 font-body">
                  <span>{input.length} caracteres</span>
                  <span>Recomendado: mínimo 200 caracteres para melhor qualidade</span>
                </div>
              </div>

              {/* Generate Button */}
              <div className="text-center">
                <button
                  type="submit"
                  disabled={isLoading || !input.trim() || !apiKey.trim()}
                  className="inline-flex items-center space-x-4 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-800 hover:to-gray-900 disabled:from-slate-400 disabled:to-slate-500 text-white font-bold px-12 py-5 rounded-2xl transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl font-serif"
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
