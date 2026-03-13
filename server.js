//port config 
const port = 3000;
//express
const express = require("express");
// config the server application
const app = express();
app.use(express.json());


let name ="adeesha";
let batch = "25.1";




app.get(`/api`, ( req, res ) => {
    res.json({message:"HELLO"})
});

app.listen(port,()=>{
    console.log(`server started at port : ${port}. /n Enter  Ctrl + C to stop the server.`);
    console.log(`Name: ${name}, Batch: ${batch}`);
});

/* old code
app.listen(port,function(){
    console.log("server started at port :${port}")});
*/

/* new code
app.listen(port);
*/

