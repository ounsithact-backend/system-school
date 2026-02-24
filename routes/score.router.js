const express=require("express")
const { createScore, findAll, findOne, update, remove } = require("../controller/score.controller")

const scoreRouter=express.Router()

    scoreRouter
        .route("/")
        .post(createScore)
        .get(findAll)
    scoreRouter
        .route("/:id")
        .get(findOne)
        .patch(update)
        .delete(remove)
module.exports=scoreRouter        