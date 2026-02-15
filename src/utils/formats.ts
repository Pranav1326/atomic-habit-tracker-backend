import type { Response } from "express";

export const successResponse = (response: Response, data?: any, message?: string, status: number = 200) => {
  return response.status(status).json({
    success: true,
    message,
    data,
  })
};

export const errorResponse = (response: Response, message: string, status: number = 500) => {
  return response.status(status).json({
    success: false,
    error: message,
  });
}