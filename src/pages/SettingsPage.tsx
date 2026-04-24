import { App, Button, Card, Form, Input, Row, Col, Space, Switch, Typography } from "antd";
import { ThemeToggle } from "../components/common/ThemeToggle";
import { useAuthStore } from "../store/useAuthStore";
import { useTaskStore } from "../store/useTaskStore";
import { useUIStore } from "../store/useUIStore";

export const SettingsPage = () => {
  const { message } = App.useApp();
  const user = useAuthStore((state) => state.user);
  const notificationsEnabled = useUIStore((state) => state.notificationsEnabled);
  const compactMode = useUIStore((state) => state.compactMode);
  const setNotificationsEnabled = useUIStore((state) => state.setNotificationsEnabled);
  const setCompactMode = useUIStore((state) => state.setCompactMode);
  const resetWorkspace = useTaskStore((state) => state.resetWorkspace);

  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} xl={12}>
        <Card title="Profil Ayarlari">
          <Form layout="vertical">
            <Form.Item label="Ad Soyad">
              <Input defaultValue={user?.name} />
            </Form.Item>
            <Form.Item label="E-posta">
              <Input defaultValue={user?.email} disabled />
            </Form.Item>
            <Button type="primary" onClick={() => message.success("Profil degisiklikleri kaydedildi (mock).")}>
              Kaydet
            </Button>
          </Form>
        </Card>
      </Col>
      <Col xs={24} xl={12}>
        <Card title="Gorunum ve Tercihler">
          <Space direction="vertical" style={{ width: "100%" }}>
            <Typography.Text>Tema</Typography.Text>
            <ThemeToggle />
            <Space style={{ width: "100%", justifyContent: "space-between" }}>
              <Typography.Text>Bildirimleri aktif et</Typography.Text>
              <Switch checked={notificationsEnabled} onChange={setNotificationsEnabled} />
            </Space>
            <Space style={{ width: "100%", justifyContent: "space-between" }}>
              <Typography.Text>Kompakt UI</Typography.Text>
              <Switch checked={compactMode} onChange={setCompactMode} />
            </Space>
          </Space>
        </Card>
      </Col>
      <Col span={24}>
        <Card title="Veri Yonetimi">
          <Space direction="vertical">
            <Typography.Text type="secondary">
              Local storage uzerindeki task, yorum ve aktivite verilerini sifirlar.
            </Typography.Text>
            <Button
              danger
              onClick={() => {
                resetWorkspace();
                message.success("Workspace verileri sifirlandi.");
              }}
            >
              Verileri Sifirla
            </Button>
          </Space>
        </Card>
      </Col>
    </Row>
  );
};
