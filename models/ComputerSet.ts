import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IComputerSet extends Document {
  title: string;
  description: string;
  processor: string;
  motherboard: string;
  ram: string;
  gpu: string;
  storage: string;
  powerSupply: string;
  pcCase: string;
  cooling: string;
  category: string;
  totalPrice: number;
  images: string[];
  author: mongoose.Types.ObjectId;
  averageRating: number;
  ratingsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const ComputerSetSchema = new Schema<IComputerSet>(
  {
    title: {
      type: String,
      required: [true, 'Tytuł jest wymagany'],
      trim: true,
      maxlength: [100, 'Tytuł nie może być dłuższy niż 100 znaków'],
    },
    description: {
      type: String,
      required: [true, 'Opis jest wymagany'],
      trim: true,
      maxlength: [2000, 'Opis nie może być dłuższy niż 2000 znaków'],
    },
    processor: {
      type: String,
      required: [true, 'Procesor jest wymagany'],
      trim: true,
    },
    motherboard: {
      type: String,
      required: [true, 'Płyta główna jest wymagana'],
      trim: true,
    },
    ram: {
      type: String,
      required: [true, 'RAM jest wymagany'],
      trim: true,
    },
    gpu: {
      type: String,
      required: [true, 'Karta graficzna jest wymagana'],
      trim: true,
    },
    storage: {
      type: String,
      required: [true, 'Pamięć masowa jest wymagana'],
      trim: true,
    },
    powerSupply: {
      type: String,
      required: [true, 'Zasilacz jest wymagany'],
      trim: true,
    },
    pcCase: {
      type: String,
      required: [true, 'Obudowa jest wymagana'],
      trim: true,
    },
    cooling: {
      type: String,
      trim: true,
      default: 'Standardowe chłodzenie',
    },
    category: {
      type: String,
      required: [true, 'Kategoria jest wymagana'],
      enum: [
        'Gaming',
        'Workstation',
        'Office',
        'Budget',
        'High-End',
        'Server',
      ],
      default: 'Gaming',
    },
    totalPrice: {
      type: Number,
      required: [true, 'Cena jest wymagana'],
      min: [0, 'Cena nie może być ujemna'],
    },
    images: {
      type: [String],
      default: [],
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    ratingsCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

ComputerSetSchema.index({ averageRating: -1, ratingsCount: -1 });
ComputerSetSchema.index({ author: 1 });
ComputerSetSchema.index({ createdAt: -1 });
ComputerSetSchema.index({ category: 1 });

const ComputerSet: Model<IComputerSet> =
  mongoose.models.ComputerSet ||
  mongoose.model<IComputerSet>('ComputerSet', ComputerSetSchema);

export default ComputerSet;
