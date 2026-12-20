// Здесь меняется всё основное: название, рубрики и ссылки на соцсети.
export const site = {
  name: 'sma11ta1k',
  description: 'Мысли, тексты, статьи и музыка.',
};
// Вставь сюда свои ссылки. Пустые не показываются.
export const social = {
  youtube: '',
  telegram: '',
  twitch: '',
};
export const categories = {
  mysli: { name: 'Мысли', icon: '✦' },
  teksty: { name: 'Тексты', icon: '¶' },
  muzyka: { name: 'Музыка', icon: '♪' },
  stati: { name: 'Статьи', icon: '§' },
} as const;
export type CategoryKey = keyof typeof categories;
export const fmt = (d: Date) => d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
