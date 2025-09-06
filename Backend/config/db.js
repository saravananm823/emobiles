const mongoose = require('mongoose');

const connectdb = () => {
    mongoose.connect(process.env.DB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })
    .then(conn => {
        console.log(`Database connected to host: ${conn.connection.host}`);
    })
    .catch(err => {
        console.log("Database connection error:", err);
    });
}

module.exports = connectdb;