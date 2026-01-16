const express = require("express");
const app = express();
const session = require("express-session");
const cookieParser = require("cookie-parser");
app.use(cookieParser());
app.use(session({secret : "mysecrescode", resave:false, saveUninitialized : true}));

app.get("/", (req, res) =>{
    res.send("Hi i am root");
})
app.get("/get", (req,res) =>{
    if( req.session.count ){
        req.session.count++;
    }else{
        req.session.count = 1;
    }
    res.send(`Request count ${req.session.count} times `);
})


app.listen(3000, ()=>{
    console.log("App is listening ");
})