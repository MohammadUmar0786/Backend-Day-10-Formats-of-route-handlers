// Create server
const express = require('express');
const app = express();

// Can write route handlers in below arr format also:

// app.use('route, [Rh, Rh, Rh]):
app.use('/user', [(req,res,next)=>{
    console.log("First");
    next();
}, (res,req,next)=>{
    console.log("Second");
    next();
}, (req,res)=>{
    console.log("Third");
    res.send("Route Handle array format")
}])

// Listen at a port no.
app.listen(3000,(req,res)=>{
    console.log("Listening at a port no. 3000");
});