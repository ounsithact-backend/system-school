
const express=require("express")
const { createClass, findAll } = require("../controller/class.controller")
const classRouter=express.Router()

    classRouter    
        .route("/")
        .post(createClass)
        .get(findAll)
       

module.exports=classRouter        