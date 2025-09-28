import mongoose from "mongoose";

const querySchema = new mongoose.Schema(
  {
    content: String,

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    status: {
      type: String,
      enum: ["open", "closed", "pending"],
      default: "open",
    },
  },
  { timestamps: true }
);

const queryModel = mongoose.model("Query", querySchema);

export default queryModel;
