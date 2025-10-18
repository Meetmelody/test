# Sanity CMS Blog Integration (Client-side)

This repository now includes a minimal, client-side blog that reads content from Sanity CMS using GROQ and the public HTTP API. It requires no bundlers or frameworks – just static HTML, CSS and JavaScript.

Folders added:
- blog/ – Blog list and article pages (index.html and article.html)
- assets/js – Sanity client and Portable Text renderer
- assets/css – Basic blog styles
- data/ – Sample fallback content
- sanity/ – Sanity Studio schema and desk structure you can copy into a Studio

Quick start
- Open blog/index.html in a browser to see the blog list.
- By default, if Sanity is not configured, the pages fall back to data/sample-posts.json.
- To connect to your Sanity project, edit assets/js/sanity-config.js and fill in your projectId, dataset, apiVersion (optional) and token (optional).

Configuring Sanity
1) Create a Sanity project and Studio
- Install the Sanity CLI (Node.js required):
  npm create sanity@latest
  # or
  npm install -g sanity
  sanity init
- Choose “Create new project” (or use an existing one), select a dataset (e.g. production), and create a new Studio.
- Deploy the Studio if you want a hosted Studio on sanity.studio:
  sanity deploy

2) Add the blog schema
- Copy the contents of the sanity/ folder from this repo into your Studio project (usually into ./schemas/ and root config):
  - sanity/schemas/post.js -> <your-studio>/schemas/post.js
  - sanity/schemas/index.js -> <your-studio>/schemas/index.js (export your schema types)
  - sanity/deskStructure.js -> <your-studio>/deskStructure.js (optional)
  - sanity/sanity.config.ts -> <your-studio>/sanity.config.ts (if you started a TypeScript Studio)
- Make sure your Studio’s sanity.config.* references the schema types and, optionally, the desk structure.
- Start your Studio locally and publish some posts:
  sanity dev

3) Get your credentials
- Project ID and Dataset: Visible in sanity.config.*, in the Studio Manage Project UI, or via CLI.
- API Version: We use 2023-10-01 by default; you can change it in assets/js/sanity-config.js.
- Token (optional): Only needed for private datasets or to read drafts. Create a token in “Manage Project” -> “API” -> “Tokens”. Give it the minimal read scopes.

4) Configure the static site
- Edit assets/js/sanity-config.js and set:
  window.SANITY_CONFIG = {
    projectId: 'yourProjectId',
    dataset: 'production',
    apiVersion: '2023-10-01',
    useCdn: true,
    token: '' // Optional; required if dataset is private
  };
- Alternatively, define window.SANITY_CONFIG before loading blog pages (e.g., via an inline script).

How it works
- The client uses fetch() to query the Sanity HTTP API:
  GET https://<projectId>.api.sanity.io/<apiVersion>/data/query/<dataset>?query=<GROQ>&params=<JSON>
- Queries:
  - List posts (with optional tag and pagination): *[_type == "post" && defined(slug.current) && $tag in tags] | order(publishedAt desc)[start...end]
  - Get post by slug: *[_type == "post" && slug.current == $slug][0]
- Portable Text is rendered with a minimal in-repo renderer (assets/js/portableText.js) that supports paragraphs, headings, links, strong/em, lists, code, and images.

Pages
- blog/index.html – Lists posts with loading state, optional tag filter, and pagination (Prev/Next). Links to article pages by slug.
- blog/article.html – Renders a single article resolved by ?slug=your-post-slug, including hero image, published date, tags, excerpt, and rich body.

Fallbacks and errors
- If Sanity is offline or misconfigured, the app falls back to data/sample-posts.json.
- Errors are shown inline on the page, and the UI remains functional with the sample content.

Security notes
- If you use a token, this is a fully client-side site; never expose write or overly permissive tokens. Use read-only tokens with minimal scopes and consider keeping datasets public for read-only if possible.

Troubleshooting
- CORS: Sanity’s API supports browser requests. For private datasets, ensure your token has permission.
- Empty list: Confirm you have published documents of type “post” and that slugs are set.
- Images not showing: Ensure your images are uploaded in the Studio and referenced in hero/mainImage fields.

License
- This is a static example intended for educational use.
