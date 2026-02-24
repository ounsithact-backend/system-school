
const express=require("express")
const { createAttendence, findAll } = require("../controller/attendence.controller")
const attendenceRouter=express.Router()

    attendenceRouter    
        .route("/")
        .post(createAttendence)
        .get(findAll)
       

module.exports=attendenceRouter      