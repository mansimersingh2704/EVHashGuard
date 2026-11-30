import React from 'react';
import { CodeBlock } from './CodeBlock';

interface JsonViewerProps {
  data: any;
  maxHeight?: string;
  title?: string;
  className?: string;
}

export const JsonViewer: React.FC<JsonViewerProps> = ({
  data,
  maxHeight = 'max-h-96',
  title = 'JSON Payload',
  className = '',
}) => {
  return (
    <CodeBlock
      code={data}
      language="json"
      maxHeight={maxHeight}
      title={title}
      className={className}
    />
  );
};
