import apiClient from "@/lib/apiClient";
import type {
  ApiResponse,
  AuthUser,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  VerifyLoginOtpData,
  VerifyLoginOtpPayload,
} from "@/types/auth.type";

export const userRegister = (payload: RegisterPayload) => {
  return apiClient("/api/v1/auth/register", {
    method: "POST",
    body: payload,
  });
};

export const userLogin = (payload: LoginPayload) => {
  return apiClient("/api/v1/auth/login", {
    method: "POST",
    body: payload,
  });
};

export const verifyLoginOtp = (payload: VerifyLoginOtpPayload) => {
  return apiClient<ApiResponse<VerifyLoginOtpData>>(
    "/api/v1/auth/verify-login-otp",
    {
      method: "POST",
      body: payload,
    },
  );
};

export const getMe = () => {
  return apiClient<ApiResponse<AuthUser>>("/api/v1/auth/me", {
    method: "GET",
  });
};

export const userLogout = () => {
  return apiClient("/api/v1/auth/logout", {
    method: "POST",
  });
};

export const refreshToken = () => {
  return apiClient("/api/v1/auth/refresh-token", {
    method: "POST",
  });
};


// Request password reset OTP
export const forgotPassword = (
  payload: ForgotPasswordPayload,
) => {
  return apiClient<ApiResponse>(
    "/api/v1/auth/forgot-password",
    {
      method: "POST",
      body: payload,
    },
  );
};


// Reset password with OTP
export const resetPassword = (
  payload: ResetPasswordPayload,
) => {
  return apiClient<ApiResponse>(
    "/api/v1/auth/reset-password",
    {
      method: "POST",
      body: payload,
    },
  );
};
