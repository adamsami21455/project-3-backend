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
}

    async function getCommunityGames(req, res) {
        try {
            const communityGames = await Game.find().populate('owner', 'username')

            res.status(200).json(communityGames)

        } catch (err) {
            console.log(err)
        }


    }
    async function getOneGame(req, res) {
        try {
            const oneGame = await Game.findById(req.params.gameId.populate('owner', 'username'))

            if (!oneGame) {
                return res.status(404).json({ message: 'Game not found' })
            }

            const reviews = await Review.find({ game: req.params.gameId }).populate('author', 'username')

            res.status(200).json({ game: oneGame, reviews: reviews })
        } catch (err) {
            console.log(err)
        }
    }

        async function updateOneGame(req, res) {
            try {
                const foundGame = await Game.findById(req.params.gameId)

                if (!foundGame) {
                    return res.status(404).json({ message: 'Game not found' })


                }
                if (!foundGame.owner.equals(req.user._id)) {
                    return res.status(404).json({ message: 'You are not able to change this game' })
                }

                const updatedGame = await Game.findByIdAndUpdate(req.params.gameId, {
                    title: req.body.title,
                    platform: req.body.platform,
                    genre: req.body.genre,
                    status: req.body.status,
                    personalRating: req.body.personalRating,
                    coverImage: req.body.coverImage,
                    notes: req.body.notes

                }, { returnDocument: 'after', runValidators: true })

                res.status(200).json(updatedGame)


            } catch (err) {
                console.log(err)
            }
        }
            async function deleteOneGame(req, res) {
                try {
                    const foundGame = await Game.findById(req.params.gameId)

                    if (!foundGame) {
                        return res.status(404).json({ message: 'Game not found' })
                    }

                    if (!foundGame.owner.equals(req.user._id)){
                        return res.status(403).json({message:'You are not able to delete this game'})

                        
                    }
                    await Review.deleteMany({game: req.params.gameId}
                    )

                    const deletedGame = await Game.findByIdAndDelete(req.params.gameId)

                    res.status(200).json(deletedGame)


                } catch (err) {
                    console.log(err)
                }
            }
            module.exports = {
                createGame,
                getAllGames,
                getCommunityGames,
                getOneGame,
                updateOneGame,
                deleteOneGame
            }
        
    
