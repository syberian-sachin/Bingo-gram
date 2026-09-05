const postModel = require('../model/post.model')
const jwt = require('jsonwebtoken')
const ImageKitModule = require('@imagekit/nodejs')
const ImageKit = ImageKitModule.default || ImageKitModule
const { toFile } = ImageKitModule

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})


async function createPostController(req, res) {
    console.log(req.body, req.file)

    const token = req.cookies.token

    if(!token) {
        return res.status(401).json({
            message: "Unauthorized access, Token is required to create a post"
        })
    }

    let decodedToken = null

    try {
        decodedToken = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
        return res.status(401).json({
            message: "Unauthorized access, Invalid token"
        })
    }


    const file = await imagekit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer), 'file'),
        fileName: "Test",
        folder: "bingo-gram"
    })

    const post = await postModel.create({
        caption: req.body.caption,
        imgUrl: file.url,
        user: decodedToken.id
    })

    res.status(201).json({
        message: "Post created successfully",
        post
    })


}


async function getPostController(req, res) {
    const token = req.cookies.token

     if(!token) {
        return res.status(401).json({
            message: "Unauthorized access, Token is required to get post details"
        })
    }


    let decodedToken;

    try {
        decodedToken = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
        return res.status(401).json({
            message: "Token is invalid"
        })
    }

    const userId = decodedToken.id

    const posts = await postModel.find({
        user: userId
    })

    res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })
}


async function getPostDetailsController(req, res) {
    const token = req.cookies.token

    if(!token) {
        return res.status(401).json({
            message: "Unauthorized access, Token is required to get post details"
        })
    }

    let decodedToken;

    try {
        decodedToken = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
        return res.status(401).json({
            message: "Token is invalid"
        })
    }

    const userId = decodedToken.id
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

module.exports = {
    createPostController,
    getPostController,
    getPostDetailsController
}