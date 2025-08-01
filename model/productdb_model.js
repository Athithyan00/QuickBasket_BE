var mongoose=require("mongoose")

var productSchema=mongoose.Schema({
    productname:{
        type:String,
        require:true
    },
    price:{
        type:Number,
        require:true
    },
    quantity:{

        type:Number,
        require:true
    },
    desc:{
        type:String,

    },
    expdate:{
        type:Date,
        require:true
    },
    rating:{
        type:Number,
        require:true
    }

})
var productCollection=mongoose.model("product_data",productSchema);
module.exports={productCollection}