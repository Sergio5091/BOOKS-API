const users = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
  { id: 3, name: "Charlie", email: "charlie@example.com" },
  { id: 4, name: "Diana", email: "diana@example.com" },
];
function addUser(req, res) {
  res.writeHead(200, {
    "Content-Type": "application/json",
    "Access-control-Allow-Origin": "*",
  });

  let body = "";
  req.on("data", (chunk) => {
    console.log("voila notre chunk", chunk.toString());
    body += chunk.toString();
  });
  req.on("end", () => {
    // console.log("body",body);
    const newUser = {
      id: users.length + 1,
      ...JSON.parse(body),
    };
    res.end("Utilisateur créé avec succès");
    users.push(newUser);
  });
}
function getUserById() {
  const id = parseInt(query.id);
  const userId = users.find((u) => u.id === id);
  res.writeHead(200, { "Content-Type": "application/json" });
  if (userId) {
    res.end(JSON.stringify(userId));
  } else {
    res.end(JSON.stringify({ message: "Utilisateur non trouvé" }));
  }
}
module.exports = {
  users,
  addUser,
  getUserById,
};
