import { type SignOptions } from "jsonwebtoken";

export type ErrorDetails = {
  field?: string;
  message?: string;
};

export type ErrorType = {
  type?: string;
  details?: ErrorDetails[];
};

export type Errorresponse = string | ErrorType;

export type Roles = "admin" | "member";

export type JWTSignOptions = Pick<SignOptions, "expiresIn">;

export interface Payload {
  userId: string;
  role: Roles;
  email: string;
  tokenVersion: number;
}
