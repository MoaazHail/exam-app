export type LoginFormValues = {
  email: string;
  password: string;
};

export type RegisterFormValues = {
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
};

export type LoginResponse = {
  message: string;
  token: string;
  user: {
    _id: string;
    username: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: string;
    isVerified: boolean;
    createdAt: string; // ISO date string
  };
}

export type ForgotPasswordResponse = {
  message: string;
  info: string;
}

export type VerifyResetCodeResponse = {
  status: string;
}

export type RegisterResponse = {
  message: string;
  token: string;
  user: {
    _id: string;
    username: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: string;
    isVerified: boolean;
    createdAt: string; // ISO date string
  };
}
