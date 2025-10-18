// Very small portable text to HTML renderer for common block types
// Supports: block (paragraph, h1-h4), strong/em/link marks, lists, code, images (from asset ref)
(function(global){
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function renderChildren(children, markDefs = []) {
    if (!Array.isArray(children)) return '';
    return children.map(child => {
      if (child._type === 'span') {
        let text = escapeHtml(child.text || '');
        if (Array.isArray(child.marks)) {
          child.marks.forEach(mark => {
            if (mark === 'strong') text = `<strong>${text}</strong>`;
            else if (mark === 'em') text = `<em>${text}</em>`;
            else {
              const def = markDefs.find(d => d._key === mark);
              if (def && def._type === 'link' && def.href) {
                const href = escapeHtml(def.href);
                text = `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
              }
              if (def && def._type === 'internalLink' && def.reference && def.reference.slug && def.reference.slug.current) {
                const href = `./article.html?slug=${encodeURIComponent(def.reference.slug.current)}`;
                text = `<a href="${href}">${text}</a>`;
              }
            }
          });
        }
        return text;
      } else if (child._type === 'image') {
        const ref = child.asset && (child.asset._ref || child.asset._id);
        if (global.SanityClient && ref) {
          const url = global.SanityClient.imageUrlFromRef(ref, {width: 1000});
          const alt = escapeHtml(child.alt || '');
          if (url) return `<figure><img src="${url}" alt="${alt}"></figure>`;
        }
        return '';
      }
      return '';
    }).join('');
  }

  function renderBlock(block) {
    if (!block || block._type !== 'block') return '';
    const text = renderChildren(block.children, block.markDefs);
    const style = block.style || 'normal';
    switch(style) {
      case 'h1': return `<h1>${text}</h1>`;
      case 'h2': return `<h2>${text}</h2>`;
      case 'h3': return `<h3>${text}</h3>`;
      case 'h4': return `<h4>${text}</h4>`;
      case 'blockquote': return `<blockquote>${text}</blockquote>`;
      default: return `<p>${text}</p>`;
    }
  }

  function renderList(listItems, level = 1) {
    if (!Array.isArray(listItems) || listItems.length === 0) return '';
    const first = listItems[0];
    const listTag = first.listItem === 'number' ? 'ol' : 'ul';
    const itemsHtml = listItems.map(li => `<li>${renderChildren(li.children, li.markDefs)}</li>`).join('');
    return `<${listTag}>${itemsHtml}</${listTag}>`;
  }

  function groupListItems(blocks) {
    const out = [];
    let buffer = [];
    blocks.forEach(b => {
      if (b._type === 'block' && b.listItem) {
        if (buffer.length === 0) buffer.push(b);
        else if (buffer[0].listItem === b.listItem) buffer.push(b);
        else {
          out.push({type: 'list', items: buffer});
          buffer = [b];
        }
      } else {
        if (buffer.length) {
          out.push({type: 'list', items: buffer});
          buffer = [];
        }
        out.push({type: 'block', value: b});
      }
    });
    if (buffer.length) out.push({type: 'list', items: buffer});
    return out;
  }

  function toHTML(blocks) {
    if (!Array.isArray(blocks)) return '';
    const grouped = groupListItems(blocks);
    return grouped.map(item => {
      if (item.type === 'list') return renderList(item.items);
      if (item.type === 'block') return renderBlock(item.value);
      if (item.value && item.value._type === 'image') {
        const ref = item.value.asset && (item.value.asset._ref || item.value.asset._id);
        if (global.SanityClient && ref) {
          const url = global.SanityClient.imageUrlFromRef(ref, {width: 1200});
          const alt = escapeHtml(item.value.alt || '');
          if (url) return `<figure><img src="${url}" alt="${alt}"></figure>`;
        }
        return '';
      }
      if (item.value && item.value._type === 'code') {
        const code = escapeHtml(item.value.code || '');
        return `<pre><code>${code}</code></pre>`;
      }
      return '';
    }).join('\n');
  }

  global.PortableText = {toHTML};
})(window);
