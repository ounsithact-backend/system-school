const { default: mongoose } = require("mongoose");

const Schema= new mongoose.Schema({
    Student:{
        type:mongoose.Schema.Types.ObjectId,
        required:[true,"student is required !"],
        ref:"Student",
        unique: true
    },
    class:{
        type:String,
        required:[true,"class is required !"]
    },
    room:{
        type:String,
        required:[true,"room is required !"]
    }
},{
    timestamps:true
})
const Class=mongoose.model("Class",Schema)
module.exports=Class