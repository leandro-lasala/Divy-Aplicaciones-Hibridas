import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

// **************** La dirección de MongoDB se configura desde las variables de entorno ****************
const MONGODB_URI = process.env.MONGODB_URI;

const conectarDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Conexion correcta con MongoDB");
    } catch (error) {
        console.error(`Error al conectarse con MongoDB ${error}`);
        process.exit(1);
        
        
    }
}

export default conectarDB;

