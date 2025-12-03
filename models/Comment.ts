import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IComment extends Document {
  computerSet: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

const CommentSchema = new Schema<IComment>(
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
    content: {
      type: String,
      required: [true, 'Treść komentarza jest wymagana'],
      trim: true,
      maxlength: [
        1000,
        'Komentarz nie może być dłuższy niż 1000 znaków',
      ],
    },
  },
  {
    timestamps: true,
  }
);

CommentSchema.index({ computerSet: 1, createdAt: -1 });

const Comment: Model<IComment> =
  mongoose.models.Comment ||
  mongoose.model<IComment>('Comment', CommentSchema);

export default Comment;
