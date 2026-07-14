const express=require('express');
const app=express();
const db=require('./db');
const Person=require('./person');

const bodyParser=require('body-parser');
app.use(bodyParser.json());
app.get('/',(req,res)=>{
    res.send('Hello World');
});
app.post('/person',async(req,res)=>{
    const data=req.body;
    const newperson=new Person(data);
    try{
        const savedperson=await newperson.save();
        res.status(201).json(savedperson);
    }catch(err){
        res.status(400).json({error:err.message});
    }
});

app.listen(3000, ()=>{
    console.log('Server is running on port 3000');
});
 