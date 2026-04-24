import { List, Tag, Typography } from "antd";
import dayjs from "dayjs";
import { useTaskStore } from "../../../store/useTaskStore";

export const ActivityFeed = () => {
  const activities = useTaskStore((state) => state.activities);
  const team = useTaskStore((state) => state.team);

  return (
    <List
      dataSource={activities.slice(0, 8)}
      renderItem={(item) => (
        <List.Item>
          <List.Item.Meta
            title={item.message}
            description={
              <>
                <Tag>{team.find((m) => m.id === item.userId)?.name ?? "Unknown"}</Tag>
                <Typography.Text type="secondary">
                  {dayjs(item.createdAt).format("DD MMM HH:mm")}
                </Typography.Text>
              </>
            }
          />
        </List.Item>
      )}
    />
  );
};
