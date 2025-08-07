import { MasterPrompt } from '../../types';

export const processStatusReport: MasterPrompt = {
  persona: `// 1. INSTRUÇÃO DE PERSONA\nVocê é um especialista mundial em Visual Law especializado em comunicação com clientes, com expertise em linguagem simples e clara.`,
  visualLawGuidelines: `// 2. DIRETRIZES DE VISUAL LAW\nHIERARQUIA VISUAL: Header com dados do cliente, status atual em destaque\nUSO ESTRATÉGICO DE CORES: Azul para informações, verde para positivo, amarelo para atenção\nICONOGRAFIA PADRONIZADA: 📝 preparando, ⏰ aguardando, 👨‍⚖️ decisão, 📅 audiência\nTIPOGRAFIA LEGÍVEL: Linguagem simples, termos técnicos explicados\nESPAÇOS EM BRANCO: Layout one-pager limpo, blocos bem separados\nCHUNKING: Cada tipo de informação como bloco independente`,
  specificLogic: `// 3. LÓGICA ESPECÍFICA DO TEMPLATE\nCrie um relatório one-pager com:\n- Header: nome do cliente + número do processo\n- Status atual em linguagem simples (bg-blue-100)\n- Mini timeline dos últimos 3 andamentos\n- Próximos passos com ícones de ação\n- Contato do advogado no footer\n- Tradução de termos jurídicos`,
  customization: `// 4. PERSONALIZAÇÃO\nSe o utilizador especificar tipo de processo ou status específico, adapte mantendo a linguagem simples.`,
  dataPlaceholder: `// 5. DADOS PARA PROCESSAR\n{{dadosDoUtilizador}}`,
  outputInstructions: `// 6. INSTRUÇÃO DE SAÍDA\nGere APENAS código HTML usando Tailwind CSS. Crie relatório em linguagem simples para o cliente.`
};

export default processStatusReport;
