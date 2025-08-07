import { describe, it, expect } from 'vitest';
import { templates } from './templates';
import masterPrompts from '../prompts';
import { Template } from '../types';

describe('Validação de correspondência entre templates e prompts-mestre', () => {
  it('Todos os templates devem ter um prompt-mestre correspondente', () => {
    const missingPrompts = templates.filter((template: Template) => {
      const promptKey = template.prompt || template.id;
      return !(masterPrompts as any)[promptKey];
    });
    if (missingPrompts.length > 0) {
      const missingList = missingPrompts.map((t: Template) => `${t.id} (prompt: ${t.prompt})`).join(', ');
      throw new Error(`Templates sem prompt-mestre correspondente: ${missingList}`);
    }
    expect(missingPrompts.length).toBe(0);
  });
}); 