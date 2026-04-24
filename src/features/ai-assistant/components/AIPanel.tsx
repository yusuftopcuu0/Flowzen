import { Card, Typography } from "antd";
import { useMemo } from "react";
import { useTaskStore } from "../../../store/useTaskStore";
import { isTaskDelayed } from "../../../utils/helpers";

export const AIPanel = () => {
  const tasks = useTaskStore((state) => state.tasks);

  const insight = useMemo(() => {
    const delayed = tasks.filter(isTaskDelayed).length;
    const highPriority = tasks.filter((task) => task.priority === "high").length;
    return {
      summary: `Takimda toplam ${tasks.length} task var. ${delayed} task gecikmis durumda.`,
      recommendation:
        highPriority > 3
          ? "Yuksek oncelikli tasklar fazla; sprint odagini daralt ve WIP limit ekle."
          : "Oncelik dagilimi dengeli. In-progress tasklara owner bazli odaklan.",
    };
  }, [tasks]);

  return (
    <Card title="AI Asistan (Mock)">
      <Typography.Paragraph>{insight.summary}</Typography.Paragraph>
      <Typography.Text strong>Oneri: </Typography.Text>
      <Typography.Text>{insight.recommendation}</Typography.Text>
    </Card>
  );
};
