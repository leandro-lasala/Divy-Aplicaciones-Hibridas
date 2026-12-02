import gastoRouter from './gasto.router.js'

const routerAPI = (app) => {
    app.use('/api/gastos', gastoRouter);
}

export default routerAPI