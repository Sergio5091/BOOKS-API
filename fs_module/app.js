const readline = require("readline");
const menu = require("./store"); // contient tes fonctions
const Rr = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function mainMenu() {
  menu.menu(); // affiche le menu
  choixMenu();
}

function choixMenu() {
  Rr.question("Quelle est ton choix ? ", (reponse) => {
    const men = parseInt(reponse);

    if (isNaN(men)) {
      console.log("Choix invalide !");
      return mainMenu();
    }

    switch (men) {
      case 1:
        menu.readUsers(() => mainMenu()); 
        break;
      case 2:
        menu.addUser(() => mainMenu());
        break;
      case 3:
        menu.UpdateUser(() => mainMenu());
        break;
      case 4:
        menu.deleteUser(() => mainMenu());
        break;
      case 5:
        console.log("Au revoir 👋");
        Rr.close(); 
        break;
         case 6:
        console.log("Allez sur le port 3000 pour télécharger le JSON");

        break;
      default:
        console.log("Choix invalide !");
        mainMenu();
    }
  });
}




mainMenu();

// Dans tout situation garder toujours votre calme
