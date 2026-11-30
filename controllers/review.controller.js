const Review = require('../models/Review')
const Game = require('../models/Game')


async function createReview(req,res){
    try{
        const foundGame = await Game.findById(req.params.gameId)

        if(!foundGame){
            return res.status(404).json({message:'Game not Found'})
        }

        const { rating, body } = req.body
        const newReview = await Review.create({
            rating,
            body,
            game: req.params.gameId,
            author: req.user._id // id of the logged in user
        })
        res.status(201).json(newReview)

    }catch(err){
        console.log(err)
        res.status(500).json({message:'Internal Server Error'})
    }
}

async function getAllReviews(req,res){
    try{
        const allReviews = await Review.find({game: req.params.gameId}).populate('author','username')
        res.status(200).json(allReviews)
    }catch(err){
        console.log(err)
        res.status(500).json({message:'Internal Server Error'})
    }
}

async function getOneReview(req,res){
    try{
        const oneReview = await Review.findById(req.params.reviewId).populate('author','username')
        if(!oneReview){
            return res.status(404).json({message:'Review not Found'})
        }

        res.status(200).json(oneReview)
    }catch(err){

        console.log(err)
        res.status(500).json({message:'Internal Server Error'})
    }
}


async function updateOneReview(req,res){
    try{
        const foundReview = await Review.findById(req.params.reviewId)

        if(!foundReview){
            return res.status(404).json({message:'Review not Found'})
        }

        if(!foundReview.author.equals(req.user._id)){
            return res.status(403).json({message:'You are not Able to change this Review'})
        }
        const updatedReview = await Review.findByIdAndUpdate(req.params.reviewId,{
            rating: req.body.rating,
            body: req.body.body
        }, {returnDocument: 'after', runValidators:true})
        res.status(200).json(updatedReview)
    }catch(err){
        console.log(err)
        res.status(500).json({message:'Internal Server Error'})
    }
}


async function deleteOneReview(req,res){
    try{
        const foundReview = await Review.findById(req.params.reviewId)

        if(!foundReview){
            return res.status(404).json({message:'Review not Found'})
        }

        if(!foundReview.author.equals(req.user._id)){
            return res.status(403).json({message:'You are not Able to delete this Review'})
        }

        await Review.findByIdAndDelete(req.params.reviewId)

        res.sendStatus(204)
    }catch(err){
        console.log(err)
        res.status(500).json({message:'Internal Server Error'})
    }
}


module.exports = {
    createReview,
    getAllReviews,
    getOneReview,
    updateOneReview,
    
    deleteOneReview
}