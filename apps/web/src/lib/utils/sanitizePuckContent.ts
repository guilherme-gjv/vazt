type PuckNode = {
  type: string;
  props?: Record<string, any>;
};

type PuckData = {
  root?: {
    props?: Record<string, any>;
  };
  content?: PuckNode[];
  zones?: Record<string, PuckNode[]>;
};

const escapeHtml = (value: string) => {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

export function puckToHtml(data: PuckData): string {
  if (!data?.content?.length) {
    return '';
  }

  const renderNode = (node: PuckNode): string => {
    const props = node.props || {};

    switch (node.type) {
      case 'Heading': {
        const level = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(props.level)
          ? props.level
          : 'h2';

        const text = escapeHtml(props.text || '');
        const alignment = props.alignment
          ? ` style="text-align:${props.alignment}"`
          : '';

        return `<${level}${alignment}>${text}</${level}>`;
      }

      case 'Paragraph': {
        const text = escapeHtml(props.text || '');
        return `<p>${text}</p>`;
      }

      default:
        return '';
    }
  };

  return data.content.map(renderNode).join('\n');
}
