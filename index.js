const http = require("http");
const usersData = require("./users");

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);

  if(req.url === "/"){
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Create users page")
  }
  else if (req.url === "/users" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(usersData));
  } 
  else if (req.url.startsWith("/users/") && req.method === "GET") {
    const id = parseInt(req.url.split("/")[2]); // URLdan ID olish
    const oneUser = usersData.filter(user => user.id === id);

    if (oneUser) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(oneUser));
    } else {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("User not found");
    }
  } 
  
  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Page not found");
  }
});

server.listen(3000, () => {
  console.log("Server ishlayapti port 3000 da");
});