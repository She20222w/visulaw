export interface Template {
  id: string;
  title: string;
  description: string;
  icon: string;
  placeholder: string;
  prompt: string;
  category: 'strategic-litigation' | 'contractual-business' | 'family-succession' | 'client-management';
  complexity: 'basic' | 'intermediate' | 'advanced';
  examples: string[];
  outputType: 'timeline' | 'comparison' | 'mindmap' | 'flowchart' | 'matrix' | 'dashboard' | 'checklist' | 'diagram' | 'diff' | 'swimlane' | 'chart' | 'report';
  requiredFields: string[];
  validationRules: string[];
}

export interface AppState {
  currentView: 'templates' | 'input' | 'result';
  selectedTemplate: Template | null;
  userInput: string;
  apiKey: string;
  model: string;
  isLoading: boolean;
  generatedHTML: string;
  error: string | null;
  generationSettings: GenerationSettings;
}

export interface GenerationSettings {
  style: 'professional' | 'modern' | 'minimalist' | 'detailed';
  colorScheme: 'chumbo' | 'blue' | 'gray' | 'green' | 'purple' | 'red' | 'orange';
  complexity: 'simple' | 'detailed' | 'comprehensive';
  includeIcons: boolean;
  includeLegend: boolean;
  responsive: boolean;
  language: 'pt-BR' | 'en-US';
  outputFormat: 'standard' | 'presentation' | 'print';
  customInstructions: string;
}

export interface PromptTemplate {
  base: string;
  styleModifiers: Record<string, string>;
  complexityModifiers: Record<string, string>;
  examples: string[];
  validation: string[];
}

export interface Metadata {
  inputLength: number;
  complexity: number;
  entities: string[];
  dates: string[];
  values: string[];
  keywords: string[];
}

export interface TimelineEvent {
  date: string | null;
  description: string;
  category: string;
}

export interface StructuredTimeline {
  events: TimelineEvent[];
}

export interface StructuredTable {
  rows: string[][];
}

export interface StructuredFlowchartStep {
  text: string;
  type: 'start' | 'end' | 'decision' | 'process';
}

export interface StructuredFlowchart {
  steps: StructuredFlowchartStep[];
}

export interface StructuredRaw {
  raw: string;
}

export type StructuredContent = StructuredTimeline | StructuredTable | StructuredFlowchart | StructuredRaw;

export interface PreprocessedInput {
  original: string;
  metadata: Metadata;
  structured: StructuredContent;
  enhanced: string;
}

export interface GenerationContext {
  template: Template;
  userInput: string;
  settings: GenerationSettings;
  preprocessedData?: PreprocessedInput;
  metadata?: Metadata;
}

// Novos tipos para estrutura de prompt-mestre
export interface MasterPrompt {
  persona: string;
  visualLawGuidelines: string;
  specificLogic: string;
  customization: string;
  dataPlaceholder: string;
  outputInstructions: string;
}

// Mapeamento de categorias - GARANTINDO que todas as categorias existam
export const CategoryNames = {
  'strategic-litigation': 'Contencioso Estratégico',
  'contractual-business': 'Contratual e Negocial',
  'family-succession': 'Família e Sucessões',
  'client-management': 'Comunicação e Gestão'
} as const;

// Mapeamento de complexidade - GARANTINDO que todas as complexidades existam
export const ComplexityNames = {
  'basic': 'Básico',
  'intermediate': 'Intermediário',
  'advanced': 'Avançado'
} as const;

// Cores por categoria - GARANTINDO que todas as categorias tenham cores
export const CategoryColors = {
  'strategic-litigation': 'bg-chumbo-50 text-chumbo-700 border-chumbo-200',
  'contractual-business': 'bg-green-50 text-green-700 border-green-200',
  'family-succession': 'bg-purple-50 text-purple-700 border-purple-200',
  'client-management': 'bg-orange-50 text-orange-700 border-orange-200'
} as const;

// Tipos auxiliares para garantir type safety
export type TemplateCategory = keyof typeof CategoryNames;
export type TemplateComplexity = keyof typeof ComplexityNames;

// Função helper para validar se uma categoria existe
export function isValidCategory(category: string): category is TemplateCategory {
  return category in CategoryNames;
}

// Função helper para validar se uma complexidade existe
export function isValidComplexity(complexity: string): complexity is TemplateComplexity {
  return complexity in ComplexityNames;
}

// Função helper para obter nome da categoria com fallback
export function getCategoryName(category: string): string {
  if (isValidCategory(category)) {
    return CategoryNames[category];
  }
  return 'Categoria Desconhecida';
}

// Função helper para obter nome da complexidade com fallback
export function getComplexityName(complexity: string): string {
  if (isValidComplexity(complexity)) {
    return ComplexityNames[complexity];
  }
  return 'Complexidade Desconhecida';
}

// Função helper para obter cores da categoria com fallback
export function getCategoryColors(category: string): string {
  if (isValidCategory(category)) {
    return CategoryColors[category];
  }
  return 'bg-gray-50 text-gray-700 border-gray-200'; // Fallback seguro
}