# welovedomains · conector MCP

**[Español](#español) · [English](#english)**

Busca dominios, deja la compra lista para pagar y maneja tu dominio y tu correo hablando con tu IA.
Search domains, get a ready-to-pay checkout and manage your domain and email by talking to your AI.

```
https://welovedomains.net/mcp
```

---

## Español

### ¿Qué es?

[welovedomains](https://welovedomains.net/ia) vende dominios con correo para negocios de México y Latinoamérica, sin tecnicismos.
Este conector (un servidor [MCP](https://modelcontextprotocol.io) remoto) deja que Claude, ChatGPT, Cursor o cualquier app compatible:

| Sin iniciar sesión | Con tu cuenta (OAuth) |
|---|---|
| `search_domains`: ver si un dominio está libre y cuánto cuesta | Ver tus dominios y cuándo se renuevan |
| `get_prices`: precios por país y extensión | Conectar tu dominio a Shopify, Wix, WordPress o Vercel |
| `create_checkout`: una liga de pago (dura 24 h) para que **tú** pagues | |
| | Crear correos (ventas@, hola@…) |
| | Regresar el último cambio |

La IA **nunca paga ni ve tu tarjeta**: el pago lo haces tú en Stripe. Los cambios piden un código de confirmación y se pueden deshacer.

**En ChatGPT** el conector sólo busca (`search_domains`, sin precios ni ligas de pago, por las reglas de OpenAI); la compra se termina en welovedomains.net.

### Conéctalo

| App | Cómo |
|---|---|
| **Claude** | Conectores → «+ Agregar» → «Agregar conector personalizado» → pega la dirección. [Guía](https://welovedomains.net/guias/conectar-dominio-con-claude) |
| **ChatGPT** | Plugins → «+» → «Add custom MCP server» → pega `https://welovedomains.net/mcp/chatgpt`. [Guía](https://welovedomains.net/guias/conectar-dominio-con-chatgpt) |
| **Claude Code** | `claude mcp add --transport http welovedomains https://welovedomains.net/mcp` |
| **Cursor** | [`examples/cursor/mcp.json`](examples/cursor/mcp.json) en `.cursor/mcp.json` |
| **VS Code** | [`examples/vscode/mcp.json`](examples/vscode/mcp.json) en `.vscode/mcp.json` |

### Pruébalo

> «¿Está libre tacosdonpepe.mx? Si sí, déjame la compra lista.»

> «Conecta tacosdonpepe.mx a mi tienda de Shopify.»

> «Crea el correo ventas@tacosdonpepe.mx.»

### Ejemplo en código

```bash
cd examples/node-client
npm install
npm start -- tacosdonpepe.mx
```

Lista las herramientas públicas y llama `search_domains`.

### API REST

Sin cuenta, respuestas `{ ok, data, error }`. Especificación: [`/openapi.json`](https://welovedomains.net/openapi.json) · página: [welovedomains.net/api](https://welovedomains.net/api).

```bash
curl "https://welovedomains.net/api/v1/domains/search?query=tacosdonpepe"
curl "https://welovedomains.net/api/v1/prices"
```

`POST /api/v1/checkout` devuelve la liga de pago para que la persona pague.

### Detalles técnicos

- Transporte: Streamable HTTP, sin sesión.
- Autorización: OAuth 2.1 con PKCE (S256), registro dinámico de clientes (DCR) y Client ID Metadata Documents. Metadatos en `https://welovedomains.net/.well-known/oauth-protected-resource/mcp`.
- Descubrimiento: `https://welovedomains.net/.well-known/mcp.json`.
- Para IAs: [`llms.txt`](https://welovedomains.net/llms.txt) y [`llms-full.txt`](https://welovedomains.net/llms-full.txt).
- Registro oficial de MCP: `net.welovedomains/welovedomains` ([`server.json`](server.json)).

### Soporte

hola@welovecode.mx · [welovedomains.net](https://welovedomains.net) · [Aviso de privacidad](https://welovedomains.net/mx/privacidad)

---

## English

### What is it?

[welovedomains](https://welovedomains.net/ia) sells domains with email for small businesses in Mexico and Latin America, with zero technical jargon.
This connector (a remote [MCP](https://modelcontextprotocol.io) server) lets Claude, ChatGPT, Cursor or any compatible app:

| No sign-in | With your account (OAuth) |
|---|---|
| `search_domains`: availability and price | List your domains and renewal dates |
| `get_prices`: prices by country and extension | Point your domain to Shopify, Wix, WordPress or Vercel |
| `create_checkout`: a payment link (valid 24 h) that **you** pay | |
| | Create mailboxes (sales@, hello@…) |
| | Undo the last change |

Your AI **never pays or sees your card**: you pay on Stripe. Changes require a confirmation code and can be undone.

**In ChatGPT** the connector only searches (`search_domains`, no prices or payment links, per OpenAI policy); checkout finishes on welovedomains.net.

### Connect it

| App | How |
|---|---|
| **Claude** | Connectors → "+ Add" → "Add custom connector" → paste the URL |
| **ChatGPT** | Plugins → "+" → "Add custom MCP server" → paste `https://welovedomains.net/mcp/chatgpt` |
| **Claude Code** | `claude mcp add --transport http welovedomains https://welovedomains.net/mcp` |
| **Cursor** | [`examples/cursor/mcp.json`](examples/cursor/mcp.json) → `.cursor/mcp.json` |
| **VS Code** | [`examples/vscode/mcp.json`](examples/vscode/mcp.json) → `.vscode/mcp.json` |

### Try it

> "Is tacosdonpepe.mx available? If so, get the checkout ready for me."

> "Point tacosdonpepe.mx to my Shopify store."

### Code example

```bash
cd examples/node-client
npm install
npm start -- tacosdonpepe.mx
```

Lists the public tools and calls `search_domains`.

### REST API

No auth, `{ ok, data, error }` envelope. Spec: [`/openapi.json`](https://welovedomains.net/openapi.json). Endpoints: `GET /api/v1/domains/search?query=`, `GET /api/v1/prices`, `POST /api/v1/checkout`.

### Technical details

- Transport: Streamable HTTP, stateless.
- Auth: OAuth 2.1 + PKCE (S256), Dynamic Client Registration and Client ID Metadata Documents. Metadata at `https://welovedomains.net/.well-known/oauth-protected-resource/mcp`.
- For AIs: [`llms.txt`](https://welovedomains.net/llms.txt).
- Official MCP Registry: `net.welovedomains/welovedomains` ([`server.json`](server.json)).

### License

[MIT](LICENSE). This repository holds docs and examples; the server itself runs at welovedomains.net.
