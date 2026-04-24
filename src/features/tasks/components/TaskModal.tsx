import { Button, DatePicker, Form, Input, Modal, Select } from "antd";
import dayjs from "dayjs";
import { TASK_PRIORITIES, TASK_STATUSES } from "../../../constants/app";
import { useAuthStore } from "../../../store/useAuthStore";
import { useTaskStore } from "../../../store/useTaskStore";

interface TaskModalProps {
  open: boolean;
  onClose: () => void;
}

export const TaskModal = ({ open, onClose }: TaskModalProps) => {
  const [form] = Form.useForm();
  const team = useTaskStore((state) => state.team);
  const createTask = useTaskStore((state) => state.createTask);
  const user = useAuthStore((state) => state.user);

  return (
    <Modal open={open} title="Yeni Task" onCancel={onClose} footer={null} destroyOnHidden>
      <Form
        form={form}
        layout="vertical"
        onFinish={(values) => {
          if (!user) return;
          createTask(
            {
              title: values.title,
              description: values.description,
              priority: values.priority,
              status: values.status,
              dueDate: values.dueDate.toISOString(),
              assigneeId: values.assigneeId,
              createdBy: user.id,
            },
            user.id,
          );
          form.resetFields();
          onClose();
        }}
      >
        <Form.Item name="title" label="Baslik" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="description" label="Aciklama" rules={[{ required: true }]}>
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item name="priority" label="Oncelik" initialValue="medium">
          <Select options={TASK_PRIORITIES} />
        </Form.Item>
        <Form.Item name="status" label="Durum" initialValue="todo">
          <Select options={TASK_STATUSES} />
        </Form.Item>
        <Form.Item name="dueDate" label="Son Tarih" initialValue={dayjs().add(2, "day")}>
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item name="assigneeId" label="Atanan Kisi" initialValue={team[0]?.id}>
          <Select options={team.map((m) => ({ label: m.name, value: m.id }))} />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>
          Task Olustur
        </Button>
      </Form>
    </Modal>
  );
};
