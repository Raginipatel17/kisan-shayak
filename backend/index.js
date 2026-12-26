let express=require('express');
let cors=require('cors');
let app=express();
app.use(cors());
app.use(express.json());
const documentRoutes = require("./routes/document.js");
app.post('/chat',(req,res)=>{
    const question=req.body.chat;
    console.log(question);
})
app.use('/api/documents',documentRoutes);
app.listen(5000,()=>{
    console.log('server is running');
})