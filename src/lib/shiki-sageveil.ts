import { sageveil } from '@sageveil/css';

const { base } = sageveil.ansi;
const { dim, muted, overlay } = sageveil.extras;

const fg = base.white;
const red = base.red;
const green = base.green;
const yellow = base.yellow;
const blue = base.blue;
const magenta = base.magenta;
const cyan = base.cyan;
const bg = overlay;

export const sageveilShiki = {
  name: 'sageveil',
  type: 'dark' as const,
  displayName: 'Sageveil',
  semanticHighlighting: true,
  semanticTokenColors: {},
  colors: {
    'editor.background': bg,
    'editor.foreground': fg,
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
      settings: { foreground: dim, fontStyle: 'italic' },
    },
    {
      scope: ['keyword', 'storage.type', 'storage.modifier', 'keyword.control', 'keyword.other'],
      settings: { foreground: red },
    },
    {
      scope: ['string', 'string.quoted', 'string.template'],
      settings: { foreground: green },
    },
    {
      scope: ['constant.numeric', 'constant.language', 'constant.character.escape'],
      settings: { foreground: yellow },
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'meta.function-call.generic',
        'meta.function-call',
      ],
      settings: { foreground: blue },
    },
    {
      scope: [
        'entity.name.type',
        'entity.name.class',
        'support.type',
        'support.class',
        'storage.type.class',
      ],
      settings: { foreground: cyan },
    },
    {
      scope: ['variable', 'variable.other', 'variable.parameter'],
      settings: { foreground: fg },
    },
    {
      scope: [
        'variable.other.property',
        'variable.other.object.property',
        'meta.object-literal.key',
      ],
      settings: { foreground: magenta },
    },
    {
      scope: ['keyword.operator', 'punctuation', 'meta.brace', 'meta.delimiter'],
      settings: { foreground: muted },
    },
    {
      scope: ['entity.other.attribute-name', 'entity.name.tag'],
      settings: { foreground: yellow },
    },
    {
      scope: ['markup.heading'],
      settings: { foreground: blue, fontStyle: 'bold' },
    },
    { scope: ['markup.bold'], settings: { fontStyle: 'bold' } },
    { scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
    {
      scope: ['markup.inserted'],
      settings: { foreground: green },
    },
    {
      scope: ['markup.deleted'],
      settings: { foreground: red },
    },
    {
      scope: ['markup.changed'],
      settings: { foreground: yellow },
    },
    {
      scope: ['punctuation.definition.string', 'punctuation.definition.template-expression'],
      settings: { foreground: green },
    },
  ],
};
