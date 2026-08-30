const mongoose = require('mongoose');
 

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [ true, "User named already existed" ],
        required: [ true, "User name is required" ]
    },
    email: {
        type: String,
        unique: [ true, "Email already exists" ],
        required: [ true, "Email is required" ]
    },
    password: {
        type: String,
        required: [ true, " password is required" ]
    },
    bio: String,
    profileImage: {
        type: String,
        default:"https://ik.imagekit.io/syberiansachin/simple-user-default-icon-free-png.webp" 
    }

})


const userModel = mongoose.model("users", userSchema)

module.exports = userModel