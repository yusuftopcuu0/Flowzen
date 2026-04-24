import { Avatar, Card, Col, List, Popover, Progress, Row, Space, Tag, Typography } from "antd";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useTaskStore } from "../store/useTaskStore";

export const TeamPage = () => {
  const team = useTaskStore((state) => state.team);
  const tasks = useTaskStore((state) => state.tasks);
  const activities = useTaskStore((state) => state.activities);
  const chartData = team.map((member) => ({
    name: member.name.split(" ")[0],
    tasks: tasks.filter((task) => task.assigneeId === member.id).length,
  }));

  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} xl={14}>
        <Card title="Ekip Uyeleri">
          <List
            dataSource={team}
            renderItem={(member) => {
              const memberTasks = tasks.filter((task) => task.assigneeId === member.id).length;
              const memberActs = activities.filter((activity) => activity.userId === member.id).length;
              return (
                <List.Item>
                  <List.Item.Meta
                    avatar={
                      <Popover
                        content={
                          <Space direction="vertical" size={2}>
                            <Typography.Text strong>{member.name}</Typography.Text>
                            <Typography.Text type="secondary">{member.title}</Typography.Text>
                            <Typography.Text type="secondary">Aktivite: {memberActs}</Typography.Text>
                          </Space>
                        }
                      >
                        <Avatar style={{ backgroundColor: member.avatarColor }}>{member.name[0]}</Avatar>
                      </Popover>
                    }
                    title={
                      <Space>
                        {member.name}
                        <Tag color={member.role === "admin" ? "purple" : "blue"}>{member.role}</Tag>
                      </Space>
                    }
                    description={member.title}
                  />
                  <Space direction="vertical" align="end">
                    <Tag>{memberTasks} task</Tag>
                    <Progress percent={Math.min(100, memberTasks * 15)} size="small" showInfo={false} />
                  </Space>
                </List.Item>
              );
            }}
          />
        </Card>
      </Col>
      <Col xs={24} xl={10}>
        <Card title="Task Dagilim Grafigi">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="tasks" fill="#8f8fff" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </Col>
    </Row>
  );
};
