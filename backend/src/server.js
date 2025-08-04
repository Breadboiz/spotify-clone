const dotenv = require("dotenv")
dotenv.config();

const express  = require("express")
const app = express()
const morgan = require("morgan")
const helmet = require("helmet")
const compression = require("compression")
const {clerkMiddleware} = require('@clerk/express')
const fileUpload = require('express-fileupload')
const path = require('path')
const cors = require('cors')

const PORT = process.env.APP_PORT || 5000


app.use(express.json());
app.use(express.urlencoded({extended:true}))
dotenv.config();
app.use(cors())
app.use(morgan('dev'));
app.use(helmet());
app.use(compression())
app.use(clerkMiddleware()) // will add auth to request object
app.use(fileUpload({
    useTempFiles : true,
    tempFileDir : path.join(__dirname, "temp"),
    createParentPath: true,
    limits: { fileSize: 10 * 1024 * 1024 } //10MB
}));

//init db
require("./db/init.mongodb")
//init route
app.use("/", require("./routes"))

//run server
app.listen( PORT, () => {
    console.log(`Server is listening on port ${PORT}`)
} )

app.use(( req, res, next) => {
    const error = new Error('Not found')
    error.status = 404
    next(error)
})
app.use((err,req,res,next)=>{
    const statusCode = err.status || 500
    console.log(err)
    next()
    return res.status(statusCode).json({
        status: "error",
        stack: err.stack,
        code: statusCode,
        message: err.message + "!" 
    })
})

// process.on('SIGINT', () => {
//     app.close( () => { console.log('app closed') })
// })
