import { MasterPrompt } from '../types';

// Objeto para armazenar todos os prompts mestres carregados dinamicamente
const masterPrompts: Record<string, MasterPrompt> = {};

// Usar import.meta.glob para importar todos os arquivos .ts dentro do diretório de prompts
// O 'eager: true' garante que os módulos sejam carregados imediatamente
const promptModules = import.meta.glob('./**/*.ts', { eager: true });

// Iterar sobre os módulos carregados e popular o objeto masterPrompts
for (const path in promptModules) {
  const module = promptModules[path] as Record<string, unknown>;
  const fileName = path.split('/').pop()?.replace('.ts', '');

  if (fileName) {
    // O nome do prompt no objeto será o nome do arquivo
    // O conteúdo é o que é exportado do arquivo (espera-se um MasterPrompt)
    // Assumimos que cada arquivo exporta um objeto de prompt com o mesmo nome do arquivo (camelCase)
    const promptKey = fileName.replace(/-(\w)/g, (_, c) => c.toUpperCase());
    const promptObject = module[promptKey];

    if (promptObject) {
        // O ID do prompt será o nome do arquivo (kebab-case)
        masterPrompts[fileName] = promptObject as MasterPrompt;
    } else {
        console.warn(`[Prompt Loader] Nenhum prompt exportado encontrado em: ${path}`);
    }
  }
}

console.log('🔥 Prompts carregados dinamicamente:', Object.keys(masterPrompts));

export default masterPrompts;
