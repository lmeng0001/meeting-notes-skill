import { readFile } from 'node:fs/promises';
export const name = 'meeting-notes-demo-provider';
export const inject = ['skills'];
export async function apply(ctx) {
  const file = await readFile(new URL('./SKILL.md', import.meta.url), 'utf8');
  const content = file.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
  ctx.skills.register({ name: 'meeting-notes-demo', description: '当用户要求把会议记录或会议对话整理为会议纪要时使用。', source: 'runtime', content });
}

