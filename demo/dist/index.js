import express from "express";
const app = express();
const port = 3000;
app.get("/", (req, res) => {
    res.send("Hello world!!");
});
app.get("/about", (req, res) => {
    res.send("About page!!!");
});
app.get("/hello", (req, res) => {
    res.send("Hello page!!!");
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map