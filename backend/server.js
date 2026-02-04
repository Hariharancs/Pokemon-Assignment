// backend/src/index.js
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mainRouter = require('./src/routes/index'); // The "Dispatcher"

const app = express();

const PORT = process.env.PORT || 3000;
const VERSION = process.env.VERSION || 'v1';

// Global Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Landing Page - HTML
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Pokemon API</title>
        <style>
          body { font-family: sans-serif; background: #f6f8fa; padding: 40px; }
          h1 { color: #ef5350; }
          code { background: #eee; padding: 4px 8px; border-radius: 4px; font-size: 0.95rem; }
          ul { line-height: 1.8; }
          li { margin-bottom: 10px; }
          span { color: #555; margin-left: 6px; }
        </style>
      </head>
      <body>
        <h1>⚡ Pokemon API Server</h1>
        <h2>Available Endpoints:</h2>
        <ul>
          <li><code>/v1/api/pokemon</code><span>— Get the list of all Pokémon</span></li>
        </ul>
        <p><strong>How to Use:</strong></p>
        <table border="1" cellpadding="8" cellspacing="0">
          <tr>
            <th>Request</th>
            <th>Result</th>
          </tr>
          <tr>
            <td><code>GET /v1/api/pokemon</code></td>
            <td>Returns page 1 (Pokemon 1-5)</td>
          </tr>
          <tr>
            <td><code>GET /v1/api/pokemon?page=2</code></td>
            <td>Returns page 2 (Pokemon 6-10)</td>
          </tr>
          <tr>
            <td><code>GET /v1/api/pokemon?page=3</code></td>
            <td>Returns page 3 (Pokemon 11-15)</td>
          </tr>
        </table>
        <ul>
          <li><code>/v1/api/pokemon/{id}</code><span>— Get details of a specific Pokémon</span></li>
        </ul>
        
        <table border="1" cellpadding="8" cellspacing="0">
        <tr>
          <th>Request</th>
          <th>Result</th>
        </tr>
        <tr>
          <td><code>GET /v1/api/pokemon/1</code></td>
          <td>Returns details for Pokémon with ID 1 (Bulbasaur)</td>
        </tr>
        <tr>
          <td><code>GET /v1/api/pokemon/Pikachu</code></td>
          <td>Returns details for Pokémon with name "Pikachu"</td>
        </tr>
      </table>
      </body>
    </html>
  `);
});

// API Root JSON
app.get(`/${VERSION}/api`, (req, res) => {
  res.json({
    status: "ok",
    message: `API ${VERSION} is running 🚀`,
    endpoints: {
      listPokemon: `/${VERSION}/api/pokemon`,
      getPokemonById: `/${VERSION}/api/pokemon/{id}`
    }
  });
});

// Modular Routes
app.use(`/${VERSION}/api`, mainRouter);

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong on the server!' });
});


app.listen(PORT, () => {
    console.log(`🚀 Server running in production mode on port ${PORT}`);
});

module.exports = app;