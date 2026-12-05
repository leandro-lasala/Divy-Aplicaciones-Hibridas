import express from 'express';
import cors from 'cors';
import conectarDB from './config/db.js';
import routerAPI from './routes/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

// **************** Habilita las solicitudes del frontend y permite recibir cuerpos JSON ****************
app.use(cors());
app.use( express.json() );

// **************** Ruta simple para comprobar que la API está disponible ****************
app.get('/', (req, res) => {
    res.json({ mensaje: 'API de Divy funcionando' });
});

// **************** Registra las rutas de gastos y usuarios antes de iniciar el servidor ****************
routerAPI(app);

// **************** La API empieza a escuchar solo después de conectar con la base de datos ****************
conectarDB().then( () => {
    app.listen( PORT, () => {
        console.log(`Servidor en el puerto ${PORT}`);
    })
})

