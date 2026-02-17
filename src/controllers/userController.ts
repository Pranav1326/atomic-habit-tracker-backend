import type { Request, Response } from 'express';
import { errorResponse, successResponse } from '../utils/formats';
import User from "../models/User";

export const UserController = {
  async createUser(req: Request, res: Response) {
    try {
      const { username, email, password } = req.body;

      if (!username || !email || !password) {
        return errorResponse(res, 'Missing required fields');
      }

      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return errorResponse(res, 'Email already in use');
      }

      // basic encryption of password
      const encryptedPassword = Buffer.from(password).toString('base64');
      
      await User.create({
        username,
        email,
        password: encryptedPassword
      });
      return successResponse(res, null, "User created successfully.", 201);
      
    } catch (error) {
      console.error('Error creating user:', error);
      return errorResponse(res, 'Failed to create user');
    }
  },

  async getUser(_req: Request, res: Response) {
    try {
      const user = await User.findOne();
      if (!user) {
        return errorResponse(res, 'User not found', 404);
      }
      return successResponse(res, user);
    } catch (error) {
      console.error('Error fetching user:', error);
      return errorResponse(res, 'Failed to fetch user');
    }
  },

  async updateUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { username, email, password } = req.body;

      const user = await User.findById(id);
      if (!user) {
        return errorResponse(res, 'User not found', 404);
      }

      if (username) user.username = username;
      if (email) user.email = email;
      if (password) user.password = Buffer.from(password).toString('base64');

      await user.save();
      return successResponse(res, user, "User updated successfully.");
      
    } catch (error) {
      console.error('Error updating user:', error);
      return errorResponse(res, 'Failed to update user');
    }
  },

  async deleteUser(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const user = await User.findById(id);
      if (!user) {
        return errorResponse(res, 'User not found', 404);
      }

      await User.deleteOne({ _id: id });
      return successResponse(res, null, "User deleted successfully.");
      
    } catch (error) {
      console.error('Error deleting user:', error);
      return errorResponse(res, 'Failed to delete user');
    }
  }
};