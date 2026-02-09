const express = require('express');
const app = express();

// Configuration
const PORT = process.env.PORT || 3000;

// Middleware: Capture all content types as a raw Buffer
app.use(express.raw({ type: '*/*' }));

// Routes
app.post('/', (req, res) => {
  // 1. Determine Content-Type: Use incoming header or default to text/plain
  const contentType = req.get('Content-Type') || 'text/plain';

  // 2. Prepare the payload
  // If express.raw skipped parsing (due to missing Content-Type), req.body will be {}.
  // We must ensure we send a Buffer or String to prevent res.send() from forcing JSON.
  const payload = req.body instanceof Buffer ? req.body : '';

  // 3. Send response
  res.set('Content-Type', contentType);
  res.send(payload);
});

// Server Initialization
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Echo server listening on port ${PORT}`);
  });
}

module.exports = app;