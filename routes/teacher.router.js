
const express=require("express")
const { createTeacher, findAll, findOne, update, remove } = require("../controller/teacher.controller")

const teacherRouter=express.Router()

    teacherRouter
        .route("/")
        .post(createTeacher)
        .get(findAll)
    teacherRouter
        .route("/:id")
        .get(findOne)
        .patch(update)
        .delete(remove)
 
module.exports=teacherRouter        