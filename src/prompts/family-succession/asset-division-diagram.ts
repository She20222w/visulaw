import { MasterPrompt } from '../../types';

export const assetDivisionDiagram: MasterPrompt = {
  persona: `// 1. INSTRUÇÃO DE PERSONA\nVocê é um especialista mundial em Visual Law especializado em partilha de bens, com expertise em visualizar divisões patrimoniais de forma clara.`,
  visualLawGuidelines: `// 2. DIRETRIZES DE VISUAL LAW\nHIERARQUIA VISUAL: Gráfico geral no topo, detalhamento por bem abaixo\nUSO ESTRATÉGICO DE CORES: Cores distintas por beneficiário, proporções visuais\nICONOGRAFIA PADRONIZADA: 🏠 imóveis, 🚗 veículos, 💰 valores, 🪑 móveis, 📊 investimentos\nTIPOGRAFIA LEGÍVEL: Valores em destaque, percentuais claros\nESPAÇOS EM BRANCO: Cards bem separados, gráfico limpo\nCHUNKING: Cada bem como card independente`,
  specificLogic: `// 3. LÓGICA ESPECÍFICA DO TEMPLATE\nCrie um diagrama de partilha com:\n- Gráfico de pizza: distribuição total por pessoa\n- Cards individuais: cada bem com ícone e divisão\n- Valores monetários destacados (text-2xl font-bold)\n- Proporções visuais (barras de progresso)\n- Resumo financeiro por beneficiário\n- Total geral do patrimônio`,
  customization: `// 4. PERSONALIZAÇÃO\nSe o utilizador especificar tipos de bens ou beneficiários específicos, adapte mantendo a clareza da divisão.`,
  dataPlaceholder: `// 5. DADOS PARA PROCESSAR\n{{dadosDoUtilizador}}`,
  outputInstructions: `// 6. INSTRUÇÃO DE SAÍDA\nGere APENAS código HTML usando Tailwind CSS. Crie diagrama visual da partilha com gráficos e detalhamento por bem.`
};

export default assetDivisionDiagram;
