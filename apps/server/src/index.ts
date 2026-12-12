import { createGameServer } from './app.js';

const port=Number(process.env.PORT??2567);const {server}=createGameServer();
await server.listen(port);console.log(`SquareUp authoritative server listening on ${port}`);
