const Game = require("../models/Game")
const Review = require("../models/Review")

async function createGame(req, res) {
    try {
        const { title, platform, genre, status, personalRating, coverImage, notes } = req.body
        const newGame = await Game.create({
            title,
            platform,
            genre,
            status,
            personalRating,
            coverImage,
            notes,
            owner: req.user._id
        })

        res.status(201).json(newGame)

    } catch (err) {
        console.log(err)
    }
    async function getAllGames(req, res) {
        try {
            const filter = {
                owner: req.user._id
            }
            if (req.query.status) {
                filter.status = req.query.status
            }
            if (req.query.platform) {
                filter.platform = req.query.platform
            }
            const allGames = await Game.find(filter).populate('owner', 'username')
            res.status(200).json(allGames)


        } catch (err) {
            console.log(err)
        }

        async function getCommunityGames(req,res){
            try{
                const communityGames = await Game.find().populate('owner','username')

                res.status(200).json(communityGames)

            }catch(err){
                console.log(err)
            }


        }
    }
}