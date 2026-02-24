const Student = require("../models/student.model")

const createStudent= async (req,res,next)=>{
    try {
       
        const doc=await Student.create(req.body)
        res.status(201).json(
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
        const doc= await Student.find()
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
        const doc= await Student.findById(id)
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
const update= async (req,res,next)=>{
   try {
    const id=req.params.id
    const doc=await Student.findByIdAndUpdate(id,req.body,{
        runValidators:true,
        returnDocument: "after"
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
const remove= async (req,res)=>{
    try {
    const id=req.params.id
    await Student.findByIdAndDelete(id)
     res.status(200).json(
            {
                success:true,
                result:"delete successFully "
            }
        )
    } catch (error) {
        next(error) 
    }
}
module.exports={
    createStudent,
    findAll,
    findOne,
    update,
    remove
}