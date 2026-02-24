const Score = require("../models/score.model")

const createScore= async (req,res,next)=>{
    try {
        const doc= await (await Score.create(req.body)).populate([
            {
                path:"Student",
                select:"studentName sex age"
            },
            {
                path:"Subject",
                select:"subject credit"
            }
        ])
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

const findAll= async(req,res,next)=>{
    try {
        const doc =await Score.find().populate([
             {
                path:"Student",
                select:"studentName sex age"
            },
            {
                path:"Subject",
                select:"subject credit"
            }
        ])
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
        const doc= await Score.findById(id).populate([
            {
                path:"Student",
                select:"studentName sex age"
            },
            {
                path:"Subject",
                select:"subject credit"
            }
        ])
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
const update=async (req,res,next)=>{
    try {
       
        const id= req.params.id
        const doc= await Score.findByIdAndUpdate(id,req.body,{
            runValidators:true,
            returnDocument:"after"
        })
        .populate([
             {
                path:"Student",
                select:"studentName sex age"
            },
            {
                path:"Subject",
                select:"subject credit"
            }
        ])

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
const remove=async (req,res,next)=>{
    try {
       
        const id= req.params.id
        const doc= await Score.findByIdAndDelete(id)
        if (!doc) {
            return res.status(404).json({
                success: false,
                message: "រកមិនឃើញទិន្នន័យដែលត្រូវលុប"
            });
        }
        res.status(201).json(
            {
                success:true,
                result:"delete successFully"
            }
        )
    } catch (error) {
        next(error)
    }
}
module.exports={
    createScore,
    findAll,
    findOne,
    update,
    remove
}