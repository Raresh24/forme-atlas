// Tiny static server (no dependencies): `node serve.mjs [port]`. ES modules need http://, not file://.
import { start } from './tools/server.mjs';
start(+process.argv[2] || 5173);
