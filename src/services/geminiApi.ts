import { GenerationContext, Template, GenerationSettings } from '../types';
import { PromptEngine } from './promptEngine';
import { ContentProcessor } from './contentProcessor';
import { withCache } from './cache';

export class GeminiApiService {
  private baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models';
  private promptEngine = new PromptEngine();
  private contentProcessor = new ContentProcessor();

  async generateVisual(
    template: Template,
    userInput: string,
    apiKey: string,
    model: string = 'gemini-2.0-flash-exp',
    settings: GenerationSettings
  ): Promise<string> {
    try {
      // Pré-processar o conteúdo
      const preprocessedData = this.contentProcessor.preprocessInput(userInput, template.outputType);
      
      // Criar contexto de geração
      const context: GenerationContext = {
        template,
        userInput,
        settings,
        preprocessedData,
        metadata: preprocessedData.metadata
      };

      // Gerar prompt otimizado
      const optimizedPrompt = this.promptEngine.generatePrompt(context);
      
      console.log('🚀 Gerando com prompt otimizado:', {
        model,
        complexity: preprocessedData.metadata.complexity,
        entities: preprocessedData.metadata.entities.length,
        style: settings.style
      });

      // Configuração avançada baseada no modelo
      const generationConfig = this.getModelConfig(model, preprocessedData.metadata.complexity);

      // Chave de cache baseada no template, prompt e configurações
      const cacheKey = `${template.id}-${model}-${JSON.stringify(settings)}-${optimizedPrompt}`;

      return await withCache(cacheKey, async () => {
        const response = await fetch(`${this.baseUrl}/${model}:generateContent`, {
        method: 'POST',
        headers: {
                    'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: optimizedPrompt
            }]
          }],
          generationConfig,
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_NONE"
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH", 
              threshold: "BLOCK_NONE"
            },
            {
              category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
              threshold: "BLOCK_NONE"
            },
            {
              category: "HARM_CATEGORY_DANGEROUS_CONTENT",
              threshold: "BLOCK_NONE"
            }
          ]
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        let errorMessage = `Erro na API (${response.status})`;
        console.error('❌ Detalhes do erro da API:', errorData);
        
        if (errorData.error?.message) {
          errorMessage = errorData.error.message;
          
          // Mensagens de erro mais amigáveis
          if (errorMessage.includes('API_KEY_INVALID')) {
            errorMessage = 'Chave da API inválida. Verifique se você inseriu a chave correta do Google AI Studio.';
          } else if (errorMessage.includes('QUOTA_EXCEEDED')) {
            errorMessage = 'Cota da API excedida. Tente novamente mais tarde ou verifique seu plano.';
          } else if (errorMessage.includes('MODEL_NOT_FOUND')) {
            errorMessage = 'Modelo não encontrado. Tente usar gemini-1.5-pro ou gemini-1.5-flash.';
          }
        }
        
        throw new Error(errorMessage);
      }

      const data = await response.json();
      
      if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        throw new Error('Resposta inválida da API. Tente novamente com um prompt diferente.');
      }

      let generatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!generatedText) {
        throw new Error('Resposta inválida da API: conteúdo não encontrado.');
      }
      
      // Pós-processar o HTML gerado
      generatedText = this.contentProcessor.postprocessHTML(generatedText, context);
      
      // Extrair e limpar HTML
      const cleanHTML = this.extractAndCleanHTML(generatedText);
      
      console.log('✅ Geração concluída com sucesso');
          
          return cleanHTML;
        });
      
    } catch (error) {
      console.error('❌ Erro na geração:', error);
      throw new Error(error instanceof Error ? error.message : 'Falha ao gerar conteúdo visual');
    }
  }

  private getModelConfig(model: string, complexity: number) {
    const baseConfig = {
      temperature: 0.3,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 8192,
    };

    // Ajustar configuração baseada no modelo e complexidade
    if (model.includes('2.5-pro')) {
      return {
        ...baseConfig,
        temperature: 0.2, // Mais determinístico para o modelo mais avançado
        maxOutputTokens: 12000, // Mais tokens para conteúdo complexo
      };
    }

    if (model.includes('2.0-flash')) {
      return {
        ...baseConfig,
        temperature: complexity > 7 ? 0.2 : 0.3,
        maxOutputTokens: complexity > 7 ? 10000 : 8192,
      };
    }

    // Configuração padrão para outros modelos
    return {
      ...baseConfig,
      temperature: complexity > 5 ? 0.2 : 0.4,
      maxOutputTokens: complexity > 5 ? 6000 : 4000,
    };
  }

  private extractAndCleanHTML(text: string): string {
    // Tentar extrair HTML de diferentes formatos
    const patterns = [
      /```html\n?([\s\S]*?)\n?```/i,
      /```\n?([\s\S]*?)\n?```/,
      /<div[\s\S]*?<\/div>/i,
      /<html[\s\S]*?<\/html>/i,
      /<!DOCTYPE[\s\S]*?<\/html>/i
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) {
        return this.cleanHTML(match[1] || match[0]);
      }
    }

    // Se não encontrar padrões específicos, assumir que todo o texto é HTML
    return this.cleanHTML(text);
  }

  private cleanHTML(html: string): string {
    return html
      .trim()
      .replace(/^\s*```html?\s*/i, '')
      .replace(/\s*```\s*$/i, '')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/\n\s*\n\s*\n/g, '\n\n') // Remover quebras de linha excessivas
      .trim();
  }
}
