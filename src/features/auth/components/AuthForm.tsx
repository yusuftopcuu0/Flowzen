import { App, Button, Card, Divider, Form, Input, Progress, Typography } from "antd";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../store/useAuthStore";

interface AuthFormProps {
  mode: "login" | "register";
}

export const AuthForm = ({ mode }: AuthFormProps) => {
  const { message } = App.useApp();
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);
  const navigate = useNavigate();

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <Card style={{ maxWidth: 420, width: "100%" }} className="glass-card">
        <Typography.Title level={3}>
          {mode === "login" ? "Flowzen'e Giris" : "Flowzen Hesap Olustur"}
        </Typography.Title>
        <Typography.Paragraph type="secondary">
          Takim ritmini kaybetmeden odakli calis. Tum gorevlerin tek panelde.
        </Typography.Paragraph>
      <Form
        layout="vertical"
        onFinish={(values: { name?: string; email: string; password: string }) => {
          try {
            if (mode === "register") register(values.name ?? "", values.email, values.password);
            else login(values.email, values.password);
            message.success("Hos geldin, Flowzen hazir.");
            navigate("/");
          } catch (error) {
            message.error(error instanceof Error ? error.message : "Beklenmeyen bir hata olustu.");
          }
        }}
      >
        {mode === "register" && (
          <Form.Item label="Ad Soyad" name="name" rules={[{ required: true, min: 3 }]}>
            <Input />
          </Form.Item>
        )}
        <Form.Item label="E-posta" name="email" rules={[{ required: true, type: "email" }]}>
          <Input />
        </Form.Item>
        <Form.Item
          label="Sifre"
          name="password"
          rules={[
            { required: true, min: 8, message: "Sifre en az 8 karakter olmali." },
            {
              pattern: /^(?=.*[A-Z])(?=.*\d).+$/,
              message: "En az 1 buyuk harf ve 1 rakam icermeli.",
            },
          ]}
        >
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>
          {mode === "login" ? "Giris Yap" : "Kayit Ol"}
        </Button>
      </Form>
      <Divider />
      <Typography.Text type="secondary">Tamamlama ritmi hedefi</Typography.Text>
      <Progress percent={78} size="small" style={{ marginTop: 6 }} />
      <Typography.Paragraph style={{ marginTop: 12, marginBottom: 0 }}>
        {mode === "login" ? "Hesabin yok mu?" : "Zaten hesabin var mi?"}{" "}
        <Link to={mode === "login" ? "/register" : "/login"}>
          {mode === "login" ? "Kayit ol" : "Giris yap"}
        </Link>
      </Typography.Paragraph>
      </Card>
    </motion.div>
  );
};
