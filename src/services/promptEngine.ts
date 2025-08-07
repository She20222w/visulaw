import { GenerationContext, GenerationSettings, MasterPrompt, Template } from '../types';
import masterPrompts from '../prompts';

export class PromptEngine {
  // Sistema de cores estratégico por categoria
  private categoryColorSchemes: { [key: string]: { primary: string; secondary: string; accent: string; background: string; text: string; } } = {
    'strategic-litigation': {
      primary: 'blue-600',
      secondary: 'blue-100',
      accent: 'blue-800',
      background: 'blue-50',
      text: 'blue-900'
    },
    'contractual-business': {
      primary: 'green-600',
      secondary: 'green-100', 
      accent: 'green-800',
      background: 'green-50',
      text: 'green-900'
    },
    'family-succession': {
      primary: 'purple-600',
      secondary: 'purple-100',
      accent: 'purple-800', 
      background: 'purple-50',
      text: 'purple-900'
    },
    'client-management': {
      primary: 'orange-600',
      secondary: 'orange-100',
      accent: 'orange-800',
      background: 'orange-50',
      text: 'orange-900'
    }
  };

  // Mapeamento de diretrizes por estilo visual
  private styleGuidelines: Record<GenerationSettings['style'], string> = {
    professional: 'Use layout limpo e cores sóbrias. Tipografia séria (font-medium+), espaçamento equilibrado e ausência de elementos extravagantes.',
    modern: 'Use gradientes suaves, sombras sutis e tipografia contemporânea para transmitir inovação sem comprometer a formalidade.',
    minimalist: 'Remova distrações, use espaços em branco amplos, bordas finas, fontes leves e ícones apenas quando essencial.',
    detailed: 'Inclua labels explicativos, legendas completas e microcopy quando necessário para máxima compreensão.'
  };

  // Mapeamento de diretrizes por nível de complexidade
  private complexityGuidelines: Record<GenerationSettings['complexity'], string> = {
    simple: 'Priorize uma estrutura de informação enxuta (máx. 5 blocos principais) e linguagem direta.',
    detailed: 'Balanceie profundidade informativa com clareza visual. Utilize sub-blocos e legendas.',
    comprehensive: 'Inclua todas as camadas de informação relevantes, com resumo executivo no topo e detalhamento nas seções subsequentes.'
  };

  // Iconografia padronizada por tipo de elemento
  private standardIcons: { [key: string]: string } = {
    // Elementos jurídicos
    judicial: '⚖️',
    legal: '📋',
    contract: '📄',
    evidence: '🔍',
    
    // Comunicação
    email: '📧',
    phone: '📞',
    meeting: '🤝',
    notification: '📢',
    
    // Temporal
    calendar: '📅',
    clock: '⏰',
    timeline: '📊',
    deadline: '⚠️',
    
    // Financeiro
    money: '💰',
    payment: '💳',
    cost: '💸',
    value: '💎',
    
    // Pessoas
    person: '👤',
    family: '👨‍👩‍👧‍👦',
    witness: '👥',
    judge: '👨‍⚖️',
    
    // Documentos
    document: '📄',
    folder: '📁',
    report: '📊',
    chart: '📈',
    
    // Ações
    action: '🎯',
    strategy: '💡',
    warning: '⚠️',
    success: '✅',
    pending: '⏳',
    error: '❌'
  };

  private masterPrompts: Record<string, MasterPrompt> = masterPrompts;

  generatePrompt(context: GenerationContext): string {
    const { template, userInput, settings } = context;

    // Obter prompt-mestre: usa o ID do template como chave única e confiável.
    const promptKey = template.id;
    const masterPromptObject = this.masterPrompts[promptKey];
    if (!masterPromptObject) {
      throw new Error(`Prompt mestre para o template com chave '${promptKey}' não encontrado.`);
    }

    // Monta o prompt base a partir das partes estruturadas
    const basePrompt = `
      ${masterPromptObject.persona}
      ${masterPromptObject.visualLawGuidelines}
      ${masterPromptObject.specificLogic}
      ${masterPromptObject.customization}
      ${masterPromptObject.dataPlaceholder}
      ${masterPromptObject.outputInstructions}
    `;

    // Aprimora o prompt com configurações de estilo, complexidade, etc.
    const enhancedPrompt = this.enhancePromptWithSettings(basePrompt, settings, template);

    // Substitui o placeholder de dados pelo input do usuário
    const finalPrompt = enhancedPrompt.replace(/{{dadosDoUtilizador}}/g, userInput);

    return finalPrompt;
  }

  private enhancePromptWithSettings(
    basePrompt: string, 
    settings: GenerationSettings, 
    template: Template
  ): string {
    let enhancedPrompt = basePrompt;

    // Injetar diretrizes de tom profissional para contexto jurídico
    const toneSnippet = `
    // === TONE GUIDELINES ===
    // Adote um tom formal, conciso e profissional, apropriado para escritórios de advocacia de alto nível.
    // Evite linguagem coloquial, gírias ou humor. Mantenha precisão terminológica e clareza textual.
    `;
    enhancedPrompt = `${toneSnippet}\n${enhancedPrompt}`;

    // Incorporar diretrizes específicas de estilo visual
    if (settings.style && this.styleGuidelines[settings.style]) {
      enhancedPrompt = `// === STYLE: ${settings.style.toUpperCase()} ===\n${this.styleGuidelines[settings.style]}\n\n${enhancedPrompt}`;
    }

    // Incorporar diretrizes de complexidade
    if (settings.complexity && this.complexityGuidelines[settings.complexity]) {
      enhancedPrompt = `// === COMPLEXITY: ${settings.complexity.toUpperCase()} ===\n${this.complexityGuidelines[settings.complexity]}\n\n${enhancedPrompt}`;
    }

    // Ajustes de recursos opcionais
    if (settings.includeIcons === false) {
      enhancedPrompt = `// === ICONS DISABLED ===\nEvite o uso de iconografia; use apenas texto e cores.\n\n${enhancedPrompt}`;
    } else if (settings.includeIcons) {
      enhancedPrompt = `// === ICONS ENABLED ===\nIncorpore iconografia padronizada para reforçar a mensagem visual.\n\n${enhancedPrompt}`;
    }

    if (settings.includeLegend) {
      enhancedPrompt = `// === LEGEND REQUIRED ===\nInclua uma legenda clara explicando a codificação de cores, ícones e símbolos.\n\n${enhancedPrompt}`;
    }

    if (settings.responsive) {
      enhancedPrompt = `// === RESPONSIVE DESIGN ===\nGaranta que o layout se ajuste a dispositivos móveis e desktop sem perda de legibilidade.\n\n${enhancedPrompt}`;
    }

    // Imposição de idioma Português
    enhancedPrompt = `// === IDIOMA PT-BR ===\nUse exclusivamente o português brasileiro para todos os rótulos, textos e títulos.\n\n${enhancedPrompt}`;

    // Caso o usuário peça explicitamente outro idioma, ignore (orientação da startup: somente português).

    // Aplicar esquema de cores com precedência: usuário > categoria > padrão
    const applyColorScheme = (baseColor: string) => {
      if (!baseColor) return enhancedPrompt;
      
      const colorBase = baseColor === 'gray' ? 'slate' : baseColor;
      // Lista de prefixos Tailwind que podem conter cores
      const colorPrefixes = ['bg', 'text', 'border', 'from', 'to', 'via', 'ring', 'stroke', 'fill', 'accent', 'shadow'];
      // Regex que captura qualquer prefixo de cor existente (ex: bg-blue-500 -> bg)
      const colorRegex = new RegExp(`\\b(${colorPrefixes.join('|')})-(?:[a-z]+)-(?=\\d)`, 'g');
      
      // Substitui a cor mantendo o prefixo e o tom (número)
      return enhancedPrompt.replace(colorRegex, `$1-${colorBase}-`);
    };

    // 1. Aplicar esquema de cores do usuário se especificado
    if (settings.colorScheme) {
      enhancedPrompt = applyColorScheme(settings.colorScheme);
    } 
    // 2. Se não houver esquema definido pelo usuário, aplicar o da categoria
    else {
      const categoryColors = this.categoryColorSchemes[template.category];
      if (categoryColors) {
        const colorBase = categoryColors.primary.split('-')[0];
        enhancedPrompt = applyColorScheme(colorBase);
      }
    }

    // Adicionar instruções personalizadas se fornecidas
    if (settings.customInstructions) {
      const customSection = `
      
      INSTRUÇÕES PERSONALIZADAS DO USUÁRIO:
      ${settings.customInstructions}
      
      Aplique estas instruções personalizadas mantendo sempre o profissionalismo e a estrutura base do template.
      `;
      
      enhancedPrompt = enhancedPrompt.replace(
        '// 4. PERSONALIZAÇÃO',
        `// 4. PERSONALIZAÇÃO${customSection}`
      );
    }

    // Ajustar para formato de saída específico
    if (settings.outputFormat === 'presentation') {
      enhancedPrompt += '\n\nOTIMIZAÇÃO PARA APRESENTAÇÃO: Use fontes maiores (text-lg como base), contraste alto, elementos visuais destacados.';
    } else if (settings.outputFormat === 'print') {
      enhancedPrompt += '\n\nOTIMIZAÇÃO PARA IMPRESSÃO: Use cores suaves, economia de tinta, elementos bem definidos para impressão.';
    }

    return enhancedPrompt;
  }



  // Método para obter ícone padrão por contexto
  getStandardIcon(context: string): string {
    return this.standardIcons[context] || '📄';
  }

  // Método para obter cores da categoria
  getCategoryColors(category: string) {
    return this.categoryColorSchemes[category] || this.categoryColorSchemes['strategic-litigation'];
  }
}
