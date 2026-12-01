const express = require('express')
const router = express.Router()

const gameController = require('../controllers/game.controller')
const verifyToken = require('../middleware/verifyToken')

router.post('/', verifyToken, gameController.createGame)

router.get('/', verifyToken, gameController.getAllGames)

router.get('/community', verifyToken, gameController.getCommunityGames)

router.get('/:gameId', verifyToken, gameController.getOneGame)

router.put('/:gameId', verifyToken, gameController.updateOneGame)

router.delete('/:gameId', verifyToken, gameController.deleteOneGame)


module.exports = router

