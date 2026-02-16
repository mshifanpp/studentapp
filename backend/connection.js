const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://msppuser:shifanpp@cluster0.5umx0ff.mongodb.net/kmctb2?appName=Cluster0')
  .then(() => {
    console.log('Connected');
  })
  .catch((error) => {
    console.log( error);
  });