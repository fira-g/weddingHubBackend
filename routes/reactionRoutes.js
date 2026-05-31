const express = require('express')
const { addReaction, getReactions } = require('../controllers/reactionController')

const router = express.Router()

router.post('/',           addReaction)               // public — toggle reaction
router.get('/:photoId',    getReactions)              // public — get counts + userReacted

module.exports = router
