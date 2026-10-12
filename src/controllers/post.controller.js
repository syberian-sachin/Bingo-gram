const postModel = require('../model/post.model')
const userModel = require('../model/user.model')
const jwt = require('jsonwebtoken')
const ImageKitModule = require('@imagekit/nodejs')
const ImageKit = ImageKitModule.default || ImageKitModule
const { toFile } = ImageKitModule
const likeModel = require('../model/like.model')



const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})


async function createPostController(req, res) {

 


    const file = await imagekit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer), 'file'),
        fileName: "Test",
        folder: "bingo-gram"
    })

    const post = await postModel.create({
        caption: req.body.caption,
        imgUrl: file.url,
        user: req.user.id
    })

    res.status(201).json({
        message: "Post created successfully",
        post
    })


}


async function getPostController(req, res) {



    const userId = req.user.id

    const posts = await postModel.find({
        user: userId
    })

    res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })
}


async function getPostDetailsController(req, res) {
    
    const userId = req.user.id
    const postId = req.params.postId


    const post = await postModel.findById(postId)

    if(!post) {
        return res.status(404).json({
            message: "Post not found."
        })
    }

    const isPostBelongsToUser = post.user.toString() === userId

    if(!isPostBelongsToUser) {
        return res.status(403).json({
            message: "Forbidden Content."
        })
    }

    return res.status(200).json({
        message: "Post details fetched successfully",
        post
    })

}


async function likePostController(req, res) {

    const userId = req.user.id
    const postId = req.params.postId

    const post = await postModel.findById(postId)

    if(!post) {
        return res.status(404).json({
            message: "Post not found."
        })
    }

    const user = await userModel.findById(userId)
    if (!user) return res.status(404).json({ message: "User not found." })

    const like = await likeModel.create({
        post: postId,
        user: user.username
    })

    res.status(201).json({
        message: "Post liked successfully",
        like
    })
}

module.exports = {
    createPostController,
    getPostController,
    getPostDetailsController,
    likePostController
}