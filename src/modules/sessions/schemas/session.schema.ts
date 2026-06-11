import mongoose from 'mongoose';

export const SessionSchema = new mongoose.Schema(
  {
    clientId: {
      type: String,
      required: true,
      index: true,
    },
    sessionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    status: {
      type: String,
      required: true,
      default: 'active',
    },
    startedAt: {
      type: Number,
      required: true,
    },
    endedAt: {
      type: Number,
      default: null,
    },
    lastActivityAt: {
      type: Number,
      required: true,
    },
    totalEvents: {
      type: Number,
      default: 0,
    },
    riskScore: {
      type: Number,
      default: 0,
    },

    metadata: {
      userAgent: String,
      language: String,
      platform: String,
      screenWidth: Number,
      screenHeight: Number,
    },
  },
  {
    timestamps: true,
  },
);
