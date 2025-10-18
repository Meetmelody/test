Sanity Studio configuration (optional)

Use this folder as a starting point when creating your own Sanity Studio for the blog.

Files
- schemas/post.js – Blog post schema containing: title, slug, excerpt, hero image, tags, body (Portable Text), publishedAt
- schemas/index.js – Export of schema types
- deskStructure.js – Optional custom Desk structure to show Posts clearly in the content list
- sanity.config.ts – Example Studio config using deskTool and visionTool

How to use
1) Create or open a Sanity Studio project (requires Node.js):
   npm create sanity@latest
   # or with the CLI
   npm install -g sanity
   sanity init

2) Copy these files into your Studio:
   - Copy ./schemas/*.js into <your-studio>/schemas/
   - Copy deskStructure.js to your Studio root (optional)
   - Merge sanity.config.ts with your Studio config, or set structure via deskTool({structure: deskStructure})

3) Start the Studio and create some posts:
   sanity dev

4) Deploy the Studio (optional):
   sanity deploy

5) Use the projectId and dataset from your Studio in the static site’s assets/js/sanity-config.js.

Schema overview
- title (string, required)
- slug (slug, required, generated from title)
- excerpt (text)
- hero (image with alt)
- tags (array of strings, tag layout)
- body (Portable Text blocks, images, code)
- publishedAt (datetime)

GROQ examples
- List posts: *[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...5]{ title, 'slug': slug.current }
- Filter by tag: *[_type == "post" && $tag in tags]{ title }
- Find by slug: *[_type == "post" && slug.current == $slug][0]
