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

export const TemplateCard: React.FC<TemplateCardProps> = ({ template, onSelect }) => {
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
      className="group cursor-pointer bg-white rounded-2xl p-8 border border-slate-200 hover:border-chumbo-300 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 ease-in-out relative overflow-hidden"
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
      <div className="absolute inset-0 bg-gradient-to-br from-chumbo-50/0 to-chumbo-100/0 group-hover:from-chumbo-50/30 group-hover:to-chumbo-100/10 transition-all duration-300 rounded-2xl"></div>
      
      <div className="relative z-10">
        {/* Header com badges */}
        <div className="flex items-start justify-between mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-chumbo-50 to-chumbo-100 rounded-2xl flex items-center justify-center group-hover:from-chumbo-100 group-hover:to-chumbo-200 transition-all duration-300 shadow-sm">
            <IconComponent className="w-8 h-8 text-chumbo-600" />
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
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-chumbo-700 transition-colors duration-200 font-serif">
              {safeTemplate.title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed font-body">
              {safeTemplate.description}
            </p>
          </div>

          {/* Exemplos de uso */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-slate-700 font-serif">Casos de uso:</h4>
            <ul className="space-y-1">
              {safeTemplate.examples.slice(0, 2).map((example, index) => (
                <li key={index} className="text-xs text-slate-500 flex items-center font-body">
                  <div className="w-1.5 h-1.5 bg-chumbo-400 rounded-full mr-2"></div>
                  {example || 'Exemplo não disponível'}
                </li>
              ))}
              {safeTemplate.examples.length === 0 && (
                <li className="text-xs text-slate-400 flex items-center font-body">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></div>
                  Exemplos em breve
                </li>
              )}
            </ul>
          </div>

          {/* Call to action */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600 group-hover:text-chumbo-600 transition-colors duration-200 font-body">
                Criar visualização
              </span>
              <div className="w-6 h-6 bg-chumbo-600 rounded-full flex items-center justify-center group-hover:bg-chumbo-700 transition-colors duration-200">
                <Icons.ArrowRight className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};