import {
  Alert,
  Button,
  Card,
  Col,
  Progress,
  Row,
  Skeleton,
  Space,
  Statistic,
  Timeline,
  Typography,
} from "antd";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { AIPanel } from "../features/ai-assistant/components/AIPanel";
import { analyticsService } from "../services/analytics.service";
import { useAuthStore } from "../store/useAuthStore";
import { useTaskStore } from "../store/useTaskStore";
import { useUIStore } from "../store/useUIStore";
import { isTaskDelayed } from "../utils/helpers";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const DashboardPage = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const loading = useTaskStore((state) => state.loading);
  const tasks = useTaskStore((state) => state.tasks);
  const activities = useTaskStore((state) => state.activities);
  const focusMode = useUIStore((state) => state.focusMode);
  const toggleFocusMode = useUIStore((state) => state.toggleFocusMode);
  const summary = analyticsService.summary(tasks);
  const weekly = analyticsService.weeklyProgress(tasks);
  const productivity = analyticsService.productivityScore(tasks);
  const todayDone = useMemo(() => {
    const today = new Date().toDateString();
    return tasks.filter((task) => task.status === "done" && new Date(task.updatedAt).toDateString() === today).length;
  }, [tasks]);
  const focusTasks = tasks.filter(
    (task) =>
      new Date(task.dueDate).toDateString() === new Date().toDateString() && task.status !== "done",
  );
  const greeting = new Date().getHours() < 12 ? "Gunaydin" : new Date().getHours() < 18 ? "Iyi gunler" : "Iyi aksamlar";

  if (loading) return <Skeleton active />;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card className="glass-card">
            <Space direction="vertical" size={2}>
              <Typography.Text type="secondary">{greeting}</Typography.Text>
              <Typography.Title level={2} style={{ margin: 0 }}>
                {user?.name}, bugun odagini koru ve ritmi bozma.
              </Typography.Title>
            </Space>
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card hoverable>
            <Statistic title="Toplam Task" value={summary.total} />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card hoverable>
            <Statistic title="Bugun Tamamlanan" value={todayDone} />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card hoverable>
            <Statistic title="Geciken Task" value={summary.delayed} />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card hoverable>
            <Typography.Text>Productivity Score</Typography.Text>
            <Progress percent={productivity} status={productivity > 70 ? "success" : "active"} />
          </Card>
        </Col>
        <Col xs={24} xl={16}>
          <Card
            title="Haftalik Ilerleme"
            extra={
              <Space>
                <Button onClick={() => navigate("/tasks")}>Board'a Git</Button>
                <Button type="primary" onClick={() => navigate("/tasks")}>
                  Task Olustur
                </Button>
              </Space>
            }
          >
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={weekly}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="created" stroke="#8f8fff" strokeWidth={2} />
                <Line type="monotone" dataKey="completed" stroke="#4ade80" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} xl={8}>
          <Card
            title="Focus Mode"
            extra={
              <Button size="small" onClick={toggleFocusMode}>
                {focusMode ? "Kapat" : "Ac"}
              </Button>
            }
          >
            <Typography.Paragraph type="secondary">
              Bugune ait taskler: {focusTasks.length}
            </Typography.Paragraph>
            {focusMode ? (
              <Space direction="vertical" style={{ width: "100%" }}>
                {focusTasks.length ? focusTasks.slice(0, 4).map((task) => <Card key={task.id} size="small">{task.title}</Card>) : <Typography.Text type="secondary">Bugun odak taskin yok.</Typography.Text>}
              </Space>
            ) : (
              <Typography.Text type="secondary">Focus mode ile bugunun en kritik gorevlerine odaklan.</Typography.Text>
            )}
          </Card>
        </Col>
        <Col xs={24} xl={12}>
          <Card title="Son Aktiviteler">
            <Timeline
              items={activities.slice(0, 6).map((activity) => ({
                children: `${activity.message} - ${new Date(activity.createdAt).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })}`,
              }))}
            />
          </Card>
        </Col>
        <Col xs={24} xl={12}>
          <AIPanel />
          {tasks.filter(isTaskDelayed).length > 2 && (
            <Alert
              style={{ marginTop: 16 }}
              type="warning"
              showIcon
              message="Akilli Oneri"
              description="Cok fazla geciken task var. WIP limiti koyup bugune odakli mini sprint baslat."
            />
          )}
        </Col>
      </Row>
    </motion.div>
  );
};
