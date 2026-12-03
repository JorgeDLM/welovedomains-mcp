// Lists the welovedomains connector tools and searches a domain (no sign-in needed).
// Lista las herramientas del conector de welovedomains y busca un dominio (sin iniciar sesión).
//
//   npm install && npm start
//   npm start -- tacosdonpepe.mx      # also calls search_domains / también busca
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const URL_MCP = new URL(process.env.WLD_MCP_URL ?? 'https://welovedomains.net/mcp');
const dominio = process.argv[2];

const client = new Client({ name: 'welovedomains-example', version: '1.0.0' });
await client.connect(new StreamableHTTPClientTransport(URL_MCP));

const { tools } = await client.listTools();
for (const t of tools) console.log(`• ${t.name} — ${t.title ?? t.description ?? ''}`);

if (dominio) {
  const r = await client.callTool({ name: 'search_domains', arguments: { query: dominio } });
  for (const c of r.content ?? []) if (c.type === 'text') console.log(`\n${c.text}`);
}

await client.close();
