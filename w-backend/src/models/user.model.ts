import mongoose, { Schema, Document } from 'mongoose';

// 1. Define the TypeScript interface for a User document.
//    This provides strong typing for our user objects throughout the application.
//    It extends `mongoose.Document` to include Mongoose-specific properties like `_id`.
export interface IUser extends Document {
  username: string;
  password?: string; // Password is required for creation but optional when fetching data (we'll exclude it).
}

// 2. Define the Mongoose schema for the User model.
//    This schema enforces the data structure in the MongoDB 'users' collection.
const UserSchema: Schema = new Schema(
  {
    username: {
      type: String,
      required: [true, 'Username is required.'],
      unique: true, // Ensures no two users can have the same username.
      trim: true,   // Removes leading/trailing whitespace.
    },
    password: {
      type: String,
      required: [true, 'Password is required.'],
      minlength: [6, 'Password must be at least 6 characters long.'],
    },
  },
  {
    // Automatically add `createdAt` and `updatedAt` fields to each document.
    timestamps: true,
  }
);

// 3. Create and export the Mongoose model.
//    This `User` object is what we will use to interact with the database
//    (e.g., User.findOne(), new User().save()).
const User = mongoose.model<IUser>('User', UserSchema);

export default User;