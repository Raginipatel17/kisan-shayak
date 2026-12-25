let express=require('express');
let cors=require('cors');
let app=express();
app.use(cors());
app.use(express.json());
app.post('/chat',(req,res)=>{
    const question=req.body.question;
    console.log(question);
})
app.listen(5000,()=>{
    console.log('server is running');
})