// Replace with real monitoring data later. States: operational, degraded, partial, major, maintenance, unknown.
window.STATUS = { connected: false, updated: null, overall: 'unknown', services: [
  'Sentinel Web Application','Authentication Service','Analysis API','AI Inference','Database','File Processing'
].map(name => ({ name, state: 'unknown' })) };
