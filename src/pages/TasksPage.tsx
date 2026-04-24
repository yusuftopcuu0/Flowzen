import { PlusOutlined } from "@ant-design/icons";
import { App, Button, Card, Flex, Segmented, Space, Table, Tag, Typography } from "antd";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TaskBoard } from "../features/tasks/components/TaskBoard";
import { TaskFilters } from "../features/tasks/components/TaskFilters";
import { TaskModal } from "../features/tasks/components/TaskModal";
import { useKeyboardShortcuts } from "../hooks/useKeyboardShortcuts";
import { useAuthStore } from "../store/useAuthStore";
import { useTaskStore } from "../store/useTaskStore";

export const TasksPage = () => {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [openModal, setOpenModal] = useState(false);
  const [view, setView] = useState<"kanban" | "table">("kanban");
  const tasks = useTaskStore((state) => state.tasks);
  const filter = useTaskStore((state) => state.filter);
  const team = useTaskStore((state) => state.team);
  const selectedTaskIds = useTaskStore((state) => state.selectedTaskIds);
  const setSelectedTaskIds = useTaskStore((state) => state.setSelectedTaskIds);
  const bulkUpdateStatus = useTaskStore((state) => state.bulkUpdateStatus);
  const user = useAuthStore((state) => state.user);

  useKeyboardShortcuts(() => setOpenModal(true));

  const filteredTasks = useMemo(() => {
    const priorityWeight = { high: 3, medium: 2, low: 1 };
    return tasks
      .filter((task) => {
        const byQ = [task.title, task.description]
          .join(" ")
          .toLowerCase()
          .includes(filter.q.toLowerCase());
        const byStatus = filter.status === "all" || task.status === filter.status;
        const byAssignee = filter.assigneeId === "all" || task.assigneeId === filter.assigneeId;
        return byQ && byStatus && byAssignee;
      })
      .sort((a, b) => {
        if (filter.sortBy === "priority") return priorityWeight[b.priority] - priorityWeight[a.priority];
        return new Date(b[filter.sortBy]).getTime() - new Date(a[filter.sortBy]).getTime();
      });
  }, [tasks, filter]);

  return (
    <Flex vertical gap={16}>
      <Flex justify="space-between" align="center" wrap>
        <Typography.Title level={3} style={{ margin: 0 }}>
          Task Workspace
        </Typography.Title>
        <Space>
          <Segmented
            value={view}
            onChange={(value) => setView(value as "kanban" | "table")}
            options={[
              { label: "Kanban", value: "kanban" },
              { label: "Table", value: "table" },
            ]}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpenModal(true)}>
            Yeni Task
          </Button>
        </Space>
      </Flex>
      <TaskFilters />
      {!!selectedTaskIds.length && (
        <Card size="small">
          <Space wrap>
            <Typography.Text>{selectedTaskIds.length} task secildi</Typography.Text>
            <Button
              onClick={() => {
                if (!user) return;
                bulkUpdateStatus(selectedTaskIds, "in_progress", user.id);
                message.success("Secili tasklar In Progress yapildi.");
              }}
            >
              In Progress yap
            </Button>
            <Button
              type="primary"
              onClick={() => {
                if (!user) return;
                bulkUpdateStatus(selectedTaskIds, "done", user.id);
                message.success("Harika! Secili tasklar tamamlandi.");
              }}
            >
              Done yap
            </Button>
          </Space>
        </Card>
      )}
      {view === "kanban" ? (
        <Card title="Kanban Board">
          <TaskBoard />
        </Card>
      ) : (
        <Card title="Task Listesi">
        <Table
          rowKey="id"
          dataSource={filteredTasks}
          rowSelection={{
            selectedRowKeys: selectedTaskIds,
            onChange: (keys) => setSelectedTaskIds(keys as string[]),
          }}
          onRow={(record) => ({
            onDoubleClick: () => navigate(`/tasks/${record.id}`),
          })}
          columns={[
            { title: "Baslik", dataIndex: "title" },
            { title: "Durum", dataIndex: "status", render: (status) => <Tag>{status}</Tag> },
            { title: "Oncelik", dataIndex: "priority", render: (p) => <Tag color="purple">{p}</Tag> },
            {
              title: "Assignee",
              dataIndex: "assigneeId",
              render: (id) => team.find((member) => member.id === id)?.name ?? "Unknown",
            },
          ]}
          pagination={{ pageSize: 6 }}
        />
      </Card>
      )}
      <TaskModal open={openModal} onClose={() => setOpenModal(false)} />
    </Flex>
  );
};
