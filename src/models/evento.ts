import mongoose, { Types } from "mongoose";

const eventoSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    schedule: { type: String, required: true, trim: true }, // "16:30 - 17:30"
    address: { type: String, trim: true },
    // NUEVO: usuarios apuntados
    apuntados: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",           // asegúrate que tu modelo de usuario exporta con nombre 'Usuario'
        required: true,
        default: [],
      },
    ],
  },
  { timestamps: false, versionKey: false }
);

export interface IEvento {
  _id: Types.ObjectId;
  name: string;
  schedule: string;
  address?: string;
  apuntados: Types.ObjectId[];   // NUEVO
}

const Evento = mongoose.model('Evento', eventoSchema);
export default Evento;
