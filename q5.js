const http = require("http");

http.createServer((req, res) => {
    if (req.url === "/") {
        res.write("This is the home page");
    } else if (req.url === "/about") {
        res.write("This is the about page");
    } else {
        res.write("404 page not found");
    }
    res.end();
}).listen(5001, () => {
    console.log("Server started on port 5001");
});