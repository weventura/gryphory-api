import mongoose from 'mongoose';

export const EventSchema = new mongoose.Schema({
  clientId: {
    type: String,
    required: true,
    index: true,
  },
  sessionId: {
    type: String,
    required: true,
    index: true,
  },
  type: {
    type: String,
    required: true,
    index: true,
  },
  timestamp: {
    type: Number,
    required: true,
    index: true,
  },
  payload: {
    type: Object,
    required: true,
  },
});
