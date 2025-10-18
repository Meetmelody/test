// Optional: custom desk structure for Sanity Studio v3
// Export a function that receives the Structure Builder (S)
export default (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Posts')
        .schemaType('post')
        .child(
          S.documentTypeList('post').title('Posts')
        ),
      ...S.documentTypeListItems().filter((item) => item.getId() !== 'post')
    ])
