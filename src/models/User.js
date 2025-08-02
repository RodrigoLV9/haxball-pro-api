const mongoose=require('mongoose');

const usersSchema=new mongoose.Schema({
    uid:String,
    name:String,
    goals:Number,
    ownGoals:Number,
    assist:Number,
    cleanSheet:Number,
    passes:Number,
    mvp:Number,
    points:Number,
    level:Number,
    wins:Number,
    losses:Number,
    matchs:Number,
    tempBans:Number,
    kicks:Number,
    bans:Number,
    admin:Boolean,
})

module.exports=mongoose.model('user',usersSchema)
