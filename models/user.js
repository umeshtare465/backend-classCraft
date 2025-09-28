import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    username: String,
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: String,
    queries: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "query",
      },
    ],
    session_id: String,
  },
  { timestamps: true }
);

const userModel = mongoose.model("User", userSchema);

export default userModel;
