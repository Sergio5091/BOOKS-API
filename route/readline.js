const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = 3000;

const filePath = path.join(__dirname, 'page', 'users.json');

// Fonction utilitaire pour lire le fichier
function readUsers(callback) {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) return callback(err);
    callback(null, JSON.parse(data || '[]'));
  });
}

// Fonction utilitaire pour écrire dans le fichier
function writeUsers(users, callback) {
  fs.writeFile(filePath, JSON.stringify(users, null, 2), 'utf8', callback);
}

const server = http.createServer((req, res) => {
  // GET -> liste des utilisateurs
  if (req.url === '/api/users' && req.method === 'GET') {
    readUsers((err, users) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Erreur serveur' }));
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(users));
    });
  }

  // POST -> ajouter un utilisateur
  else if (req.url === '/api/users' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      const newUser = JSON.parse(body);

      readUsers((err, users) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Erreur serveur' }));
          return;
        }

        // donner un id unique
        newUser.id = users.length ? users[users.length - 1].id + 1 : 1;

        users.push(newUser);

        writeUsers(users, (err) => {
          if (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Erreur lors de l\'ajout' }));
            return;
          }
          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(newUser));
        });
      });
    });
  }

  // PUT -> modifier un utilisateur par id
  else if (req.url.startsWith('/api/users/') && req.method === 'PUT') {
    const id = parseInt(req.url.split('/')[3]);
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      const updatedData = JSON.parse(body);

      readUsers((err, users) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Erreur serveur' }));
          return;
        }

        const index = users.findIndex(u => u.id === id);
        if (index === -1) {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Utilisateur non trouvé' }));
          return;
        }

        users[index] = { ...users[index], ...updatedData };

        writeUsers(users, (err) => {
          if (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Erreur lors de la mise à jour' }));
            return;
          }
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(users[index]));
        });
      });
    });
  }

  // DELETE -> supprimer un utilisateur par id
  else if (req.url.startsWith('/api/users/') && req.method === 'DELETE') {
    const id = parseInt(req.url.split('/')[3]);

    readUsers((err, users) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Erreur serveur' }));
        return;
      }

      const newUsers = users.filter(u => u.id !== id);

      if (newUsers.length === users.length) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Utilisateur non trouvé' }));
        return;
      }

      writeUsers(newUsers, (err) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Erreur lors de la suppression' }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Utilisateur supprimé avec succès' }));
      });
    });
  }

  // Servir la page users.html
  else if (req.url === '/users.html' && req.method === 'GET') {
    fs.readFile(path.join(__dirname, 'page', 'users.html'), 'utf8', (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>Page non trouvée</h1>');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(data);
    });
  }

  // 404
  else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404 - Page non trouvée</h1>');
  }
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
