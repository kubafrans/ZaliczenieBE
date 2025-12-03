import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IRating extends Document {
  computerSet: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  rating: number;
  createdAt: Date;
  updatedAt: Date;
}

const RatingSchema = new Schema<IRating>(
  {
    computerSet: {
      type: Schema.Types.ObjectId,
      ref: 'ComputerSet',
      required: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    rating: {
      type: Number,
      required: [true, 'Ocena jest wymagana'],
      min: [1, 'Minimalna ocena to 1'],
      max: [5, 'Maksymalna ocena to 5'],
    },
  },
  {
    timestamps: true,
  }
);

RatingSchema.index({ computerSet: 1, user: 1 }, { unique: true });

const Rating: Model<IRating> =
  mongoose.models.Rating ||
  mongoose.model<IRating>('Rating', RatingSchema);

export default Rating;
