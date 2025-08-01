var { userCollection } = require('../model/userdb.model');
var bcrypt=require('bcrypt')


var userGet = async (req, res) => {
  try {
    const user = await userCollection.find()
    res.status(200).send({ data: user, message: 'User Data Was Fetched......' });
  } catch {
    res.status(500).send({ message: 'Internal Server Error While Getting User Datas.....' });
  }
};
var login=async (req, res) => {
  try {
    const {email,password} = req.body;
  
    if (!email||!password) {
      return res.status(400).send({ message: 'Please Enter Email and Password.....'});
    }
    const existingEmail= await userCollection.findOne({email})
    if(existingEmail) {
        var compare= bcrypt.compareSync(password,existingEmail.password);
        if(!compare){
          return res.status(400).send({ message: 'Invalid Password.....' });
        }else{
          return res.status(200).send({ data:existingEmail,message: 'Login Successfull.....' });
        }
    }else{
      return res.status(400).send({ message: 'Invalid Email.....' });
    }
    

  } catch {
    res.status(500).send({ message: 'Internal Server Error While Login User .....' });
  }};

var userPost = async (req, res) => {
  try {
    const {username,email,age,password} = req.body;
  
    if (!username||!email||!age||!password) {
      return res.status(400).send({ message: 'Please Create a Account in Correct way (exactly 6 fields required).' });
    }
    const existingEmail= await userCollection.findOne({email})
    if(existingEmail) {
        return res.status(400).send({ message: 'Email Already Exist Please Try Another Email.'})
    }
    var bcryptedPassword=await bcrypt.hash(password,10)
    const newData= await userCollection({
      username,
      email,
      age,
      password:bcryptedPassword
    })
    newData.save();
    res.status(201).send({userData:newData, message: 'User Data Was Added Successfully......' });

  } catch {
    res.status(500).send({ message: 'Internal Server Error While Adding User Datas.....' });
  }
};

var userUpdateById = async (req, res) => {
    try {
        var {_id}=req.params;
        var getdata= await userCollection.findByIdAndUpdate({_id},{username,email,age,password})
        res.status(200).send({data:getdata,message:'User DataWas Updated Successfully...'})
        } catch { res.status(500).send('Internal Server Error While Updating User Data.....') }
       
}
var userGetById= async(req,res)=>{
    try{
        var {_id}=req.params;
        var getUserById= await userCollection.findById({_id})
        res.status(200).send({data:getUserById,message:'User Was Gotten By id....'})
    }
    
    catch{
            res.status(500).send({message:'Internal Server Error While Getting User Data By id.....'})
    }
}
var userDeleteById = async (req, res) => {
    try {
      var {_id}=req.params;
        var deletedata=await userCollection.findByIdAndDelete({_id})
        
        
        res.status(200).send({deletedUser:deletedata,message:"User was deleted by id....."})  
    } 
    catch{
        res.status(500).send({message:'Internal Server Error While Deleting User Data By id.....'})
    }
}


module.exports={userDeleteById,userGet,userGetById,userPost,login,userUpdateById}
