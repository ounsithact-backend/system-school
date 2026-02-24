const { default: mongoose } = require("mongoose");

const Schema= new mongoose.Schema({
    Student:{
        type:mongoose.Schema.Types.ObjectId,
        required:[true,"student is required !"],
        ref:"Student",
        unique:true
    },
    Subject:{
        type:mongoose.Schema.Types.ObjectId,
        required:[true,"subject is required !"],
        ref:"Subject"
    },
    score:{
        type:Number,
        required:[true,"score is required !"]
    },
    grade:{
        type:String,
        required:[true,"grade is required !"]
    }
},{
    timestamps:true
})
const Score=mongoose.model("Score",Schema)
module.exports=Score