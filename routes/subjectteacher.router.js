const express=require("express")
const { createSubject, findAll, findOne } = require("../controller/subject.controller")

const subjectTeacherRouter=express.Router()

    subjectTeacherRouter
        .route("/")
        .post(createSubject)
        .get(findAll)
    subjectTeacherRouter
        .route("/:id")
        .get(findOne)    
module.exports=subjectTeacherRouter        