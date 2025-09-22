// Basic Local Server to Receive JSON POST Requests
import express from 'express';

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Basic POST endpoint that accepts any JSON
app.post('/api/data', (req, res) => {
  console.log('📩 Received POST request');
  console.log('Headers:', req.headers);
  console.log('Body:', req.body);
  
  // Send back a simple response
  res.json({
    message: 'Data received successfully',
    receivedData: req.body,
    timestamp: new Date().toISOString()
  });
});

// Another POST endpoint
app.post('/webhook', (req, res) => {
  console.log('🔗 Webhook called');
  console.log('Data:', JSON.stringify(req.body, null, 2));
  
  res.json({
    status: 'OK',
    data: req.body
  });
});

// GET endpoint to check if server is running
app.get('/', (req, res) => {
  res.json({
    message: 'Server is running!',
    endpoints: [
      'POST /api/data',
      'POST /webhook',
      'GET /'
    ]
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('Ready to receive JSON POST requests');
  console.log('');
  console.log('Test with curl:');
  console.log(`curl -X POST http://localhost:${PORT}/api/data \\`);
  console.log(`  -H "Content-Type: application/json" \\`);
  console.log(`  -d '{"name": "John", "age": 25}'`);
});

export default app;
