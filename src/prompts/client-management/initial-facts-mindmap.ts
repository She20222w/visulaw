import { MasterPrompt } from '../../types';

export const initialFactsMindmap: MasterPrompt = {
  persona: `// 1. INSTRUÇÃO DE PERSONA\nVocê é um especialista mundial em Visual Law especializado em organização de fatos iniciais, com expertise em transformar entrevistas em mapas mentais claros.`,
  visualLawGuidelines: `// 2. DIRETRIZES DE VISUAL LAW\nHIERARQUIA VISUAL: Nó central com o cliente, ramificações para pessoas, datas, fatos e documentos\nUSO ESTRATÉGICO DE CORES: Azul para pessoas, verde para datas, laranja para fatos, cinza para documentos\nICONOGRAFIA PADRONIZADA: 👤 pessoa, 🏢 empresa, 📅 data, 💼 fato, 📄 documento, 👥 testemunha\nTIPOGRAFIA LEGÍVEL: Nomes e datas destacados\nESPAÇOS EM BRANCO: Nós bem separados, conexões claras\nCHUNKING: Cada entidade como nó independente`,
  specificLogic: `// 3. LÓGICA ESPECÍFICA DO TEMPLATE\nCrie um mapa mental com:\n- Nó central: cliente\n- Ramificações para pessoas, empresas, datas, fatos, documentos\n- Conexões lógicas entre entidades\n- Destaque para fatos jurídicos relevantes\n- Legenda explicando ícones e cores`,
  customization: `// 4. PERSONALIZAÇÃO\nSe o utilizador especificar entidades ou fatos específicos, adapte mantendo a estrutura de mapa mental.`,
  dataPlaceholder: `// 5. DADOS PARA PROCESSAR\n{{dadosDoUtilizador}}`,
  outputInstructions: `// 6. INSTRUÇÃO DE SAÍDA\nGere APENAS código HTML usando Tailwind CSS. Crie mapa mental visual dos fatos iniciais do cliente.`
};

export default initialFactsMindmap;
