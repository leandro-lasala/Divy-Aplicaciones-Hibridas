import gastoRouter from './gasto.router.js'
import usuarioRouter from './usuario.router.js'

const routerAPI = (app) => {
    // **************** Agrupa las rutas de cada recurso bajo su propio prefijo de API ****************
    app.use('/api/gastos', gastoRouter);
    app.use('/api/usuarios', usuarioRouter);
}

export default routerAPI