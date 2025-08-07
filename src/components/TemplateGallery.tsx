import React, { useState, useEffect } from 'react';
import { Scale, Filter, Search, View, EyeOff, Columns } from 'lucide-react';
import { TemplateCard } from './TemplateCard';
import { templates } from '../data/templates';
import { Template } from '../types';
import { CategoryNames } from '../types';

interface TemplateGalleryProps {
  onSelectTemplate: (template: Template) => void;
  isVisible: boolean;
}

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({ onSelectTemplate, isVisible }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedComplexity, setSelectedComplexity] = useState<string>('all');
  const [layout, setLayout] = useState<'comfortable' | 'compact'>('comfortable');
  const [columns, setColumns] = useState(4);

  useEffect(() => {
    const getInitialColumns = () => {
      if (window.innerWidth >= 768) {
        return 3;
      }
      return 1;
    };
    setColumns(getInitialColumns());
  }, []);

  const categories = [
    { id: 'all', name: 'Todos', count: templates.length },
    { id: 'strategic-litigation', name: CategoryNames['strategic-litigation'], count: templates.filter(t => t.category === 'strategic-litigation').length },
    { id: 'contractual-business', name: CategoryNames['contractual-business'], count: templates.filter(t => t.category === 'contractual-business').length },
    { id: 'family-succession', name: CategoryNames['family-succession'], count: templates.filter(t => t.category === 'family-succession').length },
    { id: 'client-management', name: CategoryNames['client-management'], count: templates.filter(t => t.category === 'client-management').length },
  ];

  const complexityLevels = [
    { id: 'all', name: 'Todos os Níveis' },
    { id: 'basic', name: 'Básico' },
    { id: 'intermediate', name: 'Intermediário' },
    { id: 'advanced', name: 'Avançado' },
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesComplexity = selectedComplexity === 'all' || template.complexity === selectedComplexity;
    
    return matchesSearch && matchesCategory && matchesComplexity;
  });


  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 transition-all duration-500 ease-in-out ${
      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full pointer-events-none absolute inset-0'
    }`}>
      <div className="flex flex-col min-h-screen">
        {/* Header aprimorado */}
        <div className="bg-white/50 backdrop-blur-lg border-b border-white/20 sticky top-0 z-10">
          <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-r from-gray-600 to-gray-700 rounded-xl p-2 shadow-md">
                  <Scale className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    VisuLaw AI Pro
                  </h1>
                  <p className="text-xs text-gray-600">Crie visualizações jurídicas com IA</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-700 font-semibold">{templates.length} templates</span>
                  <span className="text-sm text-gray-700">4 categorias</span>
                  <span className="text-sm text-gray-700">ZERO SCORING</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Desenvolvido por Prados e Silva Advocacia Especializada
                </p>
              </div>
            </div>

            {/* Filtros e busca */}
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mt-4">
              {/* Busca */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar templates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white/40 backdrop-blur-sm border border-white/30 rounded-xl focus:ring-1 focus:ring-gray-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-600"
                />
              </div>

              {/* Filtros */}
              <div className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <Columns className="w-5 h-5 text-gray-600" />
                  <input
                    type="range"
                    min="1"
                    max="4"
                    value={columns}
                    onChange={(e) => setColumns(Number(e.target.value))}
                    className="w-24"
                  />
                  <span className="text-gray-600">{columns}</span>
                </div>
                <button
                  onClick={() => setLayout(layout === 'comfortable' ? 'compact' : 'comfortable')}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                >
                  {layout === 'comfortable' ? <EyeOff className="w-5 h-5" /> : <View className="w-5 h-5" />}
                  <span className="font-medium">{layout === 'comfortable' ? 'Compacto' : 'Confortável'}</span>
                </button>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 bg-white/50 backdrop-blur-sm border border-white/30 rounded-xl focus:ring-1 focus:ring-gray-500 focus:border-transparent transition-all duration-200"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name} ({category.count})
                    </option>
                  ))}
                </select>

                <select
                  value={selectedComplexity}
                  onChange={(e) => setSelectedComplexity(e.target.value)}
                  className="px-3 py-2 bg-white/50 backdrop-blur-sm border border-white/30 rounded-xl focus:ring-1 focus:ring-gray-500 focus:border-transparent transition-all duration-200"
                >
                  {complexityLevels.map(level => (
                    <option key={level.id} value={level.id}>
                      {level.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Grid de templates */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="w-full mx-auto">
            {filteredTemplates.length === 0 ? (
              <div className="text-center py-16">
                <Filter className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Nenhum template encontrado</h3>
            <p className="text-gray-700">Tente ajustar os filtros ou termo de busca</p>
              </div>
            ) : (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
                style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
              >
                {filteredTemplates.map((template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    onSelect={onSelectTemplate}
                    layout={layout}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
