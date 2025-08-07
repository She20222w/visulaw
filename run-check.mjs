import { templates } from './src/data/templates.ts';
import masterPrompts from './src/prompts/index.ts';

console.log('🚀 Iniciando verificação de correspondência entre templates e prompts-mestre...');

const missingPrompts = templates.filter(template => {
  // Usando a lógica corrigida e simplificada: sempre buscar pelo ID.
  const promptKey = template.id;
  return !masterPrompts[promptKey];
});

if (missingPrompts.length > 0) {
  const missingList = missingPrompts.map(t => `ID: ${t.id}`).join('\n - ');
  console.error('❌ ERRO: Foram encontrados templates sem um prompt-mestre correspondente!');
  console.error('   Lista de templates com falha:\n - ' + missingList);
  // Lança um erro para que o processo termine com status de falha.
  process.exit(1);
} else {
  console.log('✅ SUCESSO: Todos os ' + templates.length + ' templates têm um prompt-mestre correspondente.');
  process.exit(0);
}
