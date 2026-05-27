const palette = [
  'var(--green-br)',
  'var(--yellow-br)',
  'var(--blue-br)',
  'var(--magenta-br)',
  'var(--cyan-br)',
  'var(--red-br)',
];

export function tagColor(tag: string): string {
  let h = 0;
  for (let i = 0; i < tag.length; i++) h = (h * 31 + tag.charCodeAt(i)) >>> 0;
  return palette[h % palette.length];
}
