const Attendence = require("../models/attendence.model")

const createAttendence= async (req,res,next)=>{
    try {
        const doc= await Attendence.create(req.body)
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
        const doc=await Attendence.find().populate({
            path:"Student",
            select:"_id studentName sex age"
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
    createAttendence,
    findAll
}