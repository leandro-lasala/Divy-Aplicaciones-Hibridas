import gastoRouter from './gasto.router.js'
import usuarioRouter from './usuario.router.js'

const routerAPI = (app) => {
    app.use('/api/gastos', gastoRouter);
    app.use('/api/usuarios', usuarioRouter);
}

export default routerAPI