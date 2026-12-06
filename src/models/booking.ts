import mongoose, { Model } from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    duration: { type: String, required: true },
    startLocation: { type: String, required: true },
    endLocation: { type: String, required: true },
    status: { type: String, required: true },
    price: { type: Number, required: true },
    photos: {
      type: [mongoose.Schema.Types.ObjectId],
      required: true,
    },
    date: { type: Date, required: true },
    guide: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Guide",
      required: true,
    },
    participants: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "Client",
      required: true,
    },
    activeManager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Manager",
      required: true,
    },
  },
  { timestamps: true },
);

type BookingDocument = mongoose.InferSchemaType<typeof bookingSchema>;

export const Booking: Model<BookingDocument> =
  mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
