const http = require("http");
const fs = require("fs");
const path = require("path");
const port = 3000;
let filepath;
function forimgserv(res, imgstring) {
    res.writeHead(200, { "Content-Type": "image/png" });
    filePath = path.join(__dirname, "img", imgstring);
    fs.createReadStream(filePath).pipe(res);
}
http.createServer(function (req, res) {
    switch (req.url) {
        case "/":
            res.writeHead(200, { "Content-type": "text/html; charset=utf-8" });
            filepath = path.join(__dirname, "index.html");
            fs.createReadStream(filepath).pipe(res)
            break;
        case "/style.css":
            res.writeHead(200, { "Content-type": "text/css; charset=utf-8" });
            filepath = path.join(__dirname, "style.css");
            fs.createReadStream(filepath).pipe(res);
            break;
        case "/app.js":
            res.writeHead(200, { "Content-type": "text/javascript; charset=utf-8" });
            filepath = path.join(__dirname, "app.js");
            fs.createReadStream(filepath).pipe(res);
            break;
        case "/public/publichtml.html":
            res.writeHead(200, { "Content-type": "text/html; charset=utf-8" });
            filepath = path.join(__dirname, "public", "publichtml.html");
            fs.createReadStream(filepath).pipe(res);
            break;
        case "/Contact":
            res.writeHead(200, { "Content-type": "text/html; charset=utf-8" });
            filepath = path.join(__dirname, "public", "conctact.html");
            fs.createReadStream(filepath).pipe(res);
            break;
        case "/img/353430-checkbox-edit-pen-pencil_107516.png":
            forimgserv(res, "353430-checkbox-edit-pen-pencil_107516.png");
            break;
        case "/img/seo-social-web-network-internet_262_icon-icons.com_61518.png":
            forimgserv(res, "seo-social-web-network-internet_262_icon-icons.com_61518.png");
            break;
        default:
            res.writeHead(404, { "Content-type": "text/html; charset=utf-8" })
            filepath = path.join(__dirname, "public", "pagenotfound.html");
            fs.createReadStream(filepath).pipe(res);
            break;
    }

}).listen(port, function () {
    console.log(`START ${port}`);
});