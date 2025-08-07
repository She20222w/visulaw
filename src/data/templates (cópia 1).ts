import { Template } from '../types';

// Validação defensiva para garantir que todos os templates estão corretos
function validateTemplate(template: Partial<Template>): template is Template {
  return !!(
    template.id &&
    template.title &&
    template.description &&
    template.icon &&
    template.category &&
    template.complexity &&
    template.outputType &&
    Array.isArray(template.examples) &&
    Array.isArray(template.requiredFields) &&
    Array.isArray(template.validationRules)
  );
}

// Templates com validação completa
const rawTemplates: Partial<Template>[] = [
  // CATEGORIA 1: CONTENCIOSO ESTRATÉGICO E PROBATÓRIO (8 templates)
  {
    id: 'legal-timeline-dynamic',
    title: 'Timeline Jurídica Dinâmica',
    description: 'Cronologia visual e interativa de eventos factuais e processuais, com categorização automática e destaques visuais para construção de narrativas jurídicas claras.',
    icon: 'Clock',
    category: 'strategic-litigation',
    complexity: 'intermediate',
    outputType: 'timeline',
    placeholder: `Digite os eventos do seu caso no formato:

Data - Evento - Descrição - Categoria

Exemplo:
15/01/2023 - Assinatura do Contrato de Serviço - Contrato de prestação de serviços firmado entre TechCorp e ClienteX, valor R$ 500.000 - CONTRATUAL
20/02/2023 - Cliente reclama do primeiro atraso por e-mail - E-mail enviado pelo cliente relatando atraso na primeira entrega - COMUNICAÇÃO
05/03/2023 - Notificação Extrajudicial enviada - Notificação formal sobre descumprimento contratual - PROCESSUAL
10/04/2023 - Ajuizamento da Ação - Petição inicial protocolada no tribunal competente - PROCESSUAL`,
    prompt: 'legal-timeline-dynamic',
    examples: [
      'Cronologia de processo judicial complexo',
      'Histórico de negociação contratual',
      'Linha do tempo de compliance regulatório',
      'Evolução de caso trabalhista',
      'Marcos de due diligence empresarial'
    ],
    requiredFields: [
      'Datas dos eventos em formato DD/MM/AAAA',
      'Descrição clara de cada evento',
      'Categorização dos eventos'
    ],
    validationRules: [
      'Pelo menos 3 eventos com datas válidas',
      'Datas em ordem cronológica',
      'Descrições objetivas e claras',
      'Categorias consistentes'
    ]
  },

  {
    id: 'comparative-testimonies',
    title: 'Quadro Comparativo de Depoimentos',
    description: 'Ferramenta que expõe contradições entre diferentes fontes (testemunhas, documentos, partes) sobre um mesmo fato, destacando divergências de forma visual e inquestionável.',
    icon: 'Users',
    category: 'strategic-litigation',
    complexity: 'intermediate',
    outputType: 'comparison',
    placeholder: `FATO CONTROVERSO: [Descreva o fato em disputa]

FONTE 1 (Nome/Tipo): [Depoimento ou evidência da primeira fonte]
FONTE 2 (Nome/Tipo): [Depoimento ou evidência da segunda fonte]
FONTE 3 (Nome/Tipo): [Depoimento ou evidência da terceira fonte]

Exemplo:
FATO CONTROVERSO: Presença do Réu na reunião do dia 10/05/2024

FONTE 1 (Depoimento do Autor): "O Réu estava presente na sala e concordou expressamente com todas as condições apresentadas."
FONTE 2 (Testemunha A): "Não me lembro de ter visto o Réu na sala durante a reunião."
FONTE 3 (Ata da Reunião): "Presentes: Autor, Testemunha A, Testemunha B. Ausências: não registradas."`,
    prompt: 'quadro-comparativo-depoimentos',
    examples: [
      'Contradições em depoimentos de testemunhas',
      'Divergências entre documentos e relatos',
      'Comparação de versões sobre acidentes',
      'Análise de declarações conflitantes',
      'Confronto de evidências documentais'
    ],
    requiredFields: [
      'Fato controverso claramente definido',
      'Pelo menos 2 fontes diferentes',
      'Declarações ou evidências específicas'
    ],
    validationRules: [
      'Fato controverso objetivo e específico',
      'Fontes identificadas claramente',
      'Contradições evidentes entre as fontes',
      'Linguagem clara e objetiva'
    ]
  },

  {
    id: 'evidence-allegations-map',
    title: 'Mapa de Provas e Alegações',
    description: 'Diagrama visual que conecta cada alegação feita no processo às provas que a sustentam, organizando a estratégia probatória de forma clara e lógica.',
    icon: 'Network',
    category: 'strategic-litigation',
    complexity: 'advanced',
    outputType: 'mindmap',
    placeholder: `Alegação Principal: [Sua tese principal]
- Prova 1: [Tipo de prova] - [Descrição] (Referência)
- Prova 2: [Tipo de prova] - [Descrição] (Referência)

Alegação Secundária: [Tese secundária]
- Prova 1: [Tipo de prova] - [Descrição] (Referência)

Exemplo:
Alegação Principal: Vínculo empregatício existiu de 01/01/2022 a 31/12/2023
- Prova 1: Documentos - E-mails com ordens diretas de trabalho (Docs. 05-15)
- Prova 2: Testemunhal - Depoimento da Testemunha X sobre subordinação
- Prova 3: Documental - Controle de ponto eletrônico (Doc. 20)

Alegação Secundária: Horas extras não pagas no período
- Prova 1: Documental - Planilha de controle de horários (Doc. 25)
- Prova 2: Digital - WhatsApp com solicitações fora do horário`,
    prompt: 'mapa-provas-alegacoes',
    examples: [
      'Organização probatória para petição inicial',
      'Mapeamento de evidências em processo penal',
      'Estruturação de defesa em ação trabalhista',
      'Organização de provas em ação de indenização',
      'Planejamento probatório para audiência'
    ],
    requiredFields: [
      'Alegação principal claramente definida',
      'Pelo menos 3 provas por alegação',
      'Identificação do tipo de cada prova',
      'Referências ou localização das provas'
    ],
    validationRules: [
      'Alegações juridicamente relevantes',
      'Provas adequadas às alegações',
      'Referências precisas dos documentos',
      'Organização lógica e hierárquica'
    ]
  },

  {
    id: 'visual-argument-line',
    title: 'Linha Argumentativa Visual',
    description: 'Fluxograma que decompõe uma tese jurídica complexa em suas premissas e conclusões lógicas, guiando o raciocínio do leitor de forma irrefutável.',
    icon: 'GitBranch',
    category: 'strategic-litigation',
    complexity: 'intermediate',
    outputType: 'flowchart',
    placeholder: `TESE: [Sua tese principal]
- Premissa 1: [Primeira premissa]
-- Fato Comprobatório: [Fato que comprova]
-- Fundamento Legal: [Base legal]
- Premissa 2: [Segunda premissa]
-- Fato Comprobatório: [Fato que comprova]
= Conclusão: [Conclusão lógica]

Exemplo:
TESE: Prescrição Intercorrente deve ser declarada
- Premissa 1: Processo paralisado por inércia do autor
-- Fato Comprobatório: Última petição data de 10/01/2020
-- Fato Comprobatório: Nenhuma manifestação em 3 anos consecutivos
- Premissa 2: Prazo prescricional aplicável é de 3 anos
-- Fundamento Legal: Art. 206, §3º, V do Código Civil
-- Fundamento Legal: Súmula 150 do STF
= Conclusão: Prescrição intercorrente configurada e deve ser declarada`,
    prompt: 'linha-argumentativa-visual',
    examples: [
      'Argumentação para recurso de apelação',
      'Estruturação de tese em petição inicial',
      'Organização de defesa em contestação',
      'Fundamentação para recurso especial',
      'Construção de argumentos em alegações finais'
    ],
    requiredFields: [
      'Tese principal claramente definida',
      'Pelo menos 2 premissas fundamentais',
      'Fatos comprobatórios para cada premissa',
      'Conclusão lógica derivada das premissas'
    ],
    validationRules: [
      'Tese juridicamente sustentável',
      'Premissas logicamente conectadas',
      'Fatos comprobatórios relevantes',
      'Conclusão decorrente das premissas'
    ]
  },

  {
    id: 'judicial-decision-analysis',
    title: 'Análise Rápida de Decisão Judicial',
    description: 'Ferramenta que processa o texto de uma decisão e o resume em um formato visual de uma página, extraindo elementos essenciais e simplificando a linguagem.',
    icon: 'FileText',
    category: 'strategic-litigation',
    complexity: 'advanced',
    outputType: 'report',
    placeholder: `Cole aqui o texto completo da decisão judicial que deseja analisar.

A ferramenta irá extrair automaticamente:
- Identificação do processo e magistrado
- Fundamentação central (ratio decidendi)
- Dispositivo da decisão
- Próximos passos e prazos
- Resumo em linguagem simples

Exemplo de input:
[Texto completo da sentença, acórdão ou decisão interlocutória]

Dica: Quanto mais completo o texto, melhor será a análise e extração dos elementos essenciais.`,
    prompt: 'analise-decisao-judicial',
    examples: [
      'Análise de sentença de primeiro grau',
      'Resumo de acórdão de tribunal',
      'Extração de elementos de decisão interlocutória',
      'Simplificação de decisão complexa para cliente',
      'Preparação de resumo para recurso'
    ],
    requiredFields: [
      'Texto completo da decisão judicial',
      'Identificação mínima do processo'
    ],
    validationRules: [
      'Texto com estrutura de decisão judicial',
      'Presença de fundamentação e dispositivo',
      'Linguagem jurídica identificável',
      'Extensão mínima para análise'
    ]
  },

  {
    id: 'appeal-options-flowchart',
    title: 'Fluxograma de Opções Recursais',
    description: 'Gera um diagrama visual dos caminhos recursais possíveis, explicando ao cliente "o que acontece agora?" e quais são as opções e prazos disponíveis.',
    icon: 'Route',
    category: 'strategic-litigation',
    complexity: 'basic',
    outputType: 'flowchart',
    placeholder: `Tipo de Decisão: [Selecione o tipo]
Matéria: [Área do direito]
Valor da Causa: [Se aplicável]
Instância: [Primeiro grau, segundo grau, etc.]

Opções disponíveis:
- Sentença de Primeiro Grau → Apelação
- Acórdão de Tribunal → Recurso Especial/Extraordinário
- Decisão Interlocutória → Agravo de Instrumento
- Despacho → Geralmente irrecorrível

Exemplo:
Tipo de Decisão: Sentença de Primeiro Grau
Matéria: Cível
Valor da Causa: R$ 50.000,00
Resultado: Procedente parcialmente

Opções:
1. Apelação (15 dias) - Recomendado para questões de mérito
2. Embargos de Declaração (5 dias) - Se houver omissão/contradição
3. Não recorrer - Aceitar decisão`,
    prompt: 'fluxograma-opcoes-recursais',
    examples: [
      'Orientação pós-sentença para cliente',
      'Planejamento de estratégia recursal',
      'Explicação de opções em linguagem simples',
      'Análise de viabilidade de recursos',
      'Cronograma de prazos recursais'
    ],
    requiredFields: [
      'Tipo de decisão claramente identificado',
      'Matéria ou área do direito',
      'Instância que proferiu a decisão'
    ],
    validationRules: [
      'Tipo de decisão válido no sistema processual',
      'Prazos corretos conforme legislação',
      'Opções recursais adequadas ao tipo',
      'Recomendações fundamentadas'
    ]
  },

  {
    id: 'process-risk-matrix-simple',
    title: 'Matriz Simplificada de Risco Processual',
    description: 'Ferramenta visual para classificar os riscos de um processo com base na Probabilidade e no Impacto, aplicando o princípio ZERO SCORING para organização clara.',
    icon: 'AlertTriangle',
    category: 'strategic-litigation',
    complexity: 'intermediate',
    outputType: 'matrix',
    placeholder: `RISCO 1: [Descrição do risco]
PROBABILIDADE: [Alta/Média/Baixa]
IMPACTO: [Alto/Médio/Baixo]
MITIGAÇÃO: [Ações para reduzir o risco]

RISCO 2: [Descrição do risco]
PROBABILIDADE: [Alta/Média/Baixa]
IMPACTO: [Alto/Médio/Baixo]
MITIGAÇÃO: [Ações para reduzir o risco]

Exemplo:
RISCO 1: Prescrição do direito pleiteado
PROBABILIDADE: Alta
IMPACTO: Alto
MITIGAÇÃO: Ajuizar ação imediatamente, interromper prazo

RISCO 2: Insuficiência de provas documentais
PROBABILIDADE: Média
IMPACTO: Alto
MITIGAÇÃO: Produzir prova pericial, ouvir testemunhas

RISCO 3: Mudança de jurisprudência
PROBABILIDADE: Baixa
IMPACTO: Médio
MITIGAÇÃO: Acompanhar julgamentos, preparar teses alternativas`,
    prompt: 'matriz-risco-processual',
    examples: [
      'Análise de riscos em ação indenizatória',
      'Avaliação de riscos contratuais',
      'Matriz de riscos para compliance',
      'Riscos em fusões e aquisições',
      'Avaliação de riscos trabalhistas'
    ],
    requiredFields: [
      'Lista de riscos identificados',
      'Classificação de probabilidade e impacto',
      'Ações de mitigação propostas'
    ],
    validationRules: [
      'Pelo menos 3 riscos identificados',
      'Classificação clara de probabilidade e impacto',
      'Ações de mitigação específicas e viáveis',
      'Riscos relevantes para o caso'
    ]
  },

  {
    id: 'controversial-points-map',
    title: 'Mapa de Pontos Controversos',
    description: 'Organiza os pontos fáticos e jurídicos do litígio, apresentando as teses conflitantes e a estratégia para cada um, focando a produção de provas nos pontos que realmente importam.',
    icon: 'Target',
    category: 'strategic-litigation',
    complexity: 'intermediate',
    outputType: 'comparison',
    placeholder: `PONTO CONTROVERSO 1: [Descrição do ponto]
TESE DO AUTOR: [Posição do requerente]
TESE DO RÉU: [Posição do requerido]
NOSSA ESTRATÉGIA: [Como abordar este ponto]

PONTO CONTROVERSO 2: [Descrição do ponto]
TESE DO AUTOR: [Posição do requerente]
TESE DO RÉU: [Posição do requerido]
NOSSA ESTRATÉGIA: [Como abordar este ponto]

Exemplo:
PONTO CONTROVERSO 1: Existência de vínculo empregatício
TESE DO AUTOR: Havia subordinação, habitualidade e exclusividade
TESE DO RÉU: Era prestação de serviços autônoma sem subordinação
NOSSA ESTRATÉGIA: Provar controle de horário através de e-mails e WhatsApp

PONTO CONTROVERSO 2: Valor das horas extras devidas
TESE DO AUTOR: R$ 50/hora conforme planilha apresentada
TESE DO RÉU: Não há direito a horas extras pois não era empregado
NOSSA ESTRATÉGIA: Demonstrar jornada superior a 8h/dia com registros digitais`,
    prompt: 'mapa-pontos-controversos',
    examples: [
      'Mapeamento para fase de instrução',
      'Organização de alegações finais',
      'Planejamento de estratégia processual',
      'Preparação para audiência de instrução',
      'Estruturação de defesa complexa'
    ],
    requiredFields: [
      'Identificação clara dos pontos controversos',
      'Teses de ambas as partes',
      'Estratégia específica para cada ponto'
    ],
    validationRules: [
      'Pontos realmente controversos (não pacíficos)',
      'Teses juridicamente sustentáveis',
      'Estratégias específicas e viáveis',
      'Relevância para o desfecho do caso'
    ]
  },

  // CATEGORIA 2: DIREITO CONTRATUAL E NEGOCIAL (5 templates)
  {
    id: 'contract-quick-sheet',
    title: 'Ficha Rápida de Contrato',
    description: 'Extrai e organiza as informações mais cruciais de um documento de contrato em um resumo de uma página, permitindo compreensão rápida dos pontos-chave.',
    icon: 'FileText',
    category: 'contractual-business',
    complexity: 'basic',
    outputType: 'dashboard',
    placeholder: `Cole aqui o texto completo do contrato para análise automática.

A ferramenta irá extrair automaticamente:
- Partes contratantes
- Objeto do contrato
- Valor total e forma de pagamento
- Vigência e prazos principais
- Cláusulas de rescisão e multas
- Garantias oferecidas

Ou forneça manualmente as informações:

CONTRATO: [Tipo e identificação]
PARTES: [Contratante e Contratado]
OBJETO: [Descrição do que está sendo contratado]
VALOR: [Valor total e forma de pagamento]
VIGÊNCIA: [Data início e fim]
PRINCIPAIS MARCOS: [Datas importantes]`,
    prompt: 'ficha-rapida-contrato',
    examples: [
      'Resumo de contrato de prestação de serviços',
      'Análise rápida de contrato de compra e venda',
      'Ficha de contrato de locação comercial',
      'Resumo de acordo de parceria',
      'Análise de contrato de trabalho'
    ],
    requiredFields: [
      'Identificação das partes contratantes',
      'Objeto do contrato',
      'Valor e condições de pagamento',
      'Prazo de vigência'
    ],
    validationRules: [
      'Partes claramente identificadas',
      'Objeto específico e mensurável',
      'Valores em formato monetário válido',
      'Prazos em formato de data válido'
    ]
  },

  {
    id: 'contract-version-diff',
    title: 'Comparador de Versões Contratuais',
    description: 'Compara duas versões de um texto contratual e destaca visualmente as alterações, identificando rapidamente o que mudou entre versões.',
    icon: 'GitCompare',
    category: 'contractual-business',
    complexity: 'intermediate',
    outputType: 'diff',
    placeholder: `TEXTO A (Versão Original):
[Cole aqui a primeira versão do contrato]

TEXTO B (Versão Revisada):
[Cole aqui a segunda versão do contrato]

A ferramenta irá destacar:
- Texto removido em vermelho
- Texto adicionado em verde
- Texto inalterado em cor neutra
- Resumo das principais alterações

Exemplo de uso:
- Comparar minutas de negociação
- Analisar alterações em aditivos
- Verificar mudanças em renovações
- Controlar versões durante negociação`,
    prompt: 'comparador-versoes-contratuais',
    examples: [
      'Comparação de minutas em negociação',
      'Análise de alterações em aditivo contratual',
      'Verificação de mudanças em renovação',
      'Controle de versões durante due diligence',
      'Análise de propostas contratuais'
    ],
    requiredFields: [
      'Duas versões do texto para comparação',
      'Textos em formato legível'
    ],
    validationRules: [
      'Textos com estrutura contratual identificável',
      'Versões suficientemente diferentes para comparação',
      'Formato que permita análise textual',
      'Tamanho adequado para processamento'
    ]
  },

  {
    id: 'contractual-obligations-flow',
    title: 'Fluxo de Obrigações Contratuais',
    description: 'Cria um diagrama de raias (swimlane) que mapeia as obrigações de cada parte ao longo do tempo, transformando cláusulas complexas em um plano de ação visual.',
    icon: 'Workflow',
    category: 'contractual-business',
    complexity: 'advanced',
    outputType: 'swimlane',
    placeholder: `Parte A: [Nome da primeira parte]
Parte B: [Nome da segunda parte]

OBRIGAÇÕES:
[Data/Prazo] - [Parte Responsável] - [Descrição da obrigação]

Exemplo:
Parte A: TechCorp Ltda.
Parte B: Cliente Solutions Inc.

OBRIGAÇÕES:
15/01/2024 - Parte A - Entrega da primeira versão do sistema
20/01/2024 - Parte B - Aprovação ou solicitação de ajustes (5 dias)
30/01/2024 - Parte A - Implementação dos ajustes solicitados
05/02/2024 - Parte B - Pagamento da primeira parcela (R$ 50.000)
15/02/2024 - Parte A - Entrega da versão final
20/02/2024 - Parte B - Homologação final (5 dias)
28/02/2024 - Parte B - Pagamento final (R$ 50.000)`,
    prompt: 'fluxo-obrigacoes-contratuais',
    examples: [
      'Mapeamento de contrato de desenvolvimento',
      'Cronograma de contrato de construção',
      'Fluxo de contrato de prestação de serviços',
      'Timeline de contrato de fornecimento',
      'Planejamento de contrato de consultoria'
    ],
    requiredFields: [
      'Identificação das partes contratantes',
      'Lista de obrigações com responsáveis',
      'Prazos ou datas para cada obrigação'
    ],
    validationRules: [
      'Pelo menos 2 partes identificadas',
      'Obrigações específicas e mensuráveis',
      'Prazos realistas e sequenciais',
      'Responsabilidades claramente atribuídas'
    ]
  },

  {
    id: 'essential-clauses-checklist',
    title: 'Checklist Visual de Cláusulas Essenciais',
    description: 'Gera um checklist interativo com as cláusulas indispensáveis para um tipo de contrato específico, servindo como guia de boas práticas e controle de qualidade.',
    icon: 'CheckSquare',
    category: 'contractual-business',
    complexity: 'basic',
    outputType: 'checklist',
    placeholder: `Tipo de Contrato: [Selecione o tipo]

Opções disponíveis:
- Prestação de Serviços
- Compra e Venda
- Locação Comercial
- Locação Residencial
- Sociedade
- Trabalho
- Consultoria
- Desenvolvimento de Software
- Fornecimento
- Distribuição

Exemplo:
Tipo de Contrato: Prestação de Serviços

O sistema gerará checklist com:
✅ Identificação das partes
✅ Objeto específico do serviço
✅ Prazo de execução
✅ Valor e forma de pagamento
✅ Cláusula de rescisão
✅ Garantias e responsabilidades
⬜ Cláusula de confidencialidade
⬜ Foro de eleição`,
    prompt: 'checklist-clausulas-essenciais',
    examples: [
      'Validação de minuta de prestação de serviços',
      'Checklist para contrato de compra e venda',
      'Verificação de contrato de locação',
      'Controle de qualidade em contrato societário',
      'Auditoria de contrato de trabalho'
    ],
    requiredFields: [
      'Tipo específico de contrato'
    ],
    validationRules: [
      'Tipo de contrato reconhecido pelo sistema',
      'Categoria contratual válida',
      'Template de cláusulas disponível'
    ]
  },

  {
    id: 'corporate-structure-chart',
    title: 'Organograma Societário Simplificado',
    description: 'Desenha a estrutura de uma empresa ou grupo, mostrando a relação entre sócios e empresas, crucial para direito empresarial e planejamento sucessório.',
    icon: 'Building',
    category: 'contractual-business',
    complexity: 'intermediate',
    outputType: 'chart',
    placeholder: `Descreva a estrutura societária em texto simples:

[Pessoa/Empresa] detém [%] de [Empresa]
[Pessoa/Empresa] controla [Empresa]
[Pessoa/Empresa] é sócio de [Empresa] com [%]

Exemplo:
João Silva detém 60% da Holding ABC Ltda.
Maria Santos detém 40% da Holding ABC Ltda.
Holding ABC Ltda. detém 100% da Empresa Operacional XYZ Ltda.
Empresa Operacional XYZ Ltda. detém 30% da Joint Venture DEF Ltda.
Pedro Costa detém 70% da Joint Venture DEF Ltda.

Ou formato estruturado:
EMPRESA: [Nome]
SÓCIOS: [Nome] ([%]), [Nome] ([%])
SUBSIDIÁRIAS: [Nome] ([%])`,
    prompt: 'organograma-societario',
    examples: [
      'Estrutura de grupo empresarial',
      'Organograma para due diligence',
      'Mapeamento para planejamento sucessório',
      'Visualização para fusão e aquisição',
      'Estrutura para reorganização societária'
    ],
    requiredFields: [
      'Identificação das entidades (pessoas/empresas)',
      'Percentuais de participação',
      'Relações de controle ou participação'
    ],
    validationRules: [
      'Percentuais somam 100% por empresa',
      'Entidades claramente identificadas',
      'Relações societárias válidas',
      'Estrutura hierárquica coerente'
    ]
  },

  // CATEGORIA 3: DIREITO DE FAMÍLIA E SUCESSÕES (4 templates)
  {
    id: 'asset-division-diagram',
    title: 'Diagrama da Partilha de Bens',
    description: 'Demonstra visualmente como um conjunto de bens será dividido em um divórcio ou inventário, facilitando acordos e reduzindo conflitos através da visualização clara.',
    icon: 'Home',
    category: 'family-succession',
    complexity: 'intermediate',
    outputType: 'diagram',
    placeholder: `Liste os bens e como serão divididos:

[Bem] (R$ [Valor]) -> [%] [Beneficiário], [%] [Beneficiário]

Exemplo:
Imóvel Residencial - Rua das Flores, 123 (R$ 500.000) -> 50% Cônjuge A, 50% Cônjuge B
Veículo Honda Civic 2020 (R$ 80.000) -> 100% Cônjuge A
Conta Poupança Banco do Brasil (R$ 50.000) -> 50% Cônjuge A, 50% Cônjuge B
Móveis da Casa (R$ 30.000) -> 100% Cônjuge B
Investimentos CDB (R$ 100.000) -> 60% Cônjuge A, 40% Cônjuge B
Empresa Individual (R$ 200.000) -> 100% Cônjuge A

TOTAL PATRIMÔNIO: R$ 960.000
CÔNJUGE A: R$ 540.000 (56,25%)
CÔNJUGE B: R$ 420.000 (43,75%)`,
    prompt: 'diagrama-partilha-bens',
    examples: [
      'Partilha em divórcio consensual',
      'Divisão de bens em inventário',
      'Acordo de separação de corpos',
      'Partilha em união estável',
      'Divisão de patrimônio empresarial'
    ],
    requiredFields: [
      'Lista de bens com valores',
      'Beneficiários da partilha',
      'Percentuais de divisão'
    ],
    validationRules: [
      'Valores em formato monetário válido',
      'Percentuais somam 100% por bem',
      'Beneficiários claramente identificados',
      'Bens específicos e avaliados'
    ]
  },

  {
    id: 'family-process-timeline',
    title: 'Linha do Tempo de Divórcio ou Inventário',
    description: 'Um fluxograma com as fases padrão de um processo de divórcio ou inventário, gerenciando a ansiedade do cliente e alinhando expectativas sobre duração e etapas.',
    icon: 'Calendar',
    category: 'family-succession',
    complexity: 'basic',
    outputType: 'timeline',
    placeholder: `Tipo de Processo: [Selecione o tipo]
Fase Atual: [Em que etapa está]

Tipos disponíveis:
- Divórcio Consensual
- Divórcio Litigioso
- Inventário Consensual
- Inventário Litigioso
- Separação de Corpos
- União Estável

Exemplo:
Tipo de Processo: Divórcio Consensual
Fase Atual: Avaliação de Bens

Fases do Divórcio Consensual:
1. ✅ Petição Inicial (Concluído)
2. ✅ Citação do Cônjuge (Concluído)
3. 🔄 Avaliação de Bens (Em andamento)
4. ⏳ Acordo de Partilha (Próximo)
5. ⏳ Audiência de Ratificação (Futuro)
6. ⏳ Sentença de Divórcio (Futuro)`,
    prompt: 'timeline-processo-familia',
    examples: [
      'Acompanhamento de divórcio para cliente',
      'Cronograma de inventário familiar',
      'Fases de separação litigiosa',
      'Timeline de reconhecimento de união estável',
      'Processo de adoção conjunta'
    ],
    requiredFields: [
      'Tipo específico de processo',
      'Fase atual do processo'
    ],
    validationRules: [
      'Tipo de processo válido',
      'Fase compatível com o tipo de processo',
      'Sequência lógica de fases',
      'Estimativas de prazo realistas'
    ]
  },

  {
    id: 'succession-family-tree',
    title: 'Árvore Genealógica Sucessória',
    description: 'Mapeia os herdeiros e a linha de sucessão em casos de inventário, visualizando a ordem de vocação hereditária em famílias grandes ou complexas.',
    icon: 'Users',
    category: 'family-succession',
    complexity: 'intermediate',
    outputType: 'chart',
    placeholder: `Descreva as relações familiares:

[Nome] (falecido) era [relação] de [Nome] e [Nome].
[Nome] era casado(a) com [Nome].
[Nome] e [Nome] tiveram [número] filhos: [Nome], [Nome], [Nome].
[Nome] tem [número] filhos: [Nome], [Nome].

Exemplo:
João Silva (falecido) era filho de Pedro Silva e Ana Costa.
João Silva era casado com Maria Santos.
João Silva e Maria Santos tiveram 3 filhos: Carlos Silva, Beatriz Silva e Daniel Silva.
Carlos Silva tem 2 filhos: Eduardo Silva e Fernanda Silva.
Beatriz Silva tem 1 filho: Gabriel Santos.
Daniel Silva não tem filhos.

ORDEM SUCESSÓRIA:
1º Herdeiros Necessários: Carlos, Beatriz, Daniel (filhos)
2º Cônjuge Supérstite: Maria Santos
3º Netos: Eduardo, Fernanda, Gabriel (por representação se necessário)`,
    prompt: 'arvore-genealogica-sucessoria',
    examples: [
      'Mapeamento para inventário complexo',
      'Árvore para planejamento sucessório',
      'Visualização para testamento',
      'Estrutura para família reconstituída',
      'Genealogia para herança empresarial'
    ],
    requiredFields: [
      'Identificação do falecido (de cujus)',
      'Relações familiares básicas',
      'Cônjuge e descendentes'
    ],
    validationRules: [
      'De cujus claramente identificado',
      'Relações familiares coerentes',
      'Ordem sucessória respeitada',
      'Graus de parentesco corretos'
    ]
  },

  {
    id: 'alimony-calculation-visual',
    title: 'Cálculo Visual de Pensão Alimentícia',
    description: 'Demonstra a lógica do cálculo da pensão baseada no binômio necessidade x possibilidade, transformando discussão subjetiva em análise visual objetiva.',
    icon: 'Calculator',
    category: 'family-succession',
    complexity: 'advanced',
    outputType: 'diagram',
    placeholder: `NECESSIDADES DA CRIANÇA/BENEFICIÁRIO:
- [Categoria]: R$ [valor]/mês
- [Categoria]: R$ [valor]/mês

RENDA DOS GENITORES:
- Genitor A: R$ [valor]/mês
- Genitor B: R$ [valor]/mês

Exemplo:
NECESSIDADES DA CRIANÇA (João, 8 anos):
- Alimentação: R$ 800/mês
- Educação (escola particular): R$ 1.200/mês
- Saúde (plano + medicamentos): R$ 400/mês
- Vestuário: R$ 300/mês
- Lazer e cultura: R$ 200/mês
- Transporte escolar: R$ 300/mês
TOTAL NECESSIDADES: R$ 3.200/mês

RENDA DOS GENITORES:
- Genitor A (Pai): R$ 8.000/mês
- Genitor B (Mãe): R$ 4.000/mês
RENDA TOTAL: R$ 12.000/mês

CÁLCULO PROPORCIONAL:
Participação do Pai: 8.000/12.000 = 66,67%
Pensão sugerida: R$ 3.200 × 66,67% = R$ 2.133/mês`,
    prompt: 'calculo-pensao-alimenticia',
    examples: [
      'Cálculo de pensão para filho menor',
      'Revisão de valor de pensão existente',
      'Pensão para ex-cônjuge',
      'Alimentos para ascendente idoso',
      'Pensão em caso de guarda compartilhada'
    ],
    requiredFields: [
      'Lista detalhada de necessidades',
      'Valores das necessidades',
      'Renda comprovada dos genitores'
    ],
    validationRules: [
      'Necessidades específicas e justificadas',
      'Valores em formato monetário válido',
      'Rendas comprovadas ou estimadas',
      'Cálculo proporcional coerente'
    ]
  },

  // CATEGORIA 4: COMUNICAÇÃO COM CLIENTE E GESTÃO (4 templates)
  {
    id: 'process-status-report',
    title: 'Relatório Visual de Andamento do Processo',
    description: 'Um resumo de uma página, moderno e fácil de entender, sobre o status de um processo, automatizando a comunicação com o cliente e aumentando a percepção de valor.',
    icon: 'FileBarChart',
    category: 'client-management',
    complexity: 'basic',
    outputType: 'report',
    placeholder: `INFORMAÇÕES DO PROCESSO:
Número do Processo: [Número completo]
Cliente: [Nome do cliente]
Tipo de Ação: [Tipo da ação]

ANDAMENTOS RECENTES:
[Data] - [Descrição do andamento]
[Data] - [Descrição do andamento]
[Data] - [Descrição do andamento]

PRÓXIMOS PASSOS:
[Descrição do que será feito]
Prazo: [Data limite]
Responsável: [Advogado/Cliente/Tribunal]

Exemplo:
INFORMAÇÕES DO PROCESSO:
Número do Processo: 1234567-89.2024.8.26.0001
Cliente: João da Silva
Tipo de Ação: Ação Trabalhista - Horas Extras

ANDAMENTOS RECENTES:
15/01/2024 - Juntada de contestação pela empresa
10/01/2024 - Prazo para contestação iniciado
05/01/2024 - Citação da empresa realizada

STATUS ATUAL: Aguardando nossa tréplica
PRÓXIMOS PASSOS: Elaborar tréplica rebatendo argumentos da defesa
Prazo: 30/01/2024
Responsável: Dr. Advogado`,
    prompt: 'relatorio-andamento-processo',
    examples: [
      'Update mensal para cliente',
      'Relatório pós-audiência',
      'Comunicado sobre decisão judicial',
      'Status de recurso interposto',
      'Acompanhamento de execução'
    ],
    requiredFields: [
      'Número do processo',
      'Nome do cliente',
      'Últimos andamentos',
      'Status atual'
    ],
    validationRules: [
      'Número de processo em formato válido',
      'Andamentos em ordem cronológica',
      'Linguagem simples e clara',
      'Próximos passos específicos'
    ]
  },

  {
    id: 'costs-fees-breakdown',
    title: 'Estrutura Visual de Custos e Honorários',
    description: 'Decompõe visualmente todos os custos envolvidos em um processo, aumentando a transparência e justificando valores para passar mais profissionalismo.',
    icon: 'DollarSign',
    category: 'client-management',
    complexity: 'intermediate',
    outputType: 'dashboard',
    placeholder: `CUSTOS DO PROCESSO:

CUSTAS JUDICIAIS:
- Taxa inicial: R$ [valor]
- Taxa de citação: R$ [valor]
- Outras custas: R$ [valor]

HONORÁRIOS ADVOCATÍCIOS:
- Honorários contratuais: R$ [valor]
- Taxa de sucesso: [%] sobre valor recuperado
- Honorários sucumbenciais: Estimativa R$ [valor]

DESPESAS PROCESSUAIS:
- Perícia técnica: R$ [valor]
- Diligências: R$ [valor]
- Cópias e autenticações: R$ [valor]

Exemplo:
CUSTOS DO PROCESSO - Ação Trabalhista:

CUSTAS JUDICIAIS:
- Isento (Justiça do Trabalho)

HONORÁRIOS ADVOCATÍCIOS:
- Honorários contratuais: R$ 5.000 (pagos pelo cliente)
- Taxa de sucesso: 20% sobre valor recuperado
- Honorários sucumbenciais: Estimativa R$ 8.000 (pagos pela empresa)

DESPESAS PROCESSUAIS:
- Perícia contábil: R$ 3.000
- Diligências e notificações: R$ 500
- Cópias e autenticações: R$ 200

CRONOGRAMA DE PAGAMENTOS:
Início: R$ 5.000 (honorários) + R$ 700 (despesas iniciais)
Durante: R$ 3.000 (perícia, se necessária)
Final: 20% do valor recuperado (se ganharmos)`,
    prompt: 'estrutura-custos-honorarios',
    examples: [
      'Orçamento para ação cível',
      'Breakdown de custos trabalhistas',
      'Estimativa para recurso',
      'Custos de inventário',
      'Orçamento para divórcio'
    ],
    requiredFields: [
      'Tipos de custos identificados',
      'Valores estimados',
      'Cronograma de pagamentos'
    ],
    validationRules: [
      'Valores em formato monetário válido',
      'Categorias de custos apropriadas',
      'Cronograma realista',
      'Transparência total nos valores'
    ]
  },

  {
    id: 'settlement-simulator',
    title: 'Simulador Visual de Acordo',
    description: 'Ferramenta de comparação de cenários que ajuda o cliente a decidir se aceita ou não uma proposta de acordo, baseada em dados e não apenas em emoção.',
    icon: 'Scale',
    category: 'client-management',
    complexity: 'advanced',
    outputType: 'comparison',
    placeholder: `DADOS DO PROCESSO:
Valor da Causa: R$ [valor total pleiteado]
Valor do Acordo Oferecido: R$ [valor da proposta]
Custos já Gastos: R$ [valor já investido]
Custo Estimado até o Final: R$ [valor estimado]
Probabilidade de Êxito: [%]
Tempo Estimado do Processo: [meses]

CENÁRIO ACORDO:
Valor Recebido: R$ [valor do acordo]
Custos Adicionais: R$ [custos para formalizar]
Tempo para Recebimento: [dias/meses]

CENÁRIO PROCESSO:
Valor Potencial: R$ [valor da causa × probabilidade]
Custos Totais: R$ [custos já gastos + estimados]
Tempo para Recebimento: [meses estimados]

Exemplo:
DADOS DO PROCESSO:
Valor da Causa: R$ 100.000
Valor do Acordo Oferecido: R$ 60.000
Custos já Gastos: R$ 8.000
Custo Estimado até o Final: R$ 12.000
Probabilidade de Êxito: 70%
Tempo Estimado do Processo: 24 meses

ANÁLISE:
ACORDO: R$ 60.000 - R$ 1.000 (custos) = R$ 59.000 líquidos em 30 dias
PROCESSO: (R$ 100.000 × 70%) - R$ 20.000 (custos totais) = R$ 50.000 líquidos em 24 meses

RECOMENDAÇÃO: Aceitar acordo (valor presente maior)`,
    prompt: 'simulador-acordo',
    examples: [
      'Análise de proposta trabalhista',
      'Decisão em ação indenizatória',
      'Acordo em processo cível',
      'Negociação em execução',
      'Proposta em ação de cobrança'
    ],
    requiredFields: [
      'Valor da causa',
      'Valor do acordo oferecido',
      'Custos estimados',
      'Probabilidade de êxito'
    ],
    validationRules: [
      'Valores em formato monetário válido',
      'Probabilidade entre 0% e 100%',
      'Custos realistas',
      'Prazos estimados coerentes'
    ]
  },

  {
    id: 'initial-facts-mindmap',
    title: 'Mapa Mental de Fatos Iniciais',
    description: 'Ferramenta de brainstorming que organiza as informações da primeira reunião com o cliente em um mapa mental, transformando entrevista caótica em resumo estruturado.',
    icon: 'Brain',
    category: 'client-management',
    complexity: 'advanced',
    outputType: 'mindmap',
    placeholder: `Digite livremente as informações da primeira reunião com o cliente:

[Escreva tudo que o cliente contou, nomes, datas, fatos, documentos, etc.]

A ferramenta irá identificar automaticamente:
- Pessoas envolvidas
- Empresas
- Datas importantes
- Valores monetários
- Fatos jurídicos relevantes
- Documentos mencionados
- Possíveis testemunhas

Exemplo:
Reclamação trabalhista. Cliente João da Silva, CPF 123.456.789-00. Trabalhou na empresa Soluções Tecnológicas Ltda de janeiro de 2022 até maio de 2024. Foi demitido sem justa causa em 15/05/2024. Não pagaram horas extras nem adicional noturno. Chefe direto era Maria Santos. Tinha que responder e-mails até 22h todos os dias. Salário era R$ 5.000. Testemunha é o Pedro Costa, colega de trabalho. Tem prints de WhatsApp com ordens de trabalho. Empresa fica na Rua das Flores, 123. CNPJ da empresa é 12.345.678/0001-90.`,
    prompt: 'mapa-mental-fatos-iniciais',
    examples: [
      'Organização de primeira consulta trabalhista',
      'Estruturação de caso de família',
      'Mapeamento de caso cível complexo',
      'Organização de informações de inventário',
      'Estruturação de caso empresarial'
    ],
    requiredFields: [
      'Relato livre dos fatos',
      'Informações básicas do cliente'
    ],
    validationRules: [
      'Texto com informações suficientes',
      'Presença de fatos juridicamente relevantes',
      'Identificação de pessoas e entidades',
      'Cronologia mínima identificável'
    ]
  }
];

// Filtrar e validar templates
export const templates: Template[] = rawTemplates
  .filter(validateTemplate)
  .map(template => ({
    ...template,
    // Garantir que todos os campos obrigatórios existem com fallbacks seguros
    placeholder: template.placeholder || 'Digite as informações necessárias...',
    prompt: template.prompt || template.id || 'prompt-padrao',
    examples: Array.isArray(template.examples) ? template.examples : [],
    requiredFields: Array.isArray(template.requiredFields) ? template.requiredFields : [],
    validationRules: Array.isArray(template.validationRules) ? template.validationRules : []
  })) as Template[];

// Log de validação para debug
console.log(`✅ Templates validados: ${templates.length}/${rawTemplates.length}`);

// Verificar se algum template foi rejeitado
const rejectedTemplates = rawTemplates.filter(t => !validateTemplate(t));
if (rejectedTemplates.length > 0) {
  console.warn('⚠️ Templates rejeitados na validação:', rejectedTemplates.map(t => t.id || 'sem-id'));
}