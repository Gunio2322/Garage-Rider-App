import { DecoratorNode } from 'lexical';

export class SimpleImageNode extends DecoratorNode {
  static getType() {
    return 'simple-image';
  }

  static clone(node) {
    return new SimpleImageNode(node.__src, node.__key);
  }

  constructor(src, key) {
    super(key);
    this.__src = src;
  }

  createDOM() {
    const img = document.createElement('img');
    img.src = this.__src;
    img.style.maxWidth = '100%';
    img.style.display = 'block';
    img.alt = '';
    return img;
  }

  updateDOM() {
    return false;
  }

  static importJSON(serializedNode) {
    return new SimpleImageNode(serializedNode.src);
  }

  exportJSON() {
    return {
      type: 'simple-image',
      src: this.__src,
      version: 1,
    };
  }
}

export function $createSimpleImageNode(src) {
  return new SimpleImageNode(src);
}