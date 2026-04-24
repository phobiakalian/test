const express = require('express');
const app = express();

// Port harus dinamis agar Northflank bisa melakukan routing
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
    res.send(`
        <body style="background-color: #0d0d0d; color: #00ff00; font-family: monospace; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh;">
            <h1>EL CIENCO SYSTEM ACTIVE</h1>
            <p>[ STATUS: DEPLOYED IN NORTHFLANK ]</p>
            <p>[ TARGET: HACKER GROUP 2310 ]</p>
            <div style="border: 1px solid #00ff00; padding: 20px;">
                Dunia mungkin hancur, tapi kode ini tetap berjalan.
            </div>
        </body>
    `);
});

// Endpoint untuk menjaga detak jantung sistem (Keep-alive)
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'v8.0_online', memory: process.memoryUsage().rss });
});

app.listen(PORT, () => {
    console.log(`[!] El cienco aktif pada port ${PORT}`);
});
