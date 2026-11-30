const express = require('express')
const router = express.Router()

const reviewController = require('../controllers/review.controller')
const verifyToken = require('../middleware/verifyToken')

router.post('/games/:gameId/reviews', verifyToken, reviewController.createReview)

router.get('/games/:gameId/reviews', verifyToken, reviewController.getAllReviews)

router.get('/reviews/:reviewId', verifyToken, reviewController.getOneReview)

router.put('/reviews/:reviewId', verifyToken, reviewController.updateOneReview)




router.delete('/reviews/:reviewId', verifyToken, reviewController.deleteOneReview)

module.exports = router
