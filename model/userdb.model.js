var mongoose=require("mongoose")
var userSchema=mongoose.Schema({
    username:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    age:{
        type:Number,

    },
    password:{
        type:String,
        require:true
    }



})
var userCollection=mongoose.model("User",userSchema);
module.exports={userCollection}