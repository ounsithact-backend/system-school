
const express=require("express")
const { createStudent, findAll, findOne, update, remove } = require("../controller/student.controller")
const studentRouter=express.Router()

    studentRouter
        .route("/")
        .post(createStudent)
         .get(findAll)
    studentRouter
        .route("/:id")
        .get(findOne)
        .patch(update)
        .delete(remove)      

module.exports=studentRouter        