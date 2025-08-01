var express=require('express');
var server=express()
var cors=require('cors')
server.use(cors())
var mongoose=require("mongoose")
mongoose.connect("mongodb+srv://athithyan:athithyan123@athithyan.sqneic0.mongodb.net/Ecom")
.then(()=>console.log("DB connected"))
.catch(()=>console.log("DB Not Connected"));
var port=5000;
server.use(express.json())
var{productDeleteById,productGet,productGetById,productPost,productUpdateById}=require('./controller/product_controller')
server.get('/products',productGet);
server.get('/getproduct/:_id',productGetById);
server.put('/updateproduct/:_id',productUpdateById);
server.post('/postproduct',productPost);
server.delete('/productdelete/:_id',productDeleteById);

var{userDeleteById,userGet,userGetById,userPost,userUpdateById, login}=require('./controller/user_controller')
server.delete('/userdelete/:_id',userDeleteById);
server.get('/users',userGet);
server.get('/usergetbyid/:_id',userGetById);
server.post('/postuser',userPost);
server.post('/login',login)
server.put('/userupdate',userUpdateById)

server.listen(port,()=>{
    console.log(`Server is Runnig on Port No:${port}`);
    
})