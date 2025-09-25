const readline = require("readline");
const fs = require("fs");
const Rr = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
function menu() {
  console.log(`
 1 - Lister les utilisateurs
 2 - Ajouter un utilisateur
 3 - Supprimer un utilisateur
 4 - Quitter`);
}
menu();
let num = 1;
function readUsers() {
  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) throw err;
    const array = JSON.parse(data);
    array.forEach((el) => {
      console.log(`${num++}-${el.nom}`);
    });
    2;
  });
}

// Ajouter les utilisateurs
function addUser() {
  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) throw err;
    let user = {
      nomEtPrenom: "",
      age: "",
    };
    let array = JSON.parse(data);
    Rr.question(
      `Entrez les informations de user\n Entrez le nom et prenom`,
      (reponse) => {
        console.log("nom", (user.nomEtPrenom = reponse));

        Rr.question(`Entrez les informations de user\n Entrez l'âge`, (rep) => {
          console.log("age", (user.age = rep));
          console.log(user);
          array.push(user);
          console.log(array);
          fs.writeFile(
            "users.json",
            `${JSON.stringify(array)}`,
            function (err) {
              if (err) throw err;
              console.log("Utlisateur ajouter avec succès");
            }
          );
        });
      }
    );
  });
}
function deletUser() {
  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) throw err;
    const array = JSON.parse(data);
    Rr.question("Entrez le nom de l'utilisateur à supprimer", (rep) =>{
      array = array.filte
    });
  });
}
function choixMenu() {
  Rr.question("Quelle est ton choix ", (reponse) => {
    const men = parseInt(reponse);
    if (isNaN(men)) {
      choixMenu();
    } else {
      switch (men) {
        case 1:
          readUsers();

          break;
        case 2:
          addUser();
          break;
        case 1:
          console.log(`Sergio
            ramos`);
          break;
      }
    }
  });
}
choixMenu();
