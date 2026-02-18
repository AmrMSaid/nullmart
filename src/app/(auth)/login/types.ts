export interface SuccessLogin {
  message: "success";
  user: UserInterface;
  token: string;
}

export interface FailedLogin {
  message: "failed" | "error";
  error: string;
  user?: UserInterface;
  token?: string;
}

export type LoginResponse = SuccessLogin | FailedLogin;

export interface UserInterface {
  name: string;
  email: string;
  role: string;
}
