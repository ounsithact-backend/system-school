const Teacher = require("../models/teacher.model")

const createTeacher= async(req,res,next)=>{
    try {
        console.log(req.body)
        const doc= await Teacher.create(req.body)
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
        const doc= await Teacher.find()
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
        const doc= await Teacher.findById(id)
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
    const doc=await Teacher.findByIdAndUpdate(id,req.body,{
        runValidators:true,
        new:true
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
    await Teacher.findByIdAndDelete(id)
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
    createTeacher, 
    findAll,
    findOne,
    update,
    remove
}