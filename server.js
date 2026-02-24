const dotenv=require("dotenv")
const  app= require("./app")
dotenv.config({path:"./config.env"})
const connectToDatabase = require("./database/connect_to_database")
 
const port=process.env.PORT||5000 
connectToDatabase() 


app.listen(port,()=>{
    console.log(`server runnig on http://localhost:${port}`)
})