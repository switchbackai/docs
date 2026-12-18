// Shows each picture in the theme of the page (EPD-918). A page names one
// picture, `x.png`. When `x-dark.png` is beside it, this adds the dark picture
// after it, and theme.css shows the one that matches `data-theme`. Astro loads
// both lazily, so the browser fetches only the one that is shown.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { visit } from 'unist-util-visit';

const darkName = (url) => url.replace(/(\.[a-z]+)$/i, '-dark$1');

export function remarkThemeImages() {
  return (tree, file) => {
    const pagePath = file.path ?? file.history?.[0];
    if (!pagePath) return;
    visit(tree, 'image', (node, index, parent) => {
      if (!parent || index === undefined || /^[a-z]+:|^\//i.test(node.url)) return;
      const dark = darkName(node.url);
      if (!existsSync(path.resolve(path.dirname(pagePath), dark))) return;
      node.data = { ...node.data, hProperties: { className: ['light-only'] } };
      parent.children.splice(index + 1, 0, {
        ...node,
        url: dark,
        data: { hProperties: { className: ['dark-only'] } },
      });
      return index + 2;
    });
  };
}
