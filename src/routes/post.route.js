const express = require('express')
const postRouter = express.Router();
const postController = require('../controllers/post.controller')
const multer = require('multer')
const upload = multer({ storage: multer.memoryStorage() })
const identifyUser = require('../middlewares/auth.middleware')


/**
 * @route POST /api/posts [protected]
 * @description Create a new post with the content and image (optional) provided in the request body. The post will be associated with the authenticated user.
 * @access Private
 */

postRouter.post("/", upload.single('image'), identifyUser, postController.createPostController)


/**
 * @route GET /api/posts [protected]
 * @description Get all posts created by the authenticated user.
 * @access Private
 */
postRouter.get("/", identifyUser, postController.getPostController)


/**
 * @route GET /api/posts/details/:postId [protected]
 * @description Get the details of a specific post by its ID. The post must belong to the authenticated user.
 */
postRouter.get("/details/:postId", identifyUser, postController.getPostDetailsController)


/**
 * @route POST /api/posts/like/:postId [protected]
 * @description Like a specific post by its ID. The post must belong to the authenticated user.
 */
postRouter.post("/like/:postId", identifyUser, postController.likePostController)


module.exports = postRouter