import { Col, Layout, Row, Space, Typography } from "antd";
import type { PropsWithChildren } from "react";

export const AuthLayout = ({ children }: PropsWithChildren) => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Row style={{ minHeight: "100vh", width: "100%" }}>
        <Col xs={0} md={12} className="auth-hero">
          <Space direction="vertical" size={20} className="auth-hero-content">
            <Typography.Title level={1} style={{ color: "#fff", margin: 0 }}>
              Build momentum, every day.
            </Typography.Title>
            <Typography.Paragraph style={{ color: "rgba(255,255,255,.85)", maxWidth: 460 }}>
              Flowzen ile tasklerini ritmik sekilde yonet, odagini koru ve ekip icinde gorunur ilerleme yarat.
            </Typography.Paragraph>
          </Space>
        </Col>
        <Col xs={24} md={12} className="auth-panel">
          {children}
        </Col>
      </Row>
    </Layout>
  );
};
