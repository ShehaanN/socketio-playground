import { createServer } from "node:http";
import { Server } from "socket.io";

const app = createServer();

const io = new Server(app);

app.listen(4000);
