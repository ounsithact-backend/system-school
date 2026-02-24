const Subject = require("../models/subject.models")

const createSubject= async (req,res,next)=>{
    try {
        const doc=await Subject.create(req.body)
        res.status(200).json(
            {
                success:true,
                result:doc
            }
        )
    } catch (error) {
        next(error)
    }
}
const findAll= async (req,res,next)=>{
    try {
        const doc= await Subject.find().populate({
            path:"Teacher",
            select:"_id teacherName sex phoneNumber "
        })
          res.status(200).json(
            {
                success:true,
                result:doc
            }
        )
    } catch (error) {
        next(error)
    }
}
const findOne= async (req,res,next)=>{
    try {
        const id=req.params.id
        const doc= await Subject.findById(id).populate({
            path:"Teacher",
            select:"_id teacherName sex phoneNumber"
        })
        res.status(200).json(
            {
                success:true,
                result:doc
            }
        )
    } catch (error) {
        next(error)
    }
}
module.exports={
   createSubject,
   findAll,
   findOne
}