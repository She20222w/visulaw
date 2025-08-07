import { MasterPrompt } from '../../types';

export const familyProcessTimeline: MasterPrompt = {
  persona: `// 1. INSTRUÇÃO DE PERSONA\nVocê é um especialista mundial em Visual Law especializado em processos de família, com expertise em timelines processuais claras.`,
  visualLawGuidelines: `// 2. DIRETRIZES DE VISUAL LAW\nHIERARQUIA VISUAL: Timeline horizontal com fases bem definidas\nUSO ESTRATÉGICO DE CORES: Verde para concluído, azul para atual, cinza para futuro\nICONOGRAFIA PADRONIZADA: ✅ concluído, 🔄 em andamento, ⏳ futuro, 📅 prazos\nTIPOGRAFIA LEGÍVEL: Fases claras, estimativas de tempo\nESPAÇOS EM BRANCO: Timeline limpa, fases bem separadas\nCHUNKING: Cada fase como bloco independente`,
  specificLogic: `// 3. LÓGICA ESPECÍFICA DO TEMPLATE\nCrie uma timeline processual com:\n- Fases padrão por tipo de processo\n- Status visual: ✅ concluído (verde), 🔄 atual (azul), ⏳ futuro (cinza)\n- Estimativas de prazo realistas\n- Marcos importantes destacados\n- Próximos passos evidenciados\n- Barra de progresso geral`,
  customization: `// 4. PERSONALIZAÇÃO\nSe o utilizador especificar tipo de processo ou fase atual, adapte mantendo as fases padrão corretas.`,
  dataPlaceholder: `// 5. DADOS PARA PROCESSAR\n{{dadosDoUtilizador}}`,
  outputInstructions: `// 6. INSTRUÇÃO DE SAÍDA\nGere APENAS código HTML usando Tailwind CSS. Crie timeline horizontal do processo com fase atual destacada.`
};

export default familyProcessTimeline;
