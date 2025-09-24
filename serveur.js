const http = require("http");
const url = require("url");
const {users, addUser,getUserById} = require("./modules/userManager")

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  // console.log("red", req.url);
  // console.log("parsedUrl", parsedUrl);
  console.log("la methode de la requete", req.method);

  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;
  const method = req.method
  if (method =="GET" && pathname == "/user") {
    getUserById()
   
  } else if (method =="GET" && pathname == "/about") {
    res.writeHead(200, {
      "Content-Type": "text/html",
      "Access-control-Allow-Origin": "*",
    });
    res.end("<h1> Page About</h1>");
  } else if (method =="GET" && pathname == "/users") {
    res.writeHead(200, {
      "Content-Type": "application/json",
      "Access-control-Allow-Origin": "*",
    });
    res.end(JSON.stringify(users));
  } else if (method =="POST" && pathname == "/users") {
    addUser(req, res)
  }
  else if (method =="GET" && pathname == "/") {
    res.writeHead(200, {
      "Content-Type": "text/html",
      "Access-control-Allow-Origin": "*",
    });
    res.end("<h1> Page Accueil</h1>");
  }else {
        res.end("<h1> Page not found </h1>");


  }
});
server.listen(9000, () => {
  console.log("Serveur démarré sur 9000");
});
