import React, { useState, useRef } from 'react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { $generateHtmlFromNodes } from '@lexical/html';
import { FORMAT_TEXT_COMMAND } from 'lexical';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $getRoot, $getSelection } from 'lexical';
import { SimpleImageNode, $createSimpleImageNode } from './ImageNode';

function insertImage(editor, url) {
  editor.update(() => {
    const selection = $getSelection();
    const imageNode = $createSimpleImageNode(url);
    selection.insertNodes([imageNode]);
  });
}

function Toolbar() {
  const [editor] = useLexicalComposerContext();
  const fileInputRef = useRef();

  const handleImageUrl = () => {
    const url = window.prompt('Podaj adres URL obrazka:');
    if (url) {
      insertImage(editor, url);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);

    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    if (data.url) {
      insertImage(editor, data.url);
    } else {
      alert('Błąd podczas uploadu obrazka');
    }
    e.target.value = '';
  };

  return (
    <div className="editor-toolbar">
      <button type="button" onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold')}>
        <b>B</b>
      </button>
      <button type="button" onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic')}>
        <i>I</i>
      </button>
      <button type="button" onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline')}>
        <u>U</u>
      </button>
      <button type="button" onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'strikethrough')}>
        <s>S</s>
      </button>
      <button type="button" onClick={handleImageUrl}>🖼️ URL</button>
      <button type="button" onClick={() => fileInputRef.current.click()}>🖼️ Upload</button>
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={handleImageUpload}
      />
    </div>
  );
}

const theme = {
  paragraph: 'editor-paragraph',
};

const editorConfig = {
  theme,
  onError(error) {
    throw error;
  },
  nodes: [SimpleImageNode], // <-- dodaj node obrazka
};

const BlogForm = ({ post, onSave, onCancel }) => {
  const [title, setTitle] = useState(post.title || '');
  const [content, setContent] = useState(post.content || '');

  const handleEditorChange = (editorState, editor) => {
    editor.update(() => {
      const htmlString = $generateHtmlFromNodes(editor, null);
      setContent(htmlString);
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('Tytuł i treść są wymagane!');
      return;
    }
    onSave({ ...post, title, content });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Tytuł:</label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Treść:</label>
        <LexicalComposer initialConfig={editorConfig}>
          <Toolbar />
          <RichTextPlugin
            contentEditable={<ContentEditable className="editor-content" />}
            placeholder={<div style={{ color: '#aaa' }}>Wpisz treść posta...</div>}
          />
          <HistoryPlugin />
          <OnChangePlugin onChange={handleEditorChange} />
        </LexicalComposer>
      </div>
      <button type="submit">Zapisz</button>
      <button type="button" onClick={onCancel}>Anuluj</button>
    </form>
  );
};

export default BlogForm;



