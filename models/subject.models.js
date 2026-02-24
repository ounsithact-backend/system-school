const { default: mongoose } = require("mongoose");

const Schema= new mongoose.Schema({

    Teacher:{
    type:mongoose.Schema.Types.ObjectId,
    required:[true,"teacher is required !"],
    ref:"Teacher"
   },
    subject:{
        type:String,
        required:[true,"subject specailly is required !"]
    },
    credit:{
    type:String

   }
},{ 
    timestamps:true
})
const Subject=mongoose.model("Subject",Schema)
module.exports=Subject