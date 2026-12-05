import express from 'express';
import cors from 'cors';
import conectarDB from './config/db.js';
import routerAPI from './routes/index.js';

const app = express();
const PORT = process.env.PORT || 3000;


// Permite que el front (que está en otro dominio, Vercel) le pida datos a esta API
app.use(cors());
app.use( express.json() );

app.get('/', (req, res) => {
    res.json({ mensaje: 'API de Divy funcionando' });
});

routerAPI(app);

conectarDB().then( () => {
    app.listen( PORT, () => {
        console.log(`Servidor en el puerto ${PORT}`);
    })
})

