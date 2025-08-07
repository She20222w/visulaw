import { GenerationContext } from '../types';

// Interfaces para tipagem de dados
interface Metadata {
  inputLength: number;
  complexity: number;
  entities: string[];
  dates: string[];
  values: string[];
  keywords: string[];
}

interface TimelineEvent {
  date: string | null;
  description: string;
  category: string;
}

interface StructuredTimeline {
  events: TimelineEvent[];
}

interface StructuredTable {
  rows: string[][];
}

interface StructuredFlowchartStep {
  text: string;
  type: 'start' | 'end' | 'decision' | 'process';
}

interface StructuredFlowchart {
  steps: StructuredFlowchartStep[];
}

interface StructuredRaw {
  raw: string;
}

type StructuredContent = StructuredTimeline | StructuredTable | StructuredFlowchart | StructuredRaw;

interface PreprocessedInput {
  original: string;
  metadata: Metadata;
  structured: StructuredContent;
  enhanced: string;
}

export class ContentProcessor {
    preprocessInput(input: string, templateType: string): PreprocessedInput {
    const metadata = this.extractMetadata(input);
    const structuredData = this.structureContent(input, templateType);
    
    return {
      original: input,
      metadata,
      structured: structuredData,
      enhanced: this.enhanceContent(input, metadata)
    };
  }

    private extractMetadata(input: string): Metadata {
    return {
      inputLength: input.length,
      complexity: this.calculateComplexity(input),
      entities: this.extractEntities(input),
      dates: this.extractDates(input),
      values: this.extractValues(input),
      keywords: this.extractKeywords(input)
    };
  }

  private calculateComplexity(input: string): number {
    const factors = [
      input.length / 1000, // Comprimento
      (input.match(/\n/g) || []).length / 10, // Quebras de linha
      (input.match(/\d{1,2}\/\d{1,2}\/\d{4}/g) || []).length, // Datas
      (input.match(/R\$\s*[\d.,]+/g) || []).length, // Valores monetários
      (input.match(/art\.|artigo|lei|código/gi) || []).length // Referências legais
    ];
    
    return Math.min(10, factors.reduce((sum, factor) => sum + factor, 0));
  }

  private extractEntities(input: string): string[] {
    const patterns = [
      /\b[A-Z][a-z]+ [A-Z][a-z]+\b/g, // Nomes próprios
      /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/g, // CNPJ
      /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/g, // CPF
      /\bLei n[º°]?\s*\d+/gi, // Leis
      /\bArt\.|Artigo\s*\d+/gi // Artigos
    ];
    
    const entities: string[] = [];
    patterns.forEach(pattern => {
      const matches = input.match(pattern);
      if (matches) entities.push(...matches);
    });
    
    return [...new Set(entities)];
  }

  private extractDates(input: string): string[] {
    const datePatterns = [
      /\d{1,2}\/\d{1,2}\/\d{4}/g,
      /\d{1,2}-\d{1,2}-\d{4}/g,
      /\d{1,2}\s+de\s+\w+\s+de\s+\d{4}/gi
    ];
    
    const dates: string[] = [];
    datePatterns.forEach(pattern => {
      const matches = input.match(pattern);
      if (matches) dates.push(...matches);
    });
    
    return [...new Set(dates)].sort();
  }

  private extractValues(input: string): string[] {
    const valuePatterns = [
      /R\$\s*[\d.,]+/g,
      /\d+\s*%/g,
      /\d+\s*dias?/gi,
      /\d+\s*meses?/gi,
      /\d+\s*anos?/gi
    ];
    
    const values: string[] = [];
    valuePatterns.forEach(pattern => {
      const matches = input.match(pattern);
      if (matches) values.push(...matches);
    });
    
    return [...new Set(values)];
  }

  private extractKeywords(input: string): string[] {
    const legalKeywords = [
      'contrato', 'acordo', 'cláusula', 'obrigação', 'direito', 'dever',
      'prazo', 'multa', 'rescisão', 'inadimplência', 'garantia',
      'processo', 'ação', 'sentença', 'recurso', 'apelação',
      'petição', 'contestação', 'réplica', 'tréplica',
      'compliance', 'auditoria', 'risco', 'controle', 'governança'
    ];
    
    const foundKeywords = legalKeywords.filter(keyword => 
      input.toLowerCase().includes(keyword)
    );
    
    return foundKeywords;
  }

    private structureContent(input: string, templateType: string): StructuredContent {
    switch (templateType) {
      case 'timeline':
        return this.structureTimeline(input);
      case 'table':
        return this.structureTable(input);
      case 'flowchart':
        return this.structureFlowchart(input);
      default:
        return { raw: input };
    }
  }

    private structureTimeline(input: string): StructuredTimeline {
    const lines = input.split('\n').filter(line => line.trim());
    const events = lines.map(line => {
      const dateMatch = line.match(/(\d{1,2}\/\d{1,2}\/\d{4})/);
      const date = dateMatch ? dateMatch[1] : null;
      const description = line.replace(/^\d{1,2}\/\d{1,2}\/\d{4}\s*-?\s*/, '');
      
      return {
        date,
        description,
        category: this.categorizeEvent(description)
      };
    });
    
    return { events: events.filter(e => e.date) };
  }

    private structureTable(input: string): StructuredTable {
    const lines = input.split('\n').filter(line => line.trim());
    const rows = lines.map(line => {
      if (line.includes('|')) {
        return line.split('|').map(cell => cell.trim());
      }
      return [line.trim()];
    });
    
    return { rows };
  }

    private structureFlowchart(input: string): StructuredFlowchart {
    const lines = input.split('\n').filter(line => line.trim());
    const steps = lines.map(line => {
      const isDecision = line.includes('?') || line.toLowerCase().includes('se ');
      const isStart = line.toLowerCase().includes('início') || line.toLowerCase().includes('start');
      const isEnd = line.toLowerCase().includes('fim') || line.toLowerCase().includes('end');
      
      return {
        text: line.trim(),
        type: isStart ? 'start' : isEnd ? 'end' : isDecision ? 'decision' : 'process'
      };
    });
    
    return { steps };
  }

  private categorizeEvent(description: string): string {
    const categories = {
      'contratual': ['contrato', 'assinatura', 'acordo', 'cláusula'],
      'processual': ['processo', 'ação', 'sentença', 'recurso', 'petição'],
      'pagamento': ['pagamento', 'valor', 'R$', 'parcela'],
      'prazo': ['prazo', 'vencimento', 'entrega', 'dias'],
      'problema': ['problema', 'erro', 'falha', 'inadimplência', 'atraso']
    };
    
    const lowerDesc = description.toLowerCase();
    
    for (const [category, keywords] of Object.entries(categories)) {
      if (keywords.some(keyword => lowerDesc.includes(keyword))) {
        return category;
      }
    }
    
    return 'geral';
  }

    private enhanceContent(input: string, metadata: Metadata): string {
    let enhanced = input;
    
    // Adicionar contexto baseado na complexidade
    if (metadata.complexity > 7) {
      enhanced = `CASO COMPLEXO - ANÁLISE DETALHADA NECESSÁRIA\n\n${enhanced}`;
    }
    
    // Adicionar informações sobre entidades encontradas
    if (metadata.entities.length > 0) {
      enhanced += `\n\nENTIDADES IDENTIFICADAS: ${metadata.entities.join(', ')}`;
    }
    
    // Adicionar cronologia se houver datas
    if (metadata.dates.length > 1) {
      enhanced += `\n\nCRONOLOGIA: ${metadata.dates.join(' → ')}`;
    }
    
    return enhanced;
  }

  postprocessHTML(html: string, context: GenerationContext): string {
    let processed = html;
    
    // Garantir estrutura mínima
    if (!processed.includes('max-w-')) {
      processed = `<div class="max-w-7xl mx-auto p-8 bg-white min-h-screen">${processed}</div>`;
    }
    
    // Adicionar meta-informações se necessário
    if (context.settings.includeLegend && !processed.includes('Legenda')) {
      processed = this.addLegend(processed, context);
    }
    
    // Otimizar para impressão se necessário
    if (context.settings.outputFormat === 'print') {
      processed = this.optimizeForPrint(processed);
    }
    
    // Validar e corrigir HTML
    processed = this.validateAndFixHTML(processed);
    
    return processed;
  }

  private addLegend(html: string, context: GenerationContext): string {
    const legend = `
    <div class="mt-12 p-6 bg-slate-50 rounded-xl border border-slate-200">
      <h3 class="font-semibold text-slate-700 mb-4 flex items-center">
        <span class="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
        Legenda e Informações Complementares
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
        <div>
          <p><strong>Tipo:</strong> ${context.template.title}</p>
          <p><strong>Complexidade:</strong> ${context.settings.complexity}</p>
        </div>
        <div>
          <p><strong>Estilo:</strong> ${context.settings.style}</p>
          <p><strong>Gerado em:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
        </div>
      </div>
    </div>`;
    
    return html.replace('</div>', `${legend}</div>`);
  }

  private optimizeForPrint(html: string): string {
    // Substituir cores muito escuras por versões mais claras
    return html
      .replace(/bg-slate-900/g, 'bg-slate-100')
      .replace(/text-white/g, 'text-slate-800')
      .replace(/bg-gradient-to-/g, 'bg-slate-50');
  }

  private validateAndFixHTML(html: string): string {
    // Verificar se há tags não fechadas básicas
    const openDivs = (html.match(/<div/g) || []).length;
    const closeDivs = (html.match(/<\/div>/g) || []).length;
    
    if (openDivs > closeDivs) {
      const diff = openDivs - closeDivs;
      html += '</div>'.repeat(diff);
    }
    
    return html;
  }
}