/**
 * Palet warna untuk tampilan "Aurora Glass".
 * Semua nilai di sini hanya dipakai untuk styling, bukan logika aplikasi.
 */

export const Palette = {
  background: '#060913',
  backgroundMid: '#0D1030',
  backgroundDeep: '#04131C',
  text: '#F6F7FF',
  textMuted: 'rgba(246, 247, 255, 0.66)',
  textFaint: 'rgba(246, 247, 255, 0.45)',
  glass: 'rgba(255, 255, 255, 0.07)',
  glassStrong: 'rgba(255, 255, 255, 0.12)',
  border: 'rgba(255, 255, 255, 0.14)',
  borderStrong: 'rgba(255, 255, 255, 0.24)',
  pink: '#FF4D8D',
  cyan: '#3BE0FF',
  violet: '#8B5CF6',
  mint: '#2EE6C5',
  amber: '#FFB454',
  overlay: 'rgba(4, 7, 16, 0.28)',
  shadow: 'rgba(0, 0, 0, 0.45)',
} as const;

export const Gradients = {
  screen: 'linear-gradient(160deg, #060913 0%, #0D1030 48%, #04131C 100%)',
  primary: 'linear-gradient(120deg, #FF4D8D 0%, #8B5CF6 52%, #3BE0FF 100%)',
  pink: 'linear-gradient(135deg, #FF4D8D 0%, #8B5CF6 100%)',
  cyan: 'linear-gradient(135deg, #3BE0FF 0%, #2EE6C5 100%)',
  mint: 'linear-gradient(135deg, #2EE6C5 0%, #3BE0FF 100%)',
  violet: 'linear-gradient(135deg, #8B5CF6 0%, #FF4D8D 100%)',
} as const;

export const Radii = {
  card: 24,
  button: 18,
  tile: 16,
  pill: 999,
} as const;
