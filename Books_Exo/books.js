const books = [
  {
    id: "1",
    nomAuteur: "Victor Hugo",
    titre: "Les Misérables",
    nombreDePages: 1462,
    anneePublication: 1862,
    genre: "Roman historique",
  },
  {
    id: "2",
    nomAuteur: "Albert Camus",
    titre: "L'Étranger",
    nombreDePages: 123,
    anneePublication: 1942,
    genre: "Roman philosophique",
  },
  {
    id: "3",
    nomAuteur: "George Orwell",
    titre: "1984",
    nombreDePages: 328,
    anneePublication: 1949,
    genre: "Dystopie",
  },
  {
    id: "4",
    nomAuteur: "George Orwell",
    titre: "La Ferme des animaux",
    nombreDePages: 141,
    anneePublication: 1945,
    genre: "Dystopie",
  },
];

function getBooks(res, query) {
  res.writeHead(200, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  });

  let filteredBooks = [...books];

  if (query.titre) {
    filteredBooks = filteredBooks.filter((b) =>
      b.titre.toLowerCase().includes(query.titre.toLowerCase())
    );
  }

  if (query.nomAuteur) {
    filteredBooks = filteredBooks.filter((b) =>
      b.nomAuteur.toLowerCase().includes(query.nomAuteur.toLowerCase())
    );
  }

  if (query.anneePublication) {
    filteredBooks = filteredBooks.filter(
      (b) => b.anneePublication.toString() === query.anneePublication
    );
  }

  if (query.genre) {
    filteredBooks = filteredBooks.filter((b) =>
      b.genre.toLowerCase().includes(query.genre.toLowerCase())
    );
  }

  res.end(JSON.stringify(filteredBooks));
}

function addBook(req, res) {
  res.writeHead(200, {
    "Content-Type": "application/json",
    "Access-control-Allow-Origin": "*",
  });

  let body = "";
  req.on("data", (chunk) => {
    console.log("voila notre book", chunk.toString());
    body += chunk.toString();
  });
  req.on("end", () => {
    // console.log("body",body);
    const newBook = {
      id: books.length + 1,
      ...JSON.parse(body),
    };
    res.end("Livre ajouter avec sucess");
    books.push(newBook);
  });
}

module.exports = { books, getBooks, addBook };
