const express=require('express');
const server=express();
const info=require('./src/data/info.js')
const mongoose=require('mongoose');
require('dotenv').config();
const cors=require('cors')
const PASSWORD=process.env.PASSWORD
const User=require('./src/models/User.js')

mongoose.connect(`mongodb+srv://rodrigolv975:${PASSWORD}@cluster0.bknw0zx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`)
    .then(()=>console.log('Conectado a la base de datos correctamente'))
    .catch(err=>console.log('Error en la base de datos: ',err))
server.use(cors())
server.use(express.json())
server.get('/',async (req,res)=>{
    const users=await User.find()
    res.send(users)
})
server.get('/users',async (req,res)=>{
    const {uid}=req.query
    const user=await User.findOne({uid:uid})
    res.send(user) 
})
server.post('/users',async(req,res)=>{
    const {uid,name,goals,ownGoals,assist,cleanSheet,passes,mvp,exp,points,level,wins,losses,matches,tempBans,kicks,bans,admin}=req.body;
    await new User({uid:uid,name:name,goals:goals,ownGoals:ownGoals,assist:assist,cleanSheet:cleanSheet,passes:passes,mvp:mvp,exp:exp,points:points,level:level,wins:wins,losses:losses,matches:matches,tempBans:tempBans,kicks:kicks,bans:bans,admin:admin}).save();
    const userUnique=await User.find({uid:uid})
    res.send(userUnique)
})
server.put('/users',async(req,res)=>{
    const {users}=req.body
    users.forEach(async (user) => {
        await User.updateOne({uid:user.uid},{$set:{name:user.name,goals:user.goals,ownGoals:user.ownGoals,assist:user.assist,cleanSheet:user.cleanSheet,passes:user.passes,mvp:user.mvp,exp:user.exp,points:user.points,level:user.level,wins:user.wins,losses:user.losses,matches:user.matches,tempBans:user.tempBans,kicks:user.kicks,bans:user.bans,admin:user.admin}})
    });
    res.status(200).send('Users updated successfully')
})

server.listen(3000,()=>{
    console.log('Server is running on port 3000');
})
