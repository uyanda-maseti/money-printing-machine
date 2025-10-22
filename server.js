const mongoose = require('mongoose');

const uri = 'mongodb+srv://<username>:<password>@cluster0.kqzmq3x.mongodb.net/myDatabase?retryWrites=true&w=majority';

mongoose.connect(uri)
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch(err => console.error('❌ MongoDB connection error:', err));
