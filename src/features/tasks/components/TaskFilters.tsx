import { Input, Select, Space } from "antd";
import { TASK_STATUSES } from "../../../constants/app";
import { useTaskStore } from "../../../store/useTaskStore";

export const TaskFilters = () => {
  const filter = useTaskStore((state) => state.filter);
  const team = useTaskStore((state) => state.team);
  const setFilter = useTaskStore((state) => state.setFilter);

  return (
    <Space wrap style={{ marginBottom: 16 }}>
      <Input.Search
        allowClear
        placeholder="Task ara..."
        style={{ width: 260 }}
        value={filter.q}
        onChange={(event) => setFilter({ q: event.target.value })}
      />
      <Select
        style={{ width: 180 }}
        value={filter.status}
        onChange={(value) => setFilter({ status: value })}
        options={[{ label: "Tum Durumlar", value: "all" }, ...TASK_STATUSES]}
      />
      <Select
        style={{ width: 200 }}
        value={filter.assigneeId}
        onChange={(value) => setFilter({ assigneeId: value })}
        options={[
          { label: "Tum Ekip", value: "all" },
          ...team.map((member) => ({ label: member.name, value: member.id })),
        ]}
      />
      <Select
        style={{ width: 220 }}
        value={filter.sortBy}
        onChange={(value) => setFilter({ sortBy: value })}
        options={[
          { label: "Son guncellenen", value: "updatedAt" },
          { label: "Son tarih", value: "dueDate" },
          { label: "Oncelik", value: "priority" },
        ]}
      />
    </Space>
  );
};
