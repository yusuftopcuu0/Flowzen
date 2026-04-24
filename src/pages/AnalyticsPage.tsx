import { Card, Col, DatePicker, Row, Space, Statistic, Typography } from "antd";
import { useState } from "react";
import dayjs from "dayjs";
import {
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  Line,
  LineChart,
  Bar,
  BarChart,
  Area,
  AreaChart,
} from "recharts";
import { analyticsService } from "../services/analytics.service";
import { useTaskStore } from "../store/useTaskStore";

export const AnalyticsPage = () => {
  const [rangeDays, setRangeDays] = useState(30);
  const tasks = useTaskStore((state) => state.tasks);
  const summary = analyticsService.summary(tasks);
  const productivity = analyticsService.productivityScore(tasks);
  const weekly = analyticsService.weeklyProgress(tasks);
  const scopedTasks = tasks.filter((task) =>
    dayjs(task.createdAt).isAfter(dayjs().subtract(rangeDays, "day")),
  );
  const byStatus = ["todo", "in_progress", "done"].map((status) => ({
    name: status,
    value: scopedTasks.filter((task) => task.status === status).length,
  }));

  const trend = weekly.map((item) => ({ name: item.day, value: item.completed, created: item.created }));
  const workload = Object.entries(
    scopedTasks.reduce<Record<string, number>>((acc, task) => {
      acc[task.assigneeId] = (acc[task.assigneeId] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([assigneeId, count]) => ({ assigneeId, count }));

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Card>
          <Space wrap style={{ width: "100%", justifyContent: "space-between" }}>
            <Space wrap>
              <Statistic title="Productivity" value={productivity} suffix="/100" />
              <Statistic title="Tamamlama Orani" value={summary.total ? Math.round((summary.completed / summary.total) * 100) : 0} suffix="%" />
            </Space>
            <Space>
              <Typography.Text>Aralik</Typography.Text>
              <DatePicker
                picker="week"
                onChange={() => setRangeDays(7)}
                placeholder="Son 7 gun"
                allowClear={false}
              />
              <DatePicker
                picker="month"
                onChange={() => setRangeDays(30)}
                placeholder="Son 30 gun"
                allowClear={false}
              />
            </Space>
          </Space>
          <Typography.Paragraph type="secondary" style={{ marginTop: 12, marginBottom: 0 }}>
            Icgoru: Bu hafta gecen haftaya gore %20 daha verimlisin. Done oranini koruyup geciken taskleri azalt.
          </Typography.Paragraph>
        </Card>
      </Col>
      <Col span={12}>
        <Card title="Durum Dagilimi">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={byStatus} dataKey="value" nameKey="name" outerRadius={100} />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </Col>
      <Col span={12}>
        <Card title="Tamamlama Trendi (Haftalik)">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </Col>
      <Col span={12}>
        <Card title="Zaman Icinde Verimlilik">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="value" fill="#8f8fff" stroke="#5b5bd6" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </Col>
      <Col span={12}>
        <Card title="Is Yuku Dagilimi">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={workload}>
              <XAxis dataKey="assigneeId" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#4ade80" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </Col>
    </Row>
  );
};
