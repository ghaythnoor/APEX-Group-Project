const jsonServer = require("json-server");
const path = require("path");

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));

server.use(jsonServer.defaults({ static: path.join(__dirname, "dist") }));
server.use(jsonServer.bodyParser);
server.use("/api", router);

server.listen(process.env.PORT || 3001, "0.0.0.0", () => {
  console.log("APEX server is running");
});
