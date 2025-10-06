import Evento, { IEvento } from '../models/evento';
import mongoose from 'mongoose';
import Usuario from '../models/usuario';

export const createEvento = async (data: IEvento) => {
  const ev = new Evento(data);
  return await ev.save();
};
/*
export const getAllEventos = async () => {
  return await Evento.find().sort({ createdAt: -1 });
};
*/

export const addApuntadoToEvento = async (eventoId: string, usuarioId: string) => {
  if (!mongoose.Types.ObjectId.isValid(eventoId) || !mongoose.Types.ObjectId.isValid(usuarioId)) {
    const e: any = new Error('ID inválido');
    e.status = 400;
    throw e;
  }

  // (opcional pero recomendable) verificar que el usuario existe
  const userExists = await Usuario.findById(usuarioId).select('_id');
  if (!userExists) {
    const e: any = new Error('Usuario no encontrado');
    e.status = 404;
    throw e;
  }

  const updated = await (await import('../models/evento')).default.findByIdAndUpdate(
    eventoId,
    { $addToSet: { apuntados: userExists._id } }, // evita duplicados de forma atómica
    { new: true }
  );

  if (!updated) {
    const e: any = new Error('Evento no encontrado');
    e.status = 404;
    throw e;
  }
  return updated;
};

export const removeApuntadoFromEvento = async (eventoId: string, usuarioId: string) => {
  if (!mongoose.Types.ObjectId.isValid(eventoId) || !mongoose.Types.ObjectId.isValid(usuarioId)) {
    const e: any = new Error('ID inválido');
    e.status = 400;
    throw e;
  }

  const updated = await (await import('../models/evento')).default.findByIdAndUpdate(
    eventoId,
    { $pull: { apuntados: new mongoose.Types.ObjectId(usuarioId) } },
    { new: true }
  );

  if (!updated) {
    const e: any = new Error('Evento no encontrado');
    e.status = 404;
    throw e;
  }
  return updated;
};

//getAllEventos
export const getAllEventos = async () => {
  return await Evento.find();
};


export const getEventoById = async (id: string) => {
  return await Evento.findById(id);
};

export const updateEvento = async (id: string, data: Partial<IEvento>) => {
  return await Evento.findByIdAndUpdate(id, data, { new: true });
}

export const deleteEvento = async (id: string) => {
  return await Evento.deleteOne({ _id: id });
};
