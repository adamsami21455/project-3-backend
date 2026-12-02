const express = require("express")
const app = express()
require("dotenv").config()
const morgan = require('morgan')
const cors = require('cors')
const connectToDB = require('./config/db.js')

const authRoutes = require('./routes/auth.routes')
const reviewRoutes = require('./routes/review.routes')
const gameRoutes = require('./routes/game.routes')

app.use(
    cors({
        origin: process.env.CLIENT_URL || 'http://localhost:5173',
    })
);
app.use(express.json())
app.use(morgan('dev'))

app.use('/auth', authRoutes)
app.use('/', reviewRoutes)
app.use('/games', gameRoutes)

async function startServer() {
    const PORT = process.env.PORT || 3000;
    await connectToDB();

    app.listen(PORT, () => {
        console.log(`App is running on port ${PORT}`);
    });
}
startServer();
