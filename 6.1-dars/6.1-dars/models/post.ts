import { InferSchemaType, model, Model, models, Schema } from "mongoose";

const postModel = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    text: {
      type: String,
      required: true,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export type PostType = InferSchemaType<typeof postModel>;
export const PostSchema: Model<PostType> =
  models.Post || model("Post", postModel);
