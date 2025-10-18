// Minimal Sanity client using fetch + GROQ. Works in the browser without bundlers.
// Depends on window.SANITY_CONFIG being defined (see assets/js/sanity-config.js).

(function(global){
  const cfg = (global.SANITY_CONFIG || {});

  function getBaseUrl() {
    if (!cfg.projectId || !cfg.dataset) return null;
    const version = cfg.apiVersion || '2023-10-01';
    return `https://${cfg.projectId}.api.sanity.io/${version}/data/query/${cfg.dataset}`;
  }

  async function groqQuery(query, params) {
    const base = getBaseUrl();
    if (!base) {
      const err = new Error('Missing Sanity configuration (projectId/dataset).');
      err.code = 'CONFIG_MISSING';
      throw err;
    }
    const url = new URL(base);
    url.searchParams.set('query', query);
    if (params && Object.keys(params).length) {
      url.searchParams.set('params', JSON.stringify(params));
    }
    const headers = {};
    if (cfg.token) {
      headers['Authorization'] = `Bearer ${cfg.token}`;
    }

    const res = await fetch(url.toString(), {
      headers,
      cache: cfg.useCdn ? 'force-cache' : 'no-store'
    });

    if (!res.ok) {
      const text = await res.text().catch(()=> '');
      const err = new Error(`Sanity query failed: ${res.status} ${res.statusText} ${text}`);
      err.code = 'SANITY_HTTP_ERROR';
      throw err;
    }

    const data = await res.json();
    return data.result;
  }

  function imageUrlFromRef(ref, {width} = {}) {
    // Sanity image ref: image-<assetId>-<dimensions>-<format>
    // Example: image-abc123-1200x800-jpg
    if (!ref || typeof ref !== 'string') return '';
    const parts = ref.split('-');
    if (parts.length < 4) return '';
    const assetId = parts[1];
    const dims = parts[2];
    const format = parts[3];
    // Construct standard CDN URL
    // https://cdn.sanity.io/images/<projectId>/<dataset>/<assetId>-<dims>.<format>?w=...
    let url = `https://cdn.sanity.io/images/${cfg.projectId}/${cfg.dataset}/${assetId}-${dims}.${format}`;
    if (width) {
      url += `?w=${width}`;
    }
    return url;
  }

  // Public API
  const SanityClient = {
    groqQuery,
    imageUrlFromRef,
    async listPosts({page = 1, pageSize = 5, tag} = {}) {
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      let filter = "*[_type == 'post' && defined(slug.current)]";
      const params = {};
      if (tag) {
        filter = "*[_type == 'post' && defined(slug.current) && $tag in tags]";
        params.tag = tag;
      }
      const query = `${filter} | order(publishedAt desc)[${start}...${end}]{
        _id,
        title,
        'slug': slug.current,
        excerpt,
        publishedAt,
        tags,
        'heroImage': coalesce(hero.asset._ref, mainImage.asset._ref)
      }`;
      return groqQuery(query, params);
    },
    async countPosts({tag} = {}) {
      let q = "count(*[_type == 'post' && defined(slug.current)])";
      const params = {};
      if (tag) {
        q = "count(*[_type == 'post' && defined(slug.current) && $tag in tags])";
        params.tag = tag;
      }
      const count = await groqQuery(q, params).catch(()=>0);
      return (typeof count === 'number') ? count : 0;
    },
    async getPostBySlug(slug) {
      const query = `*[_type == 'post' && slug.current == $slug][0]{
        _id,
        title,
        'slug': slug.current,
        excerpt,
        publishedAt,
        tags,
        hero{asset{_ref}, alt},
        mainImage{asset{_ref}, alt},
        body
      }`;
      const params = {slug};
      const result = await groqQuery(query, params);
      return result;
    }
  };

  global.SanityClient = SanityClient;
})(window);
