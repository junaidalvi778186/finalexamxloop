import { Schema, models, model, Types } from 'mongoose';

const CommentSchema = new Schema({
  author: String,
  text: String,
  createdAt: Date,
});

const ItemSchema = new Schema({
  title: String,
  description: String,
  userId: { type: Types.ObjectId, ref: 'User' },
  comments: [CommentSchema],
}, { timestamps: true });

ItemSchema.index({ userId: 1, createdAt: -1 });

export default models.Item || model('Item', ItemSchema);
