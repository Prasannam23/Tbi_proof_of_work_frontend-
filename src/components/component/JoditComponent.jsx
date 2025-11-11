'use client';

import React, { useRef, useMemo, useEffect, useState } from 'react';

const JoditComponent = ({ placeholder, content, setContent }) => {
  const editor = useRef(null);
  const [JoditEditor, setJoditEditor] = useState(null);

  useEffect(() => {
    import('jodit-react').then((module) => {
      setJoditEditor(() => module.default);
    });
  }, []);

  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder || 'Start typing...',
      buttons: [
        'bold',
        'italic',
        'underline',
        'strikethrough',
        'ul',
        'ol',
        'outdent',
        'indent',
        'font',
        'fontsize',
        'brush',
        'paragraph',
        'align',
        'undo',
        'redo',
        'hr',
        'eraser',
        'copyformat',
        'fullsize',
        'source'
      ]
    }),
    [placeholder],
  );

  if (!JoditEditor) {
    return (
      <div className="border rounded-md p-4 bg-gray-50">
        <p className="text-gray-500">Loading editor...</p>
      </div>
    );
  }

  return (
    <JoditEditor
      ref={editor}
      value={content}
      config={config}
      tabIndex={1}
      onBlur={newContent => setContent(newContent)}
    />
  );
};

export default JoditComponent;
