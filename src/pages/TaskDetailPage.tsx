import {
  App,
  Avatar,
  Button,
  Card,
  Empty,
  Form,
  Input,
  List,
  Select,
  Space,
  Timeline,
  Typography,
  Upload,
} from "antd";
import dayjs from "dayjs";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { useTaskStore } from "../store/useTaskStore";

export const TaskDetailPage = () => {
  const { message } = App.useApp();
  const { taskId = "" } = useParams();
  const user = useAuthStore((state) => state.user);
  const tasks = useTaskStore((state) => state.tasks);
  const team = useTaskStore((state) => state.team);
  const updateTask = useTaskStore((state) => state.updateTask);
  const activities = useTaskStore((state) => state.activities.filter((item) => item.taskId === taskId));
  const addComment = useTaskStore((state) => state.addComment);
  const loadComments = useTaskStore((state) => state.loadComments);
  const comments = useTaskStore((state) => state.comments);

  const task = tasks.find((item) => item.id === taskId);
  const taskComments = useMemo(() => comments.filter((comment) => comment.taskId === taskId), [comments, taskId]);
  const [markdownDraft, setMarkdownDraft] = useState(task?.description ?? "");

  useEffect(() => {
    if (taskId) loadComments(taskId);
  }, [loadComments, taskId]);
  useEffect(() => {
    if (!task || !user) return;
    const timer = window.setTimeout(() => {
      if (markdownDraft !== task.description) {
        updateTask(task.id, { description: markdownDraft }, user.id);
      }
    }, 900);
    return () => window.clearTimeout(timer);
  }, [markdownDraft, task, updateTask, user]);

  if (!task) return <Empty description="Task bulunamadi" />;

  return (
    <Space direction="vertical" size={16} style={{ width: "100%" }}>
      <Card title={task.title}>
        <Space direction="vertical" style={{ width: "100%" }}>
          <Input
            size="large"
            defaultValue={task.title}
            onBlur={(event) => {
              const nextTitle = event.target.value.trim();
              if (!user || !nextTitle || nextTitle === task.title) return;
              updateTask(task.id, { title: nextTitle }, user.id);
              message.success("Baslik guncellendi.");
            }}
          />
          <Space wrap>
            <Select
              value={task.status}
              style={{ width: 160 }}
              onChange={(status) => user && updateTask(task.id, { status }, user.id)}
              options={[
                { label: "Todo", value: "todo" },
                { label: "In Progress", value: "in_progress" },
                { label: "Done", value: "done" },
              ]}
            />
            <Select
              value={task.priority}
              style={{ width: 140 }}
              onChange={(priority) => user && updateTask(task.id, { priority }, user.id)}
              options={[
                { label: "Low", value: "low" },
                { label: "Medium", value: "medium" },
                { label: "High", value: "high" },
              ]}
            />
            <Select
              value={task.assigneeId}
              style={{ width: 220 }}
              onChange={(assigneeId) => user && updateTask(task.id, { assigneeId }, user.id)}
              options={team.map((member) => ({ label: member.name, value: member.id }))}
            />
          </Space>
          <Typography.Text type="secondary">Markdown Destekli Aciklama (Auto-save)</Typography.Text>
          <Input.TextArea
            rows={8}
            value={markdownDraft || task.description}
            onChange={(event) => setMarkdownDraft(event.target.value)}
          />
          <Card size="small" title="Preview">
            <Typography.Paragraph style={{ whiteSpace: "pre-wrap", marginBottom: 0 }}>
              {markdownDraft || task.description}
            </Typography.Paragraph>
          </Card>
        </Space>
      </Card>
      <Card title="Yorumlar ve Thread">
        <Form
          onFinish={(values: { text: string }) => {
            if (!user) return;
            addComment(taskId, user.id, values.text);
          }}
        >
          <Space.Compact style={{ width: "100%" }}>
            <Form.Item name="text" noStyle rules={[{ required: true }]}>
              <Input placeholder="Task icin yorum yaz..." />
            </Form.Item>
            <Button type="primary" htmlType="submit">
              Gonder
            </Button>
          </Space.Compact>
        </Form>
        <List
          style={{ marginTop: 12 }}
          dataSource={taskComments.filter((comment) => !comment.parentId)}
          renderItem={(item) => (
            <List.Item>
              <Space direction="vertical" style={{ width: "100%" }}>
                <List.Item.Meta
                  avatar={<Avatar>{(team.find((m) => m.id === item.userId)?.name ?? "U")[0]}</Avatar>}
                  title={team.find((m) => m.id === item.userId)?.name ?? "Unknown"}
                  description={`${item.text} - ${dayjs(item.createdAt).format("DD.MM.YYYY HH:mm")}`}
                />
                {taskComments
                  .filter((reply) => reply.parentId === item.id)
                  .map((reply) => (
                    <Card key={reply.id} size="small" style={{ marginLeft: 40 }}>
                      <Typography.Text strong>{team.find((m) => m.id === reply.userId)?.name}</Typography.Text>
                      <Typography.Paragraph style={{ marginBottom: 0 }}>{reply.text}</Typography.Paragraph>
                    </Card>
                  ))}
                <Form
                  onFinish={(values: { reply: string }) => {
                    if (!user || !values.reply) return;
                    addComment(taskId, user.id, values.reply, item.id);
                  }}
                >
                  <Space.Compact style={{ width: "100%", marginLeft: 40 }}>
                    <Form.Item name="reply" noStyle>
                      <Input placeholder="Bu yoruma yanit ver..." />
                    </Form.Item>
                    <Button htmlType="submit">Yanitla</Button>
                  </Space.Compact>
                </Form>
              </Space>
            </List.Item>
          )}
        />
      </Card>
      <Card title="Dosyalar (Mock)">
        <Upload beforeUpload={() => false} multiple>
          <Button>Dosya Ekle</Button>
        </Upload>
      </Card>
      <Card title="Aktivite Gecmisi">
        <Timeline
          items={activities.map((activity) => ({
            children: `${activity.message} - ${dayjs(activity.createdAt).format("DD MMM HH:mm")}`,
          }))}
        />
      </Card>
    </Space>
  );
};
