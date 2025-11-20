import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const crearMetodo = async (req, res) => {
  try {
    const { numero, nombre, detalle } = req.body;
    const metodo = await prisma.paymentMethod.create({
      data: { numero: Number(numero), nombre, detalle }
    });
    res.status(201).json(metodo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear método de pago' });
  }
};

export const listarMetodos = async (req, res) => {
  try {
    const metodos = await prisma.paymentMethod.findMany({
      orderBy: { numero: 'asc' }
    });
    res.json(metodos);
  } catch (error) {
    res.status(500).json({ error: 'Error al listar' });
  }
};

export const eliminarMetodo = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.paymentMethod.delete({ where: { id: Number(id) } });
    res.json({ message: 'Eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar' });
  }
};