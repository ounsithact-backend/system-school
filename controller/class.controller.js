const Class = require("../models/class.model")

const createClass= async (req,res,next)=>{
    try {
        const doc= await Class.create(req.body)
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
        const doc=await Class.find().populate({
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
    createClass,
    findAll
}