import express from 'express'

const app = express()

app.use(express.json())

const PORT = 3000

const gastos = [
  { id: 1, descripcion: 'Supermercado', monto: 15000 },
  { id: 2, descripcion: 'Colectivo', monto: 1200 }
]

app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Divy funcionando' })
})

app.get('/gastos', (req, res) => {
  res.json(gastos)
})

app.get('/gastos/:id', (req, res) => {
  const gasto = gastos.find((g) => g.id === Number(req.params.id))

  if (!gasto) {
    return res.status(404).json({ mensaje: 'Gasto no encontrado' })
  }

  res.json(gasto)
})

app.post('/gastos', (req, res) => {
  const { descripcion, monto } = req.body ?? {}

  if (!descripcion || typeof monto !== 'number' || monto <= 0) {
    return res.status(400).json({ mensaje: 'Datos inválidos' })
  }

  const nuevo = { id: gastos.length + 1, descripcion, monto }
  gastos.push(nuevo)

  res.status(201).json(nuevo)
})

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`)
})

