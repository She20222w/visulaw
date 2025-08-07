import React from 'react';
import * as Icons from 'lucide-react';
import { 
  Template, 
  getCategoryName, 
  getComplexityName, 
  getCategoryColors,
  isValidCategory,
  isValidComplexity 
} from '../types';

interface TemplateCardProps {
  template: Template;
  onSelect: (template: Template) => void;
  layout: 'comfortable' | 'compact';
}

// Mapeamento local de complexidade para cores com fallback
const complexityColors = {
  basic: 'bg-slate-100 text-slate-600',
  intermediate: 'bg-yellow-100 text-yellow-700',
  advanced: 'bg-red-100 text-red-700',
} as const;

// Função helper para obter cor da complexidade com fallback
function getComplexityColors(complexity: string): string {
  if (isValidComplexity(complexity)) {
    return complexityColors[complexity];
  }
  return 'bg-gray-100 text-gray-600'; // Fallback seguro
}

export const TemplateCard: React.FC<TemplateCardProps> = ({ template, onSelect, layout }) => {
  // Validação defensiva do ícone
  const IconComponent = React.useMemo(() => {
    try {
      const icon = Icons[template.icon as keyof typeof Icons] as React.ComponentType<Icons.LucideProps>;
      return icon || Icons.FileText; // Fallback para FileText se o ícone não existir
    } catch (error) {
      console.warn(`Ícone não encontrado: ${template.icon}, usando FileText como fallback`, error);
      return Icons.FileText;
    }
  }, [template.icon]);

  // Validação defensiva dos dados do template
  const safeTemplate = React.useMemo(() => ({
    ...template,
    title: template.title || 'Template sem título',
    description: template.description || 'Descrição não disponível',
    examples: Array.isArray(template.examples) ? template.examples : [],
    category: isValidCategory(template.category) ? template.category : 'strategic-litigation',
    complexity: isValidComplexity(template.complexity) ? template.complexity : 'basic'
  }), [template]);

  const handleClick = React.useCallback(() => {
    try {
      onSelect(safeTemplate);
    } catch (error) {
      console.error('Erro ao selecionar template:', error);
    }
  }, [onSelect, safeTemplate]);

  return (
    <div
      onClick={handleClick}
      className={`group cursor-pointer bg-vidro backdrop-blur-lg rounded-2xl ${
        layout === 'comfortable' ? 'p-6 sm:p-8' : 'p-4 sm:p-6'
      } border border-white/20 hover:border-white/40 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 ease-in-out relative overflow-hidden min-w-[300px]`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/0 to-gray-50/5 group-hover:from-gray-50/10 group-hover:to-gray-50/15 transition-all duration-200 rounded-2xl"></div>
      
      <div className="relative z-10">
        {/* Header com badges */}
        <div className="flex items-start justify-between mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center group-hover:from-gray-200 group-hover:to-gray-300 transition-all duration-200 shadow-sm">
            <IconComponent className="w-7 h-7 text-gray-600" />
          </div>
          <div className="flex flex-col gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColors(safeTemplate.category)}`}>
              {getCategoryName(safeTemplate.category)}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getComplexityColors(safeTemplate.complexity)}`}>
              {getComplexityName(safeTemplate.complexity)}
            </span>
          </div>
        </div>

        {/* Conteúdo principal */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-gray-800 transition-colors duration-200 font-serif">
              {safeTemplate.title}
            </h3>
            <p className="text-gray-800 text-sm leading-relaxed font-body">
              {safeTemplate.description}
            </p>
          </div>

          {/* Exemplos de uso */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-gray-800 font-serif">Casos de uso:</h4>
            <ul className="space-y-1">
              {safeTemplate.examples.slice(0, 2).map((example, index) => (
            <li key={index} className="text-xs text-gray-700 flex items-center font-body">
              <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mr-2"></div>
                  {example || 'Exemplo não disponível'}
                </li>
              ))}
              {safeTemplate.examples.length === 0 && (
            <li className="text-xs text-gray-600 flex items-center font-body">
              <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mr-2"></div>
                  Exemplos em breve
                </li>
              )}
            </ul>
          </div>

          {/* Call to action */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-800 group-hover:text-gray-900 transition-colors duration-200 font-body">
                Criar visualização
              </span>
              <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center group-hover:bg-gray-700 transition-colors duration-200">
                <Icons.ArrowRight className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
