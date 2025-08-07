# Guia de Reconstrução da Lógica dos Templates Visual Law

## Objetivo
Reconstruir, padronizar e garantir o funcionamento da lógica de geração de todos os templates do Visual Law, mantendo a UI existente e utilizando a documentação e exemplos já presentes no projeto.

---

## Passo a Passo do Raciocínio

### 1. **Listar Todos os Templates**
- Levantar todos os templates existentes, organizando por categoria e nome, conforme a estrutura do projeto.

### 2. **Verificar Existência do Prompt-Mestre**
- Para cada template, verificar se já existe um arquivo de prompt-mestre (MasterPrompt) na pasta correspondente.
- Se existir, revisar e padronizar conforme os critérios abaixo.
- Se não existir, criar do zero.

### 3. **Analisar Propósito e Documentação**
- Ler a documentação do projeto e o nome do template para entender o objetivo de cada template (ex: linha do tempo, checklist, fluxograma, etc).
- Se necessário, analisar exemplos de uso ou instruções no README.md ou arquivos de documentação.

### 4. **Definir Campos de Entrada**
- Identificar quais informações o usuário precisa fornecer para gerar o resultado do template.
- Definir os campos de entrada (`inputFields`) com nome, tipo e label amigável, mantendo compatibilidade com a UI.

### 5. **Escrever o Prompt-Mestre**
- Criar (ou revisar) o arquivo TypeScript exportando um objeto MasterPrompt com:
  - `title`: Nome do template.
  - `description`: Descrição clara do que o template gera.
  - `inputFields`: Lista dos campos de entrada.
  - `generatePrompt`: Função que recebe os inputs e retorna o prompt final para a IA, com instruções detalhadas e específicas para o resultado visual law desejado.
  - (Opcional) `outputFormat` ou instruções de formatação, se necessário.

### 6. **Padronizar e Garantir Qualidade**
- Garantir que o prompt seja claro, objetivo e oriente a IA a gerar o resultado no formato visual law esperado (ex: tabelas, fluxogramas, quadros, listas, etc).
- Manter a estrutura dos campos para que a UI funcione sem alterações.

### 7. **Testar a Geração**
- Simular a geração do template preenchendo os campos e verificando se o resultado é produzido corretamente.
- Ajustar o prompt se necessário para garantir clareza e utilidade do resultado.

### 8. **Documentar Alterações**
- Atualizar o README.md da pasta correspondente com um resumo da lógica implementada para cada template, evitando duplicidade de informações.

### 9. **Repetir para Todos os Templates**
- Repetir os passos acima para cada template, até que todos estejam padronizados, funcionais e documentados.

---

## Observações Importantes

- **Não alterar a UI**: A lógica de geração deve ser compatível com a interface já existente.
- **Organização**: Se algum arquivo antigo se tornar obsoleto, sugerir sua exclusão para manter o ambiente limpo.
- **Documentação**: Sempre documentar as alterações no README.md da pasta do template.
- **Padronização**: Seguir o mesmo padrão de estrutura para todos os arquivos de prompt-mestre.

---

## Exemplo de Estrutura de um Prompt-Mestre

```ts
import { MasterPrompt } from '../../types';

const nomeDoTemplatePrompt: MasterPrompt = {
  title: "Título do Template",
  description: "Descrição clara do que o template gera.",
  inputFields: [
    { name: "campo1", type: "text", label: "Campo 1" },
    { name: "campo2", type: "textarea", label: "Campo 2" }
  ],
  generatePrompt: (inputs) => `
    Instrução detalhada para a IA, usando os campos fornecidos: ${inputs["campo1"]}, ${inputs["campo2"]}.
    Especifique o formato visual law desejado.
  `
};

export default nomeDoTemplatePrompt;
```

---

Com este guia, é possível implementar autonomamente a reconstrução da lógica de todos os templates, garantindo padronização, clareza e funcionamento correto em todo o sistema. 