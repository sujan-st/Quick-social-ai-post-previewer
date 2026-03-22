require('dotenv').config();
const mongoose = require('mongoose');

console.log('Diagnostic Information:');
console.log('MONGODB_URI:', process.env.MONGODB_URI);
console.log('---');

const uri = process.env.MONGODB_URI;

mongoose.set('strictQuery', false);

// Try with serverSelectionTimeoutMS increased
mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 10000,
  connectTimeoutMS: 10000,
})
  .then(() => {
    console.log('✓ Connected to MongoDB!');
    console.log('Connection Details:');
    console.log('  - Database:', mongoose.connection.name);
    console.log('  - Host:', mongoose.connection.host);
    console.log('  - Port:', mongoose.connection.port);
    console.log('  - Ready State:', mongoose.connection.readyState === 1 ? 'Connected' : 'Not Connected');
    return mongoose.connection.close();
  })
  .then(() => {
    console.log('Connection closed.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('✗ Connection failed:');
    console.error('Message:', err.message);
    console.error('---');
    if (err.reason) console.error('Reason:', err.reason.message);
    process.exit(1);
  });
