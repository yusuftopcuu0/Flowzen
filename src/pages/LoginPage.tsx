import { Flex } from "antd";
import { Navigate } from "react-router-dom";
import { AuthForm } from "../features/auth/components/AuthForm";
import { AuthLayout } from "../layouts/AuthLayout";
import { useAuthStore } from "../store/useAuthStore";

export const LoginPage = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  if (isAuthenticated) return <Navigate to="/" replace />;
  return (
    <AuthLayout>
      <Flex align="center" justify="center" style={{ minHeight: "100vh", padding: 16 }}>
        <AuthForm mode="login" />
      </Flex>
    </AuthLayout>
  );
};
