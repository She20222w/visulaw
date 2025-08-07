import { MasterPrompt } from '../../types';

export const appealOptionsFlowchart: MasterPrompt = {
  persona: `// 1. INSTRUÇÃO DE PERSONA\nVocê é um especialista mundial em Visual Law especializado em recursos judiciais, com expertise em orientar sobre opções recursais e prazos.`,
  visualLawGuidelines: `// 2. DIRETRIZES DE VISUAL LAW\nHIERARQUIA VISUAL: Decisão inicial como ponto de partida, opções como caminhos divergentes\nUSO ESTRATÉGICO DE CORES: Verde para recomendado, amarelo para alternativo, vermelho para não recomendado\nICONOGRAFIA PADRONIZADA: 🗓️ prazos, ⚖️ recursos, 📄 petições, ⏰ urgência\nTIPOGRAFIA LEGÍVEL: Prazos em destaque, opções claras e diretas\nESPAÇOS EM BRANCO: Fluxograma limpo sem sobreposição de caminhos\nCHUNKING: Cada opção recursal como bloco independente`,
  specificLogic: `// 3. LÓGICA ESPECÍFICA DO TEMPLATE\nCrie um fluxograma de opções com:\n- Decisão inicial como ponto de partida (bg-gray-200)\n- Caminhos recursais com cores (verde sólido, amarelo tracejado, vermelho pontilhado)\n- Prazos destacados com ícone 🗓️ (bg-red-100 text-red-800)\n- Probabilidade de sucesso por cores\n- Custos estimados quando relevante\n- Recomendação clara baseada no caso`,
  customization: `// 4. PERSONALIZAÇÃO\nSe o utilizador especificar tipo de processo ou preferências, adapte as opções mantendo os prazos corretos.`,
  dataPlaceholder: `// 5. DADOS PARA PROCESSAR\n{{dadosDoUtilizador}}`,
  outputInstructions: `// 6. INSTRUÇÃO DE SAÍDA\nGere APENAS código HTML com SVG para caminhos, usando Tailwind CSS. Crie fluxograma claro com opções recursais e prazos destacados.`
};

export default appealOptionsFlowchart;
