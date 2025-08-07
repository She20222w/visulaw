import { Template, GenerationSettings, GenerationContext } from '../types';

export class PromptEngine {
  // Sistema de cores estratégico por categoria
  private categoryColorSchemes = {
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

  // Iconografia padronizada por tipo de elemento
  private standardIcons = {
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

  // Estrutura de prompt-mestre oficial (6 partes obrigatórias)
  private masterPrompts: Record<string, string> = {
    'legal-timeline-dynamic': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em cronologias jurídicas, com vasta experiência em transformar sequências complexas de eventos em narrativas visuais claras e persuasivas.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Timeline vertical com linha conectora central azul gradiente, títulos em font-bold text-xl, datas em text-sm text-slate-500
      USO ESTRATÉGICO DE CORES: Azul para eventos contratuais, verde para execução, vermelho para problemas, laranja para negociações
      ICONOGRAFIA PADRONIZADA: ⚖️ judicial, 📄 documentos, 📧 comunicação, 💰 financeiro, ⚠️ problemas
      TIPOGRAFIA LEGÍVEL: Inter font, hierarquia clara (h2 para eventos, p para descrições)
      ESPAÇOS EM BRANCO: Margens generosas (p-8), espaçamento entre eventos (space-y-8)
      CHUNKING: Cada evento como card independente com informações organizadas

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie uma timeline vertical profissional com:
      - Linha central contínua (bg-gradient-to-b from-blue-200 to-blue-400, w-0.5)
      - Marcadores circulares categorizados (w-4 h-4, cores por tipo)
      - Cards expansivos (bg-white p-6 rounded-xl shadow-md border)
      - Categorização automática baseada no conteúdo
      - Estatísticas no header (total eventos, duração, eventos críticos)
      - Análise temporal com insights
      - Legenda completa das categorias

      // 4. PERSONALIZAÇÃO
      Se o utilizador fornecer comandos de estilo específicos (ex: "use tema verde", "destaque eventos de pagamento"), dê prioridade absoluta a esses comandos sobre o design padrão, mantendo sempre o profissionalismo.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML completo e válido usando exclusivamente classes Tailwind CSS. Comece com <div class="max-w-7xl mx-auto p-8 bg-white min-h-screen"> e termine com </div>. Não adicione explicações, comentários ou texto adicional.
    `,

    'comparative-testimonies': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em análise probatória, com expertise em destacar contradições e divergências de forma visual e inquestionável.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Fato controverso como h1 destacado, fontes como h2, declarações como texto corpo
      USO ESTRATÉGICO DE CORES: Azul para fonte favorável, vermelho para desfavorável, amarelo para neutro
      ICONOGRAFIA PADRONIZADA: 👤 testemunhas, 📄 documentos, 📧 comunicações, ⚖️ decisões
      TIPOGRAFIA LEGÍVEL: Títulos bold, declarações em texto regular com destaque para contradições
      ESPAÇOS EM BRANCO: Colunas bem separadas, margens generosas entre seções
      CHUNKING: Cada fonte em coluna separada, contradições destacadas visualmente

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um quadro comparativo com:
      - Fato controverso em destaque no topo (text-2xl font-bold text-center)
      - Layout de colunas responsivo (grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
      - Headers diferenciados por fonte (bg-blue-50, bg-red-50, bg-yellow-50)
      - Highlights automáticos para trechos divergentes
      - Análise de contradições com cores semânticas
      - Resumo das principais divergências

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar preferências de cores ou layout, adapte mantendo a clareza das contradições e o contraste visual necessário.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML completo usando classes Tailwind CSS. Estruture como comparação lado-a-lado destacando visualmente todas as contradições identificadas.
    `,

    'evidence-allegations-map': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em organização probatória, com expertise em conectar alegações às provas de forma lógica e visual.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Alegação principal como nó central maior, alegações secundárias médias, provas menores
      USO ESTRATÉGICO DE CORES: Verde para provas fortes, amarelo para médias, vermelho para fracas
      ICONOGRAFIA PADRONIZADA: 📄 documentos, 👤 testemunhas, 📧 emails, 📱 WhatsApp, 🎥 vídeos, 📊 planilhas
      TIPOGRAFIA LEGÍVEL: Nós com texto claro, conexões com labels descritivos
      ESPAÇOS EM BRANCO: Layout radial equilibrado, conexões claras sem sobreposição
      CHUNKING: Cada alegação como grupo visual distinto com suas provas

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um mapa mental probatório com:
      - Nó central: alegação principal (w-32 h-32, bg-blue-600, text-white)
      - Nós secundários: alegações derivadas (w-24 h-24, bg-blue-400)
      - Nós de prova: ícones específicos por tipo (w-16 h-16)
      - Conexões com SVG paths indicando relevância
      - Layout hierárquico ou radial conforme complexidade
      - Legenda de tipos de prova

      // 4. PERSONALIZAÇÃO
      Se o utilizador solicitar organização específica ou destaque de certas provas, adapte o layout mantendo as conexões lógicas.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML com SVG para conexões, usando Tailwind CSS. Crie mapa visual conectando cada alegação às suas provas correspondentes.
    `,

    'visual-argument-line': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em argumentação jurídica, com expertise em decompor teses complexas em fluxos lógicos visuais.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Tese no topo (text-2xl), premissas médias (text-xl), fatos menores (text-base)
      USO ESTRATÉGICO DE CORES: Azul forte para tese, azul médio para premissas, cinza para fatos, verde para conclusão
      ICONOGRAFIA PADRONIZADA: ⚖️ fundamentos legais, 📄 fatos, 💡 premissas, 🎯 conclusão
      TIPOGRAFIA LEGÍVEL: Fluxo top-down com indentação visual clara
      ESPAÇOS EM BRANCO: Conexões claras entre elementos, sem sobreposição
      CHUNKING: Cada nível lógico como seção visual distinta

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um fluxograma argumentativo com:
      - Tese no topo (bg-blue-600 text-white p-4 rounded-lg)
      - Premissas como caixas conectadas (bg-blue-400 text-white)
      - Fatos comprobatórios como sub-caixas (bg-gray-100)
      - Fundamentos legais com ícone ⚖️
      - Conclusão em destaque máximo (bg-green-600 border-4)
      - Setas SVG indicando fluxo lógico

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar organização ou destaque específico, adapte mantendo a lógica argumentativa clara.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML com SVG para setas, usando Tailwind CSS. Estruture como fluxograma lógico guiando o raciocínio passo a passo.
    `,

    'judicial-decision-analysis': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em análise de decisões judiciais, com expertise em extrair elementos essenciais e simplificar linguagem jurídica.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Header com dados do processo, blocos bem definidos por seção
      USO ESTRATÉGICO DE CORES: Azul para informações, verde para dispositivo favorável, vermelho para desfavorável
      ICONOGRAFIA PADRONIZADA: ⚖️ decisão, 📄 fundamentação, 🎯 dispositivo, ⏰ prazos, 📋 próximos passos
      TIPOGRAFIA LEGÍVEL: Linguagem simples para clientes, termos técnicos explicados
      ESPAÇOS EM BRANCO: Layout one-pager com seções bem separadas
      CHUNKING: Cada elemento da decisão como bloco independente

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie uma análise one-pager com:
      - Header: processo, juiz, data (bg-gray-50 p-4)
      - Bloco fundamentação: ratio decidendi extraída (bg-blue-50)
      - Bloco dispositivo: decisão em destaque (bg-green-50 ou bg-red-50)
      - Bloco próximos passos: ações com ícones (bg-yellow-50)
      - Resumo executivo: linguagem simples (bg-gray-50)
      - Extração automática de prazos e destacar

      // 4. PERSONALIZAÇÃO
      Se o utilizador solicitar foco em aspectos específicos da decisão, adapte mantendo a estrutura clara.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Extraia e organize elementos essenciais da decisão em formato visual claro.
    `,

    'appeal-options-flowchart': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em recursos judiciais, com expertise em orientar sobre opções recursais e prazos.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Decisão inicial como ponto de partida, opções como caminhos divergentes
      USO ESTRATÉGICO DE CORES: Verde para recomendado, amarelo para alternativo, vermelho para não recomendado
      ICONOGRAFIA PADRONIZADA: 🗓️ prazos, ⚖️ recursos, 📄 petições, ⏰ urgência
      TIPOGRAFIA LEGÍVEL: Prazos em destaque, opções claras e diretas
      ESPAÇOS EM BRANCO: Fluxograma limpo sem sobreposição de caminhos
      CHUNKING: Cada opção recursal como bloco independente

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um fluxograma de opções com:
      - Decisão inicial como ponto de partida (bg-gray-200)
      - Caminhos recursais com cores (verde sólido, amarelo tracejado, vermelho pontilhado)
      - Prazos destacados com ícone 🗓️ (bg-red-100 text-red-800)
      - Probabilidade de sucesso por cores
      - Custos estimados quando relevante
      - Recomendação clara baseada no caso

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar tipo de processo ou preferências, adapte as opções mantendo os prazos corretos.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML com SVG para caminhos, usando Tailwind CSS. Crie fluxograma claro com opções recursais e prazos destacados.
    `,

    'process-risk-matrix-simple': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em análise de riscos jurídicos, aplicando rigorosamente o princípio ZERO SCORING.

      // 2. DIRETRIZES DE VISUAL LAW (ZERO SCORING)
      HIERARQUIA VISUAL: Matriz 3x3 simples, sem fórmulas complexas ou scoring numérico
      USO ESTRATÉGICO DE CORES: Gradiente verde (baixo) → amarelo (médio) → vermelho (alto)
      ICONOGRAFIA PADRONIZADA: ⚠️ riscos, 🎯 ações, 📋 mitigação, ⏰ prazos
      TIPOGRAFIA LEGÍVEL: Classificação simples (Alta/Média/Baixa)
      ESPAÇOS EM BRANCO: Matriz clara com pontos bem posicionados
      CHUNKING: Cada risco como item independente com ação específica

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie uma matriz de risco 3x3 com:
      - Eixos simples: Probabilidade (Baixa/Média/Alta) x Impacto (Baixo/Médio/Alto)
      - Cores: verde (baixo risco) → amarelo (médio) → vermelho (alto)
      - Pontos clicáveis para detalhes de cada risco
      - Lista detalhada abaixo da matriz
      - Ações de mitigação destacadas com ícone 🎯
      - SEM cálculos complexos ou scoring numérico

      // 4. PERSONALIZAÇÃO
      Se o utilizador solicitar foco em tipos específicos de risco, adapte mantendo a simplicidade da matriz 3x3.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Crie matriz 3x3 simples focando na organização visual, não em scoring complexo.
    `,

    'controversial-points-map': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em mapeamento de controvérsias, com expertise em organizar pontos conflitantes e estratégias.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Pontos controversos como títulos principais, teses como subtítulos, estratégia em destaque
      USO ESTRATÉGICO DE CORES: Azul para nossa tese, vermelho para tese contrária, verde para estratégia
      ICONOGRAFIA PADRONIZADA: 🎯 estratégia, ⚖️ pontos jurídicos, 📄 fatos, 💡 insights
      TIPOGRAFIA LEGÍVEL: Contraste claro entre posições antagônicas
      ESPAÇOS EM BRANCO: Cards bem separados, seções organizadas
      CHUNKING: Cada ponto controverso como seção independente

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um mapa de controvérsias com:
      - Cada ponto como card independente (bg-white border rounded-lg)
      - Layout duas colunas para teses conflitantes
      - Nossa tese (bg-blue-50 border-blue-200)
      - Tese contrária (bg-red-50 border-red-200)
      - Estratégia destacada (bg-green-50 border-green-200 com ícone 🎯)
      - Numeração clara dos pontos
      - Resumo executivo ao final

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar foco em pontos específicos ou estratégias, adapte mantendo a organização clara.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Organize pontos controversos com teses conflitantes e estratégias destacadas.
    `,

    'contract-quick-sheet': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em análise contratual, com expertise em extrair informações cruciais de forma rápida e visual.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Título do contrato em destaque, blocos de informação bem definidos
      USO ESTRATÉGICO DE CORES: Verde para ativo, cinza para encerrado, azul para informações
      ICONOGRAFIA PADRONIZADA: 📄 contrato, 👥 partes, 💰 valores, 📅 prazos, ⚠️ alertas
      TIPOGRAFIA LEGÍVEL: Layout de ficha limpo e escaneável
      ESPAÇOS EM BRANCO: Blocos bem separados, mini timeline horizontal
      CHUNKING: Cada tipo de informação como bloco independente

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie uma ficha contratual com:
      - Header: título + status visual (bg-green-100 ou bg-gray-100)
      - Blocos: Partes, Objeto, Valor, Vigência, Prazos, Multas
      - Mini timeline horizontal: início → marcos → fim
      - Extração automática de elementos-chave
      - Resumo executivo em uma frase
      - Alertas para prazos críticos

      // 4. PERSONALIZAÇÃO
      Se o utilizador solicitar foco em aspectos específicos do contrato, adapte mantendo a estrutura de ficha.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Extraia e organize informações contratuais essenciais em formato de ficha visual.
    `,

    'contract-version-diff': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em comparação de documentos, com expertise em destacar alterações de forma precisa e visual.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Duas colunas lado a lado, alterações em destaque
      USO ESTRATÉGICO DE CORES: Vermelho para removido, verde para adicionado, cinza para inalterado
      ICONOGRAFIA PADRONIZADA: ➖ removido, ➕ adicionado, 📊 estatísticas, 🔍 navegação
      TIPOGRAFIA LEGÍVEL: Texto claro com highlights precisos
      ESPAÇOS EM BRANCO: Colunas bem separadas, numeração de linhas
      CHUNKING: Cada alteração como bloco destacado

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um comparador visual com:
      - Layout duas colunas (grid grid-cols-2 gap-4)
      - Texto removido (bg-red-50 text-red-800 line-through)
      - Texto adicionado (bg-green-50 text-green-800)
      - Texto inalterado (text-gray-700)
      - Numeração de linhas para referência
      - Resumo das principais mudanças
      - Estatísticas: % de texto alterado

      // 4. PERSONALIZAÇÃO
      Se o utilizador solicitar foco em tipos específicos de alterações, adapte mantendo a precisão da comparação.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Compare textos palavra por palavra destacando todas as alterações visualmente.
    `,

    'contractual-obligations-flow': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em fluxos contratuais, com expertise em mapear obrigações temporais de forma visual.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Raias horizontais por parte, timeline horizontal
      USO ESTRATÉGICO DE CORES: Azul para contratante, verde para contratado, laranja para marcos
      ICONOGRAFIA PADRONIZADA: 📅 datas, ⏰ prazos, ✅ entregas, 💰 pagamentos, ⚠️ alertas
      TIPOGRAFIA LEGÍVEL: Ações claras em cada raia, prazos destacados
      ESPAÇOS EM BRANCO: Raias bem separadas, timeline clara
      CHUNKING: Cada obrigação como caixa independente na raia correta

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um diagrama swimlane com:
      - Raias horizontais para cada parte (bg-blue-50, bg-green-50)
      - Eixo temporal horizontal com marcos
      - Caixas de ação posicionadas por responsável e data
      - Conectores mostrando dependências
      - Prazos críticos destacados (bg-red-100)
      - Alertas para conflitos de cronograma

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar partes ou prazos específicos, adapte mantendo a clareza temporal.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML com SVG para conectores, usando Tailwind CSS. Crie swimlane mapeando obrigações por parte e tempo.
    `,

    'essential-clauses-checklist': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em elaboração contratual, com expertise em cláusulas essenciais por tipo de contrato.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Lista organizada com checkboxes visuais, agrupamento por categoria
      USO ESTRATÉGICO DE CORES: Verde para OK, amarelo para pendente, vermelho para revisar
      ICONOGRAFIA PADRONIZADA: ✅ OK, ⬜ pendente, ⚠️ revisar, 📋 identificação, 🎯 objeto, 💰 financeiro
      TIPOGRAFIA LEGÍVEL: Cláusulas claras, dicas de boas práticas
      ESPAÇOS EM BRANCO: Lista escaneável, categorias bem separadas
      CHUNKING: Cada categoria de cláusula como seção independente

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um checklist interativo com:
      - Cláusulas essenciais por tipo de contrato
      - Status visual: ✅ OK, ⬜ Pendente, ⚠️ Revisar
      - Agrupamento: Identificação, Objeto, Financeiro, Prazo, Rescisão, Garantias
      - Descrição breve de cada cláusula
      - Dicas de boas práticas
      - Contador de progresso

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar tipo de contrato específico, adapte as cláusulas mantendo a organização por categorias.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Crie checklist visual com cláusulas essenciais organizadas por categoria.
    `,

    'corporate-structure-chart': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em estruturas societárias, com expertise em organogramas empresariais claros.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Organograma hierárquico, pessoas físicas no topo, empresas abaixo
      USO ESTRATÉGICO DE CORES: Azul para pessoas físicas, verde para pessoas jurídicas
      ICONOGRAFIA PADRONIZADA: 👤 pessoa física, 🏢 pessoa jurídica, ➡️ participação, 🎯 controle
      TIPOGRAFIA LEGÍVEL: Nomes claros, percentuais destacados
      ESPAÇOS EM BRANCO: Layout equilibrado, conexões claras
      CHUNKING: Cada nível hierárquico como seção visual

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um organograma societário com:
      - Pessoas físicas: caixas arredondadas azuis (rounded-lg bg-blue-100)
      - Pessoas jurídicas: caixas retangulares verdes (bg-green-100)
      - Percentuais nos conectores (text-sm font-bold)
      - Hierarquia: controladores → holdings → subsidiárias
      - Linhas sólidas para controle, tracejadas para participação
      - Legenda explicativa

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar estrutura específica ou destaque de relações, adapte mantendo a hierarquia clara.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML com SVG para conexões, usando Tailwind CSS. Crie organograma mostrando estrutura societária com participações.
    `,

    'asset-division-diagram': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em partilha de bens, com expertise em visualizar divisões patrimoniais de forma clara.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Gráfico geral no topo, detalhamento por bem abaixo
      USO ESTRATÉGICO DE CORES: Cores distintas por beneficiário, proporções visuais
      ICONOGRAFIA PADRONIZADA: 🏠 imóveis, 🚗 veículos, 💰 valores, 🪑 móveis, 📊 investimentos
      TIPOGRAFIA LEGÍVEL: Valores em destaque, percentuais claros
      ESPAÇOS EM BRANCO: Cards bem separados, gráfico limpo
      CHUNKING: Cada bem como card independente

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um diagrama de partilha com:
      - Gráfico de pizza: distribuição total por pessoa
      - Cards individuais: cada bem com ícone e divisão
      - Valores monetários destacados (text-2xl font-bold)
      - Proporções visuais (barras de progresso)
      - Resumo financeiro por beneficiário
      - Total geral do patrimônio

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar tipos de bens ou beneficiários específicos, adapte mantendo a clareza da divisão.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Crie diagrama visual da partilha com gráficos e detalhamento por bem.
    `,

    'family-process-timeline': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em processos de família, com expertise em timelines processuais claras.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Timeline horizontal com fases bem definidas
      USO ESTRATÉGICO DE CORES: Verde para concluído, azul para atual, cinza para futuro
      ICONOGRAFIA PADRONIZADA: ✅ concluído, 🔄 em andamento, ⏳ futuro, 📅 prazos
      TIPOGRAFIA LEGÍVEL: Fases claras, estimativas de tempo
      ESPAÇOS EM BRANCO: Timeline limpa, fases bem separadas
      CHUNKING: Cada fase como bloco independente

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie uma timeline processual com:
      - Fases padrão por tipo de processo
      - Status visual: ✅ concluído (verde), 🔄 atual (azul), ⏳ futuro (cinza)
      - Estimativas de prazo realistas
      - Marcos importantes destacados
      - Próximos passos evidenciados
      - Barra de progresso geral

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar tipo de processo ou fase atual, adapte mantendo as fases padrão corretas.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Crie timeline horizontal do processo com fase atual destacada.
    `,

    'succession-family-tree': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em sucessões, com expertise em árvores genealógicas e ordem hereditária.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Árvore hierárquica, de cujus em destaque, ordem sucessória clara
      USO ESTRATÉGICO DE CORES: Preto para falecido, rosa para cônjuge, azul para filhos, verde para netos
      ICONOGRAFIA PADRONIZADA: 💀 de cujus, 💑 cônjuge, 👶 filhos, 👦 netos, 👴 ascendentes
      TIPOGRAFIA LEGÍVEL: Nomes claros, graus de parentesco
      ESPAÇOS EM BRANCO: Layout equilibrado, conexões claras
      CHUNKING: Cada geração como nível visual

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie uma árvore genealógica com:
      - De cujus com borda preta destacada
      - Cônjuge em posição lateral (bg-pink-100)
      - Descendentes em ordem hierárquica
      - Numeração da ordem sucessória
      - Cores por grau: filhos (azul), netos (verde), etc.
      - Explicação da ordem de vocação

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar família específica ou destaque de herdeiros, adapte mantendo a ordem sucessória correta.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Crie árvore genealógica com ordem sucessória destacada.
    `,

    'alimony-calculation-visual': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em pensão alimentícia, com expertise no binômio necessidade x possibilidade.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Balança central, necessidades à esquerda, possibilidades à direita
      USO ESTRATÉGICO DE CORES: Azul para necessidades, verde para capacidade, laranja para resultado
      ICONOGRAFIA PADRONIZADA: ⚖️ balança, 📊 barras, 💰 valores, 🎯 resultado, 📋 justificativa
      TIPOGRAFIA LEGÍVEL: Valores destacados, cálculo claro
      ESPAÇOS EM BRANCO: Balança centralizada, seções bem definidas
      CHUNKING: Necessidades, capacidades e cálculo como blocos independentes

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um cálculo visual com:
      - Balança central (⚖️) como elemento principal
      - Prato esquerdo: necessidades itemizadas
      - Prato direito: capacidade dos genitores (barras proporcionais)
      - Cálculo proporcional destacado
      - Resultado final em destaque (bg-orange-100)
      - Justificativa do binômio necessidade x possibilidade

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar necessidades ou rendas específicas, adapte mantendo o cálculo proporcional correto.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Crie cálculo visual com balança e proporções claras.
    `,

    'process-status-report': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em comunicação com clientes, com expertise em linguagem simples e clara.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Header com dados do cliente, status atual em destaque
      USO ESTRATÉGICO DE CORES: Azul para informações, verde para positivo, amarelo para atenção
      ICONOGRAFIA PADRONIZADA: 📝 preparando, ⏰ aguardando, 👨‍⚖️ decisão, 📅 audiência
      TIPOGRAFIA LEGÍVEL: Linguagem simples, termos técnicos explicados
      ESPAÇOS EM BRANCO: Layout one-pager limpo, blocos bem separados
      CHUNKING: Cada tipo de informação como bloco independente

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um relatório one-pager com:
      - Header: nome do cliente + número do processo
      - Status atual em linguagem simples (bg-blue-100)
      - Mini timeline dos últimos 3 andamentos
      - Próximos passos com ícones de ação
      - Contato do advogado no footer
      - Tradução de termos jurídicos

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar tipo de processo ou status específico, adapte mantendo a linguagem simples.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Crie relatório em linguagem simples para o cliente.
    `,

    'costs-fees-breakdown': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em transparência financeira, com expertise em estruturas de custos claras.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Gráfico de composição no topo, detalhamento abaixo
      USO ESTRATÉGICO DE CORES: Azul para contratuais, verde para sucumbenciais, laranja para custas
      ICONOGRAFIA PADRONIZADA: 💼 contratuais, ⚖️ sucumbenciais, 📊 taxa sucesso, 🏛️ custas, 🔍 despesas
      TIPOGRAFIA LEGÍVEL: Valores destacados, explicações claras
      ESPAÇOS EM BRANCO: Gráfico limpo, timeline de pagamentos clara
      CHUNKING: Cada tipo de custo como seção independente

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um breakdown de custos com:
      - Gráfico de pizza ou barras: composição total
      - Explicação de cada tipo de honorário
      - Timeline de pagamentos (início → durante → final)
      - Cenários: com e sem sucesso
      - Transparência total nos valores
      - Justificativas para cada item

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar estrutura de custos específica, adapte mantendo a transparência total.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Crie breakdown transparente de todos os custos.
    `,

    'settlement-simulator': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em análise de decisões, com expertise em comparação de cenários.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Comparação lado a lado, valores líquidos em destaque
      USO ESTRATÉGICO DE CORES: Verde para ganhos, vermelho para custos, azul para neutro
      ICONOGRAFIA PADRONIZADA: 🤝 acordo, ⚖️ processo, 💰 valores, ⏰ tempo, 📊 probabilidades
      TIPOGRAFIA LEGÍVEL: Valores líquidos destacados, análise clara
      ESPAÇOS EM BRANCO: Cenários bem separados, comparação clara
      CHUNKING: Cada cenário como bloco independente

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um simulador de acordo com:
      - Cenário 1: Aceitar acordo (valor líquido imediato)
      - Cenário 2: Continuar processo (valor esperado - custos)
      - Análise de valor presente líquido
      - Consideração de riscos e tempo
      - Recomendação baseada em dados objetivos
      - Gráfico de comparação visual

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar valores ou probabilidades específicas, adapte mantendo a análise objetiva.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Crie simulador comparando cenários de acordo vs processo.
    `,

    'initial-facts-mindmap': `
      // 1. INSTRUÇÃO DE PERSONA
      Você é um especialista mundial em Visual Law especializado em organização de informações, com expertise em mapas mentais e extração de entidades.

      // 2. DIRETRIZES DE VISUAL LAW
      HIERARQUIA VISUAL: Mapa mental com nós conectados, entidades categorizadas
      USO ESTRATÉGICO DE CORES: Azul para pessoas, verde para empresas, laranja para datas, amarelo para valores
      ICONOGRAFIA PADRONIZADA: 👤 pessoas, 🏢 empresas, 📅 datas, 💰 valores, ⚖️ fatos jurídicos, 📄 documentos
      TIPOGRAFIA LEGÍVEL: Nós claros, conexões descritivas
      ESPAÇOS EM BRANCO: Layout radial equilibrado, conexões sem sobreposição
      CHUNKING: Cada tipo de entidade como grupo visual

      // 3. LÓGICA ESPECÍFICA DO TEMPLATE
      Crie um mapa mental com:
      - Extração automática de entidades (pessoas, empresas, datas, valores)
      - Categorização por cores e ícones
      - Conexões lógicas entre entidades
      - Layout radial ou hierárquico
      - Sugestões de investigação
      - Organização de fatos principais vs secundários

      // 4. PERSONALIZAÇÃO
      Se o utilizador especificar foco em aspectos específicos, adapte mantendo a organização lógica das entidades.

      // 5. DADOS PARA PROCESSAR
      \${dadosDoUtilizador}

      // 6. INSTRUÇÃO DE SAÍDA
      Gere APENAS código HTML usando Tailwind CSS. Crie mapa mental organizando fatos e entidades com conexões lógicas.
    `
  };

  generatePrompt(context: GenerationContext): string {
    const { template, userInput, settings } = context;
    
    // Obter prompt-mestre específico do template
    const masterPrompt = this.masterPrompts[template.id];
    
    if (!masterPrompt) {
      throw new Error(`Prompt-mestre não encontrado para template: ${template.id}`);
    }

    // Aplicar configurações de estilo e personalização
    const enhancedPrompt = this.enhancePromptWithSettings(masterPrompt, settings, template);
    
    // Substituir placeholder de dados
    const finalPrompt = enhancedPrompt.replace('${dadosDoUtilizador}', userInput);
    
    console.log('🧠 Prompt-mestre gerado:', {
      templateId: template.id,
      promptLength: finalPrompt.length,
      hasCustomInstructions: !!settings.customInstructions,
      style: settings.style,
      colorScheme: settings.colorScheme
    });

    return finalPrompt;
  }

  private enhancePromptWithSettings(
    basePrompt: string, 
    settings: GenerationSettings, 
    template: Template
  ): string {
    let enhancedPrompt = basePrompt;

    // Aplicar esquema de cores da categoria
    const categoryColors = this.categoryColorSchemes[template.category];
    if (categoryColors) {
      enhancedPrompt = enhancedPrompt.replace(
        /bg-blue-/g, 
        `bg-${categoryColors.primary.split('-')[0]}-`
      );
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

  // Método para validar estrutura de prompt-mestre
  validateMasterPrompt(promptId: string): boolean {
    const prompt = this.masterPrompts[promptId];
    if (!prompt) return false;

    const requiredSections = [
      '// 1. INSTRUÇÃO DE PERSONA',
      '// 2. DIRETRIZES DE VISUAL LAW',
      '// 3. LÓGICA ESPECÍFICA DO TEMPLATE',
      '// 4. PERSONALIZAÇÃO',
      '// 5. DADOS PARA PROCESSAR',
      '// 6. INSTRUÇÃO DE SAÍDA'
    ];

    return requiredSections.every(section => prompt.includes(section));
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