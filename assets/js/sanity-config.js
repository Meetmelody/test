// Client-side configuration for Sanity access.
// Fill in your Sanity project ID, dataset, and optional token below.
// You can also override these at runtime by defining window.SANITY_CONFIG before this file is loaded.
(function(){
  if (!window.SANITY_CONFIG) {
    window.SANITY_CONFIG = {
      projectId: '', // e.g. 'abcd1234'
      dataset: 'production',
      apiVersion: '2023-10-01',
      useCdn: true, // set false to always hit the API (required for private datasets)
      token: '' // optional: a read token for private datasets. Keep scopes minimal.
    };
  }
})();
