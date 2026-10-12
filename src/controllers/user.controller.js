const followModel = require('../model/follow.model')
const userModel = require('../model/user.model')



async function followUserController(req, res) {

    // UPDATED: the JWT contains req.user.id, not req.user.username.
    const follower = await userModel.findById(req.user.id)
    const followingUsername = req.params.username

    // UPDATED: handle an invalid or deleted authenticated user.
    if (!follower) {
        return res.status(404).json({
            message: "Follower not found"
        })
    }

    
    // UPDATED: get the username from the database before comparing users.
    const followerUsername = follower.username

    if (followingUsername == followerUsername) {
        return res.status(400).json({
            message: "You cannot follow yourself"
        })
    }


    const followRecord = await followModel.create({
        follower: followerUsername,
        following: followingUsername
    })

    res.status(201).json({
        message: `you are now following ${followingUsername}`,
        follow: followRecord
    })
}

async function unfollowUserController(req, res) {
    const followerUsername = req.user.username
    const followingUsername = req.params.username
    
    const isUserFollowing = await followModel.findOne({
        follower: followerUsername,
        following: followingUsername
    })

    if(!isUserFollowing) {
        return res.status(200).json({
            message: `You are not following ${followingUsername}`
        })
    }

    await followModel.findByIdAndDelete(isUserFollowing._id)

    res.status(200).json({
        message: `You have unfollowed ${followingUsername}`
    })
}


module.exports = {
    followUserController,
    unfollowUserController
}