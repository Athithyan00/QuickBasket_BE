
var { productCollection } = require('../model/productdb_model');


var productGet = async (req, res) => {
  try {
    const products = await productCollection.find()
    res.status(200).send({ data: products, message: 'Product Data Was Fetched......' });
  } catch {
    res.status(500).send({ message: 'Internal Server Error While Getting Product Datas.....' });
  }
};

var productPost = async (req, res) => {
  try {
    const {productname,price,quantity,desc,expdate,rating} = req.body;
  
    if (!productname||!price||!quantity||!desc||!expdate||!rating) {
      return res.status(400).send({ message: 'Please Add a Product in Correct way (exactly 6 fields required).' });
    }
    const newData= await productCollection({
      productname,price,desc,quantity,expdate:new Date(expdate),rating
    })
    newData.save();
    res.status(201).send({ data:newData,message: 'Product Data Was Added Successfully......' });

  } catch {
    res.status(500).send({ message: 'Internal Server Error While Adding Product Datas.....' });
  }
};

var productUpdateById = async (req, res) => {
    try {
        var {_id}=req.params;
        var {productname,desc,price,quantity,rating,expdate}=req.body
        var updatedata= await productCollection.findByIdAndUpdate({_id},{productname,desc,price,quantity,rating,expdate})
        res.status(200).send({data:updatedata,message:'Product Was Updated Successfully...'})
        } catch { res.status(500).send('Internal Server Error While Updating Product Data.....') }
       
}
var productGetById= async(req,res)=>{
    try{
        var {_id}=req.params;
        var getProductById= await productCollection.findById({_id})
        res.status(200).send({data:getProductById,message:'Product Was Gotten By id....'})
    }
    
    catch{
            res.status(500).send({message:'Internal Server Error While Getting Product Data By id.....'})
    }
}
var productDeleteById = async (req, res) => {
    try {
        var {_id}=req.params;
        var getProductById=await productCollection.findByIdAndDelete(_id)
        if (!getProductById) {
            return res.status(404).send({ message: "Product not found." });
        }else{


        res.status(200).send({ deletedProduct:getProductById,message: "Product was deleted by id." });}
    } 
    catch{
        res.status(500).send({message:'Internal Server Error While Deleting Product Data By id.....'})
    }
}


module.exports={productDeleteById,productGet,productGetById,productPost,productUpdateById}
