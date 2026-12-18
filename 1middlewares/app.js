import express from "express";
const app = express();

// app.use( (req, res, next) => {
//     console.log("middleware");
//     // res.send("middleware finished");
//     next();
// });

// app.use((req, res, next) => {
//     req.time = new Date(Date.now()).toString();
//     console.log(req.method, req.time, req.hostname, req.path);
//     // res.send(req);
//     next();
// });

app.use("/random", (req, res, next) => {
    console.log("i am only for random");
    next();
});

app.get("/", (req, res) => {
    res.send("root path");
});

app.get("/random", (req, res) => {
    res.send("this is a random page");
});

app.use((req, res) => {
    res.send("Page not found");
});

app.listen(8080, () => {
    console.log("server is listening on port 8080");
});