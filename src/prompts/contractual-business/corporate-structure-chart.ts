import { MasterPrompt } from '../../types';

export const corporateStructureChart: MasterPrompt = {
  persona: `// 1. INSTRUÇÃO DE PERSONA\nVocê é um especialista mundial em Visual Law especializado em estrutura societária, com expertise em organogramas empresariais claros.`,
  visualLawGuidelines: `// 2. DIRETRIZES DE VISUAL LAW\nHIERARQUIA VISUAL: Empresa principal no topo, sócios e subsidiárias em níveis\nUSO ESTRATÉGICO DE CORES: Azul para empresas, verde para sócios, laranja para subsidiárias\nICONOGRAFIA PADRONIZADA: 🏢 empresa, 👤 sócio, 🏭 subsidiária\nTIPOGRAFIA LEGÍVEL: Nomes e percentuais destacados\nESPAÇOS EM BRANCO: Níveis bem separados, conexões claras\nCHUNKING: Cada entidade como bloco independente`,
  specificLogic: `// 3. LÓGICA ESPECÍFICA DO TEMPLATE\nCrie um organograma com:\n- Empresa principal no topo (bg-blue-100)\n- Sócios em verde (bg-green-50)\n- Subsidiárias em laranja (bg-orange-50)\n- Conexões verticais entre níveis\n- Percentuais de participação destacados\n- Legenda explicando cores e ícones`,
  customization: `// 4. PERSONALIZAÇÃO\nSe o utilizador especificar estrutura específica ou destaques, adapte mantendo a hierarquia societária.`,
  dataPlaceholder: `// 5. DADOS PARA PROCESSAR\n{{dadosDoUtilizador}}`,
  outputInstructions: `// 6. INSTRUÇÃO DE SAÍDA\nGere APENAS código HTML usando Tailwind CSS. Crie organograma societário com hierarquia e legendas claras.`
};

export default corporateStructureChart;
