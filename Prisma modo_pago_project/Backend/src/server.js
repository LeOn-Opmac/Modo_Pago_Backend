import express from 'express';
import cors from 'cors';
import paymentRoutes from './routes/paymentMethod.routes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', paymentRoutes);

app.get('/', (req, res) => res.send('API Métodos de Pago corriendo'));

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
});