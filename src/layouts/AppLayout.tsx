import {
  BarChartOutlined,
  DashboardOutlined,
  LogoutOutlined,
  SettingOutlined,
  TeamOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import { Avatar, Badge, Button, Layout, Menu, Progress, Space, Typography } from "antd";
import { useMemo } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { ThemeToggle } from "../components/common/ThemeToggle";
import { useAuthStore } from "../store/useAuthStore";
import { useTaskStore } from "../store/useTaskStore";

const { Sider, Header, Content } = Layout;

export const MainLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const activities = useTaskStore((state) => state.activities);
  const streak = useMemo(() => {
    const set = new Set(activities.map((activity) => new Date(activity.createdAt).toDateString()));
    let value = 0;
    const date = new Date();
    while (set.has(date.toDateString())) {
      value += 1;
      date.setDate(date.getDate() - 1);
    }
    return value;
  }, [activities]);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider breakpoint="lg" collapsedWidth="0" width={240}>
        <div className="brand">Flowzen</div>
        <Menu
          theme="dark"
          selectedKeys={[location.pathname]}
          items={[
            { key: "/", icon: <DashboardOutlined />, label: <Link to="/">Dashboard</Link> },
            {
              key: "/tasks",
              icon: <UnorderedListOutlined />,
              label: <Link to="/tasks">Tasks</Link>,
            },
            {
              key: "/analytics",
              icon: <BarChartOutlined />,
              label: <Link to="/analytics">Analytics</Link>,
            },
            { key: "/team", icon: <TeamOutlined />, label: <Link to="/team">Team</Link> },
            {
              key: "/settings",
              icon: <SettingOutlined />,
              label: <Link to="/settings">Settings</Link>,
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header className="header">
          <Space>
            <Badge color="#faad14" text={`${streak} gun streak`} />
            <Progress percent={Math.min(100, streak * 10)} size="small" style={{ width: 120 }} showInfo={false} />
            <ThemeToggle />
            <Avatar>{user?.name.slice(0, 1).toUpperCase()}</Avatar>
            <Typography.Text>{user?.name}</Typography.Text>
            <Button
              icon={<LogoutOutlined />}
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              Cikis
            </Button>
          </Space>
        </Header>
        <Content style={{ padding: 20 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};
