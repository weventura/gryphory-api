import { Schema } from 'mongoose';

export const SessionFeatureSchema = new Schema(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    totalClicks: {
      type: Number,
      default: 0,
    },

    totalScrolls: {
      type: Number,
      default: 0,
    },

    totalKeydowns: {
      type: Number,
      default: 0,
    },

    sessionDuration: {
      type: Number,
      default: 0,
    },

    avgMouseSpeed: {
      type: Number,
      default: 0,
    },

    avgTimeBetweenKeys: {
      type: Number,
      default: 0,
    },

    mouseDistance: {
      type: Number,
      default: 0,
    },

    updatedAt: {
      type: Number,
      required: true,
    },
  },

  {
    timestamps: true,
  },
);
