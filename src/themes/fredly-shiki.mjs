/**
 * Fredly VS Code theme adapted for web code blocks.
 * The original comment color (#546E7A) is brightened for WCAG AA contrast.
 */
export default {
  name: 'fredly-web',
  type: 'dark',
  colors: {
    'editor.background': '#263238',
    'editor.foreground': '#EEFFFF',
  },
  tokenColors: [
    {
      name: 'Global settings',
      settings: { background: '#263238', foreground: '#EEFFFF' },
    },
    {
      name: 'Comments',
      scope: ['comment', 'punctuation.definition.comment', 'string.quoted.docstring'],
      settings: { foreground: '#B0BEC5', fontStyle: 'italic' },
    },
    {
      name: 'Strings',
      scope: ['string', 'string.quoted', 'string.template'],
      settings: { foreground: '#C3E88D' },
    },
    {
      name: 'Keywords and punctuation',
      scope: [
        'keyword',
        'modifier',
        'storage.control',
        'variable.language.this',
        'constant.language',
        'punctuation',
        'constant.other.symbol',
      ],
      settings: { foreground: '#89DDFF' },
    },
    {
      name: 'Numbers and operators',
      scope: ['constant.numeric', 'keyword.operator', 'keyword.other'],
      settings: { foreground: '#F78C6C' },
    },
    {
      name: 'Functions',
      scope: ['entity.name.function', 'support.function', 'meta.function-call'],
      settings: { foreground: '#82AAFF' },
    },
    {
      name: 'Storage and language features',
      scope: ['storage.type', 'storage.modifier', 'support.module', 'support.node'],
      settings: { foreground: '#C792EA' },
    },
    {
      name: 'Types and classes',
      scope: [
        'support.type',
        'entity.name.type',
        'entity.name.type.class',
        'entity.other.inherited-class',
        'support.class',
      ],
      settings: { foreground: '#FFCB6B' },
    },
    {
      name: 'Properties and modules',
      scope: [
        'variable.object.property',
        'support.type.property-name',
        'meta.object-literal.key',
        'entity.name.tag.yaml',
      ],
      settings: { foreground: '#F07178' },
    },
    {
      name: 'Invalid and deprecated',
      scope: ['invalid', 'invalid.illegal', 'invalid.deprecated'],
      settings: { foreground: '#263238', background: '#F07178' },
    },
  ],
};
