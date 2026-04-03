const mongoose = require('mongoose')
const sheme = new mongoose.Schema({
   name: String,
   course: String,
   roll:Number,
   city: String
})
module.exports = mongoose.model("stduser", sheme)