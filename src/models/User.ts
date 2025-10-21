/**
 * User Model
 * 
 * Represents a user in the VulnTrace system.
 * Passwords are hashed using bcryptjs before storage.
 * 
 * Security Considerations:
 * - Passwords are never stored in plain text
 * - Email addresses are unique and validated
 * - Sensitive fields are excluded from default queries
 */

import { Schema, model, models, Document } from 'mongoose';

export interface IUser extends Document {
  _id: string;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address',
      ],
      index: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters long'],
      select: false, // Exclude password from default queries for security
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

// Export the model, using existing model if already compiled
// Note: Email index is defined in schema, no need for separate index declaration
export default models.User || model<IUser>('User', UserSchema);

