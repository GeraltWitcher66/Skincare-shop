// Mirror of the @theme tokens in src/styles.css, for the style guide.
export const colorTokens = [
  { group: 'Surfaces', items: [
    { name: 'page', hex: '#ebe6e2', use: 'Page background' },
    { name: 'surface', hex: '#ffffff', use: 'Cards, fields' },
    { name: 'surface-2', hex: '#f5f1ee', use: 'Packshot wells, subtle fills' },
    { name: 'sand', hex: '#ddd5cf', use: 'Skeletons, display numerals' },
    { name: 'line', hex: '#e7e1dc', use: 'Dividers' },
    { name: 'line-strong', hex: '#cbc1b9', use: 'Field and chip borders' },
  ] },
  { group: 'Ink', items: [
    { name: 'ink', hex: '#141210', use: 'Text, primary buttons' },
    { name: 'ink-2', hex: '#2c2825', use: 'Secondary text, hover' },
    { name: 'muted', hex: '#675e57', use: 'Supporting text (AA on white and page)' },
    { name: 'faint', hex: '#958b84', use: 'Hover borders only, never text' },
  ] },
  { group: 'Hero wall', items: [
    { name: 'hero-deep', hex: '#75695f', use: 'Behind white copy (AA)' },
    { name: 'hero', hex: '#9b8f86', use: 'Wall midtone' },
    { name: 'hero-light', hex: '#c4b9b1', use: 'Light falloff' },
  ] },
  { group: 'Accents', items: [
    { name: 'amber', hex: '#d39a3c', use: 'Serum, progress fills' },
    { name: 'amber-ink', hex: '#8a5a14', use: 'Text on amber-soft' },
    { name: 'amber-soft', hex: '#f6ead6', use: 'Badge fill' },
    { name: 'sage', hex: '#8fa58a', use: 'Centella leaf' },
    { name: 'success', hex: '#2f6b4f', use: 'Confirmations' },
    { name: 'success-soft', hex: '#e3efe8', use: 'Success fill' },
    { name: 'danger', hex: '#b3261e', use: 'Errors' },
    { name: 'danger-soft', hex: '#f8e3e1', use: 'Error fill' },
  ] },
]

export const typeScale = [
  { name: 'Display', className: 'text-[84px] font-semibold leading-[0.98] tracking-[-0.045em]', spec: '84 / 0.98, 600, -4.5%', sample: 'Daily dew' },
  { name: 'H1', className: 'text-[52px] font-semibold leading-[1.02] tracking-[-0.035em]', spec: '52 / 1.02, 600, -3.5%', sample: 'Everything we make' },
  { name: 'H2', className: 'text-[48px] font-medium leading-[1.05] tracking-[-0.03em]', spec: '48 / 1.05, 500, -3%', sample: 'Calmer skin' },
  { name: 'H3', className: 'text-[22px] font-medium tracking-[-0.02em]', spec: '22, 500, -2%', sample: 'Order summary' },
  { name: 'Price', className: 'text-[24px] font-semibold tracking-[-0.02em] tabular-nums', spec: '24, 600, tabular', sample: '$68.99' },
  { name: 'Lead', className: 'text-[17px] leading-[1.45]', spec: '17 / 1.45, 400', sample: 'Small-batch serums and balms built on centella.' },
  { name: 'Body', className: 'text-[16px]', spec: '16, 400', sample: 'Press three or four drops into skin after toner.' },
  { name: 'Small', className: 'text-[14px] text-muted', spec: '14, 400, muted', sample: 'Step 3 / Treat' },
  { name: 'Micro', className: 'text-[12px] text-muted', spec: '12, 400, muted', sample: '55 ml / 1.85 fl oz' },
]

export const spacing = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96]

export const radii = [
  { name: 'field', value: '18px' },
  { name: 'card', value: '30px' },
  { name: 'panel', value: '36px' },
  { name: 'hero', value: '48px' },
  { name: 'pill', value: '999px' },
]

export const shadows = [
  { name: 'card', value: 'var(--shadow-card)' },
  { name: 'float', value: 'var(--shadow-float)' },
  { name: 'hero', value: 'var(--shadow-hero)' },
  { name: 'drawer', value: 'var(--shadow-drawer)' },
]

export const motionTokens = [
  { name: 'ease-soft', value: 'cubic-bezier(0.22, 1, 0.36, 1)', use: 'Entrances, drawers, hovers' },
  { name: 'ease-spring', value: 'cubic-bezier(0.34, 1.56, 0.64, 1)', use: 'Icon nudges' },
  { name: 'rise', value: '700ms ease-soft', use: 'Page and hero entrances' },
  { name: 'float', value: '7s ease-in-out loop', use: 'Pipette and packshots' },
  { name: 'drip', value: '3.2s ease-soft loop', use: 'Serum drop' },
  { name: 'shimmer', value: '1.6s linear loop', use: 'Skeletons' },
]
