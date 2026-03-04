// Can also write Each Route handler (Rh) separately:
// Like this:- app.use(), app.use(), app.use();

// Create server
const express = require('express');
const app = express();

// Can write each Rh separately:
app.use('/user',(req,res,next)=>{
    console.log("Route handler 1")
    next();
}),

app.use('/user',(req,res,next)=>{
    console.log("Route handler 2")
    next()
}),
app.use('/user',(req,res)=>{
    console.log("Route handler 3")
    res.send("Can write each Route handle app.use separately also");
})

// Listen at a port no.
app.listen(3000,(req,res)=>{
    console.log("Listening at a port no. 3000");
});