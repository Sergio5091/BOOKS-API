const fs = require('fs');
const readline = require('readline');
const fileName = 'notes.txt';

// Créer l'interface readline pour interagir avec l'utilisateur
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Fonction pour afficher le menu
function showMenu() {
  console.log('\n--- MENU NOTES ---');
  console.log('1. Ajouter une note');
  console.log('2. Voir toutes les notes');
  console.log('3. Réécrire les notes');
  console.log('4. Supprimer le fichier');
  console.log('5. Quitter');
  rl.question('Choisissez une option (1-5) : ', handleMenu);
}

// Fonction pour gérer le choix de l'utilisateur
function handleMenu(choice) {
  switch (choice.trim()) {
    case '1':
      rl.question('Entrez votre note : ', (note) => {
        fs.appendFile(fileName, note + '\n', (err) => {
          if (err) console.log('Erreur :', err);
          else console.log('Note ajoutée !');
          showMenu();
        });
      });
      break;

    case '2':
      fs.readFile(fileName, 'utf8', (err, data) => {
        if (err) console.log('Erreur ou fichier vide !');
        else console.log('\n--- Contenu des notes ---\n' + data);
        showMenu();
      });
      break;

    case '3':
      rl.question('Entrez les nouvelles notes (séparées par \\n) : ', (notes) => {
        fs.writeFile(fileName, notes + '\n', (err) => {
          if (err) console.log('Erreur :', err);
          else console.log('Fichier réécrit !');
          showMenu();
        });
      });
      break;

    case '4':
      fs.unlink(fileName, (err) => {
        if (err) console.log('Erreur : fichier introuvable');
        else console.log('Fichier supprimé !');
        showMenu();
      });
      break;

    case '5':
      console.log('Au revoir !');
      rl.close();
      break;

    default:
      console.log('Option invalide !');
      showMenu();
  }
}

// Lancer le menu
showMenu();

const readline = require("readline");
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

function demanderChoix() {
  Rr.question("Votre choix : ", (reponse) => {
    const men = parseInt(reponse);
    if (isNaN(men) || men < 1 || men > 4) {
      console.log("Choix invalide, réessayez !");
      demanderChoix(); // on rappelle la fonction
    } else {
      console.log("Vous avez choisi :", men);
      Rr.close();
    }
  });
}

menu();
demanderChoix();

