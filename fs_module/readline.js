// const readline = require("readline");

// const Rr = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// const menu = `
// ---- Menu ----
// Quelle est votre activité sportive ?
// 1 - Football
// 2 - Basketball
// 3 - Karaté
// \n`;

// Rr.question(menu, (reponse) => {
//   const choix = parseInt(reponse);

//   switch (choix) {
//     case 1:
//       console.log("Votre sport préféré est Football");
//       break;

//     case 2:
//       console.log("Votre sport préféré est Basketball");
//       break;

//     case 3:
//       console.log("Votre sport préféré est Karaté");
//       break;

//     default:
//       console.log("Choix invalide !");
//   }

//   Rr.close(); // fermer readline
// });

//Le module fs
const http = require("http");
const fs = require("fs");
http
  .createServer(function (req, res) {
    fs.readFile("index.html", function (err, data) {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write(data);
      return res.end();
    });
    // fs.appendFile("login.html", "<h1>this is my login </h1>", (err) => {
    //   if (err) throw err;
    //   console.log("Login creer avec succès");
    // });
    fs.open('login.html','w', function (err, file){
      if(err) throw err;
      console.log('saved');
    })
    // fs.writeFile("login.html", "je suis nouveau", function (err) {
    //   if (err) throw err;
    //   console.log("Remplace");
    // });
    // fs.unlink('login.html', function(err){
    //   if(err) throw err;
    //   console.log('fichier supprimer avec succes');
      
    // })
  })
  .listen(3000);
console.log("Server run sur le port 3000");
