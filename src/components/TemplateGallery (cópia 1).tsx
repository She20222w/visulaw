import React, { useState, useMemo } from 'react';
import { Scale, Filter, Search } from 'lucide-react';
import { TemplateCard } from './TemplateCard';
import { templates } from '../data/templates';
import { Template, getCategoryName } from '../types';

interface TemplateGalleryProps {
  onSelectTemplate: (template: Template) => void;
  isVisible: boolean;
}

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({ onSelectTemplate, isVisible }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedComplexity, setSelectedComplexity] = useState<string>('all');

  // Memoizar categorias para evitar recálculos desnecessários
  const categories = useMemo(() => {
    const validTemplates = Array.isArray(templates) ? templates : [];
    
    return [
      { id: 'all', name: 'Todos', count: validTemplates.length },
      { 
        id: 'strategic-litigation', 
        name: getCategoryName('strategic-litigation'), 
        count: validTemplates.filter(t => t?.category === 'strategic-litigation').length 
      },
      { 
        id: 'contractual-business', 
        name: getCategoryName('contractual-business'), 
        count: validTemplates.filter(t => t?.category === 'contractual-business').length 
      },
      { 
        id: 'family-succession', 
        name: getCategoryName('family-succession'), 
        count: validTemplates.filter(t => t?.category === 'family-succession').length 
      },
      { 
        id: 'client-management', 
        name: getCategoryName('client-management'), 
        count: validTemplates.filter(t => t?.category === 'client-management').length 
      },
    ];
  }, []);

  const complexityLevels = useMemo(() => [
    { id: 'all', name: 'Todos os Níveis' },
    { id: 'basic', name: 'Básico' },
    { id: 'intermediate', name: 'Intermediário' },
    { id: 'advanced', name: 'Avançado' },
  ], []);

  // Filtrar templates com validação defensiva
  const filteredTemplates = useMemo(() => {
    const validTemplates = Array.isArray(templates) ? templates : [];
    
    return validTemplates.filter(template => {
      // Validação defensiva do template
      if (!template || typeof template !== 'object') {
        console.warn('Template inválido encontrado:', template);
        return false;
      }

      const title = template.title || '';
      const description = template.description || '';
      const category = template.category || '';
      const complexity = template.complexity || '';

      const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || category === selectedCategory;
      const matchesComplexity = selectedComplexity === 'all' || complexity === selectedComplexity;
      
      return matchesSearch && matchesCategory && matchesComplexity;
    });
  }, [searchTerm, selectedCategory, selectedComplexity]);

  // Handler seguro para seleção de template
  const handleSelectTemplate = React.useCallback((template: Template) => {
    try {
      if (template && typeof template === 'object' && template.id) {
        onSelectTemplate(template);
      } else {
        console.error('Template inválido selecionado:', template);
      }
    } catch (error) {
      console.error('Erro ao selecionar template:', error);
    }
  }, [onSelectTemplate]);

  return (
    <div className={`min-h-full bg-gradient-to-br from-slate-50 to-slate-100 transition-all duration-500 ease-in-out ${
      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full pointer-events-none absolute inset-0'
    }`}>
      <div className="flex flex-col min-h-full">
        {/* Header aprimorado */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/50">
          <div className="max-w-7xl mx-auto px-8 py-8">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-gradient-to-r from-chumbo-600 to-chumbo-700 rounded-2xl p-4 shadow-lg">
                  <Scale className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-4 font-serif">
                VisuLaw AI Pro
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-body">
                Plataforma avançada para criação de visualizações jurídicas profissionais com IA de última geração
              </p>
              <div className="mt-4 text-sm text-slate-500 font-body">
                <span className="font-semibold">{filteredTemplates.length} templates profissionais</span> • 
                <span className="ml-2">4 categorias especializadas</span> • 
                
              </div>
            </div>

            {/* Filtros e busca */}
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              {/* Busca */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar templates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value || '')}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all duration-200 font-body"
                />
              </div>

              {/* Filtros */}
              <div className="flex gap-4">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value || 'all')}
                  className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all duration-200 font-body"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name} ({category.count})
                    </option>
                  ))}
                </select>

                <select
                  value={selectedComplexity}
                  onChange={(e) => setSelectedComplexity(e.target.value || 'all')}
                  className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all duration-200 font-body"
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
        <div className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {filteredTemplates.length === 0 ? (
              <div className="text-center py-16">
                <Filter className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-600 mb-2 font-serif">Nenhum template encontrado</h3>
                <p className="text-slate-500 font-body">Tente ajustar os filtros ou termo de busca</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredTemplates.map((template) => (
                  <TemplateCard
                    key={template.id || `template-${Math.random()}`}
                    template={template}
                    onSelect={handleSelectTemplate}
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