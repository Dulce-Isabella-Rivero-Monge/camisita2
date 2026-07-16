const mongoose = require('mongoose');
const uri = 'mongodb://localhost:27017';
// const uri = 'mongodb+srv://dulchechita:Dulceisabella12@cluster0.n8nbkl7.mongodb.net/?appName=Cluster0';

async function conectarBD() {
try {
await mongoose.connect(uri);
console.log('Conectado correctamente a MongoDB Atlas con Mongoose');
} catch (error) {
console.log('Error conectando con Mongoose:', error.message);
}
}

module.exports = conectarBD;