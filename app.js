const express = require('express')
const app = express()

const mongoose = require("mongoose")
mongoose.connect('mongodb://localhost:27017/student')
.then(()=>{
   console.log("mongoose connected succsess");   
})
.catch((err)=>{
   console.log(err);
})

let person = require("./model/index")

app.get("/",  async(req, res)=>{
   const data = await person.find()
   res.render("index.ejs", {data, editdata:null})
})
 
app.get("/creatdata", async(req, res)=>{
const data = req.query
if(data.id != ""){
   await person.findByIdAndUpdate(data.id, data)
}else{ 
await person.create(data)
}
res.redirect("/")
})

app.get("/deletedata/:id", async(req, res)=>{
   const dedata = req.params.id
   await person.findByIdAndDelete(dedata)
   res.redirect("/")
})

app.get("/updata/:id", async(req, res)=>{
   const edit = req.params.id
      const data = await person.find()

   const editdata = await person.findById(edit)

   res.render("index.ejs",{editdata, data})

})

app.get("/searchdata",async (req,res)=>{
const serch = req.query.search
const data = await person.find({
   name:{$regex:serch, $options:"i"}

})
res.render("index.ejs",{editdata:null, data})
})

app.listen(3500, () => {
  console.log("Server 3500");
});