const http = require("http");
const url = require("url");
const { getBooks, addBook } = require("./books.js");

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  console.log("la methode de la requete", req.method);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;
  const method = req.method;

  if (method == "GET" && pathname == "/") {
    res.writeHead(200, {
      "Content-Type": "text/html",
      "Access-control-Allow-Origin": "*",
    });
    res.end("<h1>Bienvenue dans librairie </h1>");
  } else if (method === "GET" && pathname === "/books") {
    getBooks(res,query);
  } else if (method === "POST" && pathname === "/book") {
    addBook(req, res);
  }
});
server.listen(8000, () => {
  console.log("Serveur démarré sur 9000");
});
