const { default: mongoose } = require("mongoose");

const Schema= new mongoose.Schema({
    Student:{
        type:mongoose.Schema.Types.ObjectId,
        required:[true,"student is required !"],
        ref:"Student",
        unique: true
    },
    data:{
        type:String,
        required:[true,"data is required !"]
    },
    status:{
        type:String,
        required:[true,"status is required !"]
    }
},{
    timestamps:true
})
const Atendence=mongoose.model("Atendence",Schema)
module.exports=Atendence