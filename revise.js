//importation du module http

const http = require("http");

//création du serveur

const server = http.createServer((request, response) => {
  console.log(request.url);
  // response.statusCode= 200; // status code
  // response.setHeader('Content-Type','text/html'); //définir  l'entête
  // response.setHeader('Cache-Control','no-cache'); //définir  l'entête
  //  response.setHeader('Access-control-allow-Origin','*'); //définir  l'entête
  //   response.writeHead(200, {
  //     "Content-Type": "text/html",
  //     "Access-control-Allow-Origin": "*",
  //   });
  //   response.write("<h1>Hello world !</h1>\n");
  //   response.write("je suis moi !\n");
  //   response.end(JSON.stringify({ msg: "Bienvenue sur mon site nodejs" }));
  // router quiryString
  const url = request.url;
  if (url == "/about") {
    response.writeHead(200, {
      "Content-Type": "text/html",
      "Access-control-Allow-Origin": "*",
    });
    response.end("<h1> Page About</h1>");
  } else if (url == "/") {
    response.writeHead(200, {
      "Content-Type": "text/html",
      "Access-control-Allow-Origin": "*",
    });
    response.end("<h1> Page Accueil</h1>");
  } else if (url == "/users") {
    response.writeHead(200, {
      "Content-Type": "application/json",
      "Access-control-Allow-Origin": "*",
    });

    response.end(
      JSON.stringify([
        { id: 1, name: "Alice", email: "alice@example.com" },
        { id: 2, name: "Bob", email: "bob@example.com" },
        { id: 3, name: "Charlie", email: "charlie@example.com" },
        { id: 4, name: "Diana", email: "diana@example.com" },
      ])
    );

  }else if(url == `user${id=2}`){

        response.end("<h1>bbikkk</h1>");

  }
   else {
    response.writeHead(200, {
      "Content-Type": "text/html",
      "Access-control-Allow-Origin": "*",
    });
    response.end("<h1>error 404</h1>");
  }
});
//Le serveur ecoute

server.listen(3000, () => {
  console.log("Le serveur est démarré sur le port 3000");
});
