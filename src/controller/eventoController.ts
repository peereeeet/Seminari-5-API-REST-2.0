import { Request, Response } from 'express';
import {
  createEvento,
  getAllEventos,
  addApuntadoToEvento, 
  removeApuntadoFromEvento,
  getEventoById,
  updateEvento,
  deleteEvento
} from '../services/eventoServices';

export const createEventoHandler = async (req: Request, res: Response) => {
  try {
    const data = await createEvento(req.body);
    res.json(data); // si quieres 201: res.status(201).json(data)
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAlleventoHandler = async (_req: Request, res: Response) => {
  try {
    const data = await getAllEventos();
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const addApuntadoHandler = async (req: Request, res: Response) => {
  try {
    const { eventoId, usuarioId } = req.params;
    const updated = await addApuntadoToEvento(eventoId, usuarioId);
    return res.status(200).json(updated);
  } catch (error: any) {
    const status = error.status || 500;
    return res.status(status).json({ message: error.message || 'Error añadiendo apuntado' });
  }
};

export const removeApuntadoHandler = async (req: Request, res: Response) => {
  try {
    const { eventoId, usuarioId } = req.params;
    const updated = await removeApuntadoFromEvento(eventoId, usuarioId);
    return res.status(200).json(updated);
  } catch (error: any) {
    const status = error.status || 500;
    return res.status(status).json({ message: error.message || 'Error quitando apuntado' });
  }
};

export const getEventoByIdHandler = async (req: Request, res: Response) => {
  try {
    const data = await getEventoById(req.params.id);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateEventoHandler = async (req: Request, res: Response) => {
  try {
    const data = await updateEvento(req.params.id, req.body);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteEventoHandler = async (req: Request, res: Response) => {
  try {
    const data = await deleteEvento(req.params.id);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
