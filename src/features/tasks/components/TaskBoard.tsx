import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCorners,
  useDroppable,
  useDraggable,
  useSensor,
  useSensors,
  type DragCancelEvent,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { CalendarOutlined, ClockCircleOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Card, Col, DatePicker, Empty, Input, Popover, Row, Select, Space, Tag, Typography } from "antd";
import dayjs from "dayjs";
import type { PropsWithChildren } from "react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TASK_STATUSES } from "../../../constants/app";
import { useAuthStore } from "../../../store/useAuthStore";
import { useTaskStore } from "../../../store/useTaskStore";
import { statusLabelMap } from "../../../utils/helpers";

export const TaskBoard = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const tasks = useTaskStore((state) => state.tasks);
  const team = useTaskStore((state) => state.team);
  const createTask = useTaskStore((state) => state.createTask);
  const updateTask = useTaskStore((state) => state.updateTask);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [quickTaskTitle, setQuickTaskTitle] = useState<Record<string, string>>({});
  const activeTask = useMemo(() => tasks.find((task) => task.id === activeId) ?? null, [tasks, activeId]);
  const sensors = useSensors(useSensor(PointerSensor));

  const onDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const onDragCancel = (_event: DragCancelEvent) => {
    setActiveId(null);
  };

  const onDragEnd = (event: DragEndEvent) => {
    const overStatus = event.over?.id as string | undefined;
    const draggedId = String(event.active.id);
    setActiveId(null);
    if (!overStatus || !user) return;
    updateTask(draggedId, { status: overStatus as "todo" | "in_progress" | "done" }, user.id);
  };

  const addQuickTask = (status: "todo" | "in_progress" | "done") => {
    if (!user) return;
    const title = quickTaskTitle[status]?.trim();
    if (!title) return;
    createTask(
      {
        title,
        description: "Hizli eklenen task",
        priority: "medium",
        status,
        dueDate: dayjs().add(1, "day").toISOString(),
        assigneeId: team[0]?.id ?? user.id,
        createdBy: user.id,
      },
      user.id,
    );
    setQuickTaskTitle((prev) => ({ ...prev, [status]: "" }));
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragCancel={onDragCancel}
      onDragEnd={onDragEnd}
    >
      <Row gutter={16}>
        {TASK_STATUSES.map((column) => (
          <Col span={8} key={column.value}>
            <TaskColumn id={column.value} title={column.label}>
              <Space.Compact style={{ width: "100%", marginBottom: 12 }}>
                <Input
                  value={quickTaskTitle[column.value] ?? ""}
                  onChange={(event) =>
                    setQuickTaskTitle((prev) => ({ ...prev, [column.value]: event.target.value }))
                  }
                  placeholder={`${column.label} icin hizli task`}
                />
                <Button icon={<PlusOutlined />} onClick={() => addQuickTask(column.value)} />
              </Space.Compact>
              {tasks.filter((task) => task.status === column.value).length === 0 && (
                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Bu kolonda task yok" />
              )}
              {tasks
                .filter((task) => task.status === column.value)
                .map((task) => (
                  <TaskItem key={task.id} id={task.id} onClick={() => navigate(`/tasks/${task.id}`)}>
                    <TaskCardContent taskId={task.id} />
                  </TaskItem>
                ))}
            </TaskColumn>
          </Col>
        ))}
      </Row>
      <DragOverlay>
        {activeTask ? (
          <Card className="task-ghost-card">
            <Typography.Text strong>{activeTask.title}</Typography.Text>
          </Card>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

const TaskColumn = ({ id, title, children }: PropsWithChildren<{ id: string; title: string }>) => {
  const { setNodeRef } = useDroppable({ id });
  return (
    <Card title={title}>
      <div ref={setNodeRef} style={{ minHeight: 300 }}>
        {children}
      </div>
    </Card>
  );
};

const TaskItem = ({
  id,
  children,
  onClick,
}: PropsWithChildren<{ id: string; onClick: () => void }>) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });
  return (
    <Card
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      size="small"
      style={{
        marginBottom: 12,
        cursor: "grab",
        transform: CSS.Translate.toString(transform),
        boxShadow: transform ? "0 12px 32px rgba(91,91,214,0.32)" : undefined,
      }}
      onClick={onClick}
    >
      {children}
    </Card>
  );
};

const TaskCardContent = ({ taskId }: { taskId: string }) => {
  const task = useTaskStore((state) => state.tasks.find((item) => item.id === taskId));
  const user = useAuthStore((state) => state.user);
  const team = useTaskStore((state) => state.team);
  const updateTask = useTaskStore((state) => state.updateTask);
  const [inlineTitle, setInlineTitle] = useState(task?.title ?? "");
  const [editing, setEditing] = useState(false);

  if (!task) return null;

  return (
    <Popover
      content={
        <Space direction="vertical" size={4}>
          <Typography.Text type="secondary">{task.description}</Typography.Text>
          <Typography.Text>Assignee: {team.find((member) => member.id === task.assigneeId)?.name}</Typography.Text>
        </Space>
      }
      title="Task Onizleme"
      trigger="hover"
    >
      <Space direction="vertical" style={{ width: "100%" }}>
        {editing ? (
          <Input
            size="small"
            autoFocus
            value={inlineTitle}
            onChange={(event) => setInlineTitle(event.target.value)}
            onPressEnter={() => {
              if (user && inlineTitle.trim()) updateTask(task.id, { title: inlineTitle.trim() }, user.id);
              setEditing(false);
            }}
            onBlur={() => setEditing(false)}
          />
        ) : (
          <Typography.Text strong onDoubleClick={() => setEditing(true)}>
            {task.title}
          </Typography.Text>
        )}
        <Space wrap size={4}>
          <Tag>{statusLabelMap[task.status]}</Tag>
          <Tag color={task.priority === "high" ? "red" : task.priority === "medium" ? "gold" : "green"}>
            {task.priority}
          </Tag>
          <Tag icon={<CalendarOutlined />}>{dayjs(task.dueDate).format("DD MMM")}</Tag>
          {dayjs(task.dueDate).isBefore(dayjs(), "day") && task.status !== "done" && (
            <Tag color="error" icon={<ClockCircleOutlined />}>
              Gecikti
            </Tag>
          )}
        </Space>
        <Select
          size="small"
          value={task.priority}
          onChange={(priority) => {
            if (user) updateTask(task.id, { priority }, user.id);
          }}
          options={[
            { label: "Low", value: "low" },
            { label: "Medium", value: "medium" },
            { label: "High", value: "high" },
          ]}
        />
        <DatePicker
          size="small"
          value={dayjs(task.dueDate)}
          onChange={(date) => {
            if (date && user) updateTask(task.id, { dueDate: date.toISOString() }, user.id);
          }}
        />
      </Space>
    </Popover>
  );
};
