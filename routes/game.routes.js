const express  = require('express')
const router = express.Router()

const gameController = ('../controllers/game.controller')
const verifyToken = require('../middleware/verifyToken')
const validateObjectId = require('../middleware/validateObjectId')