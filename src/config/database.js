const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/PNMO201202', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log(' MongoDB conectado exitosamente');
    } catch (error) {
        console.error(' Error al conectar a MongoDB:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;