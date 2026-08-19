const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from ArgoCD GitOps POC',
    version: process.env.APP_VERSION || 'dev',
    secretLoaded: process.env.MY_SECRET ? 'yes' : 'no'
  });
});

// Liveness probe
app.get('/healthz', (req, res) => res.status(200).send('OK'));

// Readiness probe
app.get('/readyz', (req, res) => res.status(200).send('READY'));

app.listen(PORT, () => console.log(`Listening on ${PORT}`));
