export const colors = {
  primaryViolet: '#51439A',
  coral: '#E83F5D',
  warmOrange: '#F0783C',
  background: '#F7F9FC',
  surface: '#FFFFFF',
  primaryText: '#142B45',
  secondaryText: '#64748B',
  border: '#E2E8F0',
} as const;

export type ColorKey = keyof typeof colors;
