const postModel = require('../model/post.model')
const ImageKitModule = require('@imagekit/nodejs')
const ImageKit = ImageKitModule.default || ImageKitModule
const { toFile } = ImageKitModule

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
})



async function createPostController(req, res) {
    console.log(req.body, req.file)

    const file = await imagekit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer), 'file'),
        fileName: "Test"
    })

    res.send(file)

}



module.exports = {
    createPostController
}