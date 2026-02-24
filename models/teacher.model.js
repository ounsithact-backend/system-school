const { default: mongoose } = require("mongoose");

const Schema=new mongoose.Schema({
    teacherName:{
        type:String,
        required:[true,"Teacher name is required !"]
    },
    sex:{
        type:String,
        required:[true,"sex is required !"]
    },
    phoneNumber:{
        type:Number,
        required:[true,"phoneNumber is required !"]
    }
   
},{
    timestamps:true
})

const Teacher=mongoose.model("Teacher",Schema)
module.exports=Teacher