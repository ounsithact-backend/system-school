const { default: mongoose } = require("mongoose");

const Schema= new mongoose.Schema({
    studentName:{
        type:String,
        required:[true,"Student is required !"]
    },
    sex:{
        type:String,
        required:[true,"sex is required !"]
    },
    age:{
        type:Number,
        required:[true,"age is required !"]
    },
},{
    timestamps:true
})

const Student=mongoose.model("Student",Schema)
module.exports=Student