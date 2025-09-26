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
 3 - Modifier un utilisateur
 4 - Supprimer un utilisateur
 6 - Télécharger le fichier JSON
 5 - Quitter`);
}

// Lister
function readUsers(callback) {
  let num = 1;
  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) throw err;
    const array = JSON.parse(data);
    array.forEach((el) => {
      console.log(`${num++} - ${el.nom}`);
    });
    if (callback) callback();
  });
}

// Ajouter
function addUser(callback) {
  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) throw err;
    let array = JSON.parse(data);

    let user = {
      id: array.length ? array[array.length - 1].id + 1 : 1,
      nom: "",
      email: "",
      age: 0,
    };

    Rr.question("Entrez le nom complet: ", (nom) => {
      user.nom = nom;

      Rr.question("Entrez l'email: ", (email) => {
        user.email = email;

        Rr.question("Entrez l'âge: ", (age) => {
          user.age = parseInt(age);

          array.push(user);

          fs.writeFile("users.json", JSON.stringify(array, null, 2), (err) => {
            if (err) throw err;
            console.log("✅ Utilisateur ajouté avec succès !");
            if (callback) callback();
          });
        });
      });
    });
  });
}

// Modifier
function UpdateUser(callback) {
  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) throw err;
    let array = JSON.parse(data);

    Rr.question("Entrez l'email de la personne à modifier: ", (em) => {
      let userUp = array.find((el) => el.email == em);
      if (!userUp) {
        console.log("❌ Utilisateur non trouvé !");
        if (callback) callback();
        return;
      }

      Rr.question(`Nouveau nom (${userUp.nom}) : `, (newNom) => {
        if (newNom.trim() !== "") userUp.nom = newNom;

        Rr.question(`Nouvel email (${userUp.email}) : `, (newEmail) => {
          if (newEmail.trim() !== "") userUp.email = newEmail;

          Rr.question(`Nouvel âge (${userUp.age}) : `, (newAge) => {
            if (newAge.trim() !== "") userUp.age = parseInt(newAge);

            fs.writeFile("users.json", JSON.stringify(array, null, 2), (err) => {
              if (err) throw err;
              console.log("✅ Utilisateur modifié avec succès !");
              if (callback) callback();
            });
          });
        });
      });
    });
  });
}

// Supprimer
function deleteUser(callback) {
  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) throw err;
    let array = JSON.parse(data);

    Rr.question("Entrez le nom ou l'email de l'utilisateur à supprimer: ", (rep) => {
      const newArray = array.filter(
        (user) => user.nom !== rep && user.email !== rep
      );

      if (newArray.length === array.length) {
        console.log("❌ Aucun utilisateur trouvé avec ce nom ou email.");
      } else {
        fs.writeFile("users.json", JSON.stringify(newArray, null, 2), (err) => {
          if (err) throw err;
          console.log("✅ Utilisateur supprimé avec succès !");
        });
      }
      if (callback) callback();
    });
  });
}

// Télécharger (copie du fichier JSON)
function downloadUsers(callback) {
  const source = "users.json";

  Rr.question("Entrez le nom du fichier de destination (ex: backup.json): ", (dest) => {
    if (!dest.trim()) dest = "backup_users.json"; // par défaut

    fs.copyFile(source, dest, (err) => {
      if (err) {
        console.error("❌ Erreur lors du téléchargement :", err);
      } else {
        console.log(`✅ Fichier copié dans ${dest}`);
      }
      if (callback) callback();
    });
  });
}


// Quitter
function quit() {
  console.log("👋 Au revoir !");
  Rr.close();
}


module.exports = { menu, readUsers, addUser, UpdateUser, deleteUser, quit };
