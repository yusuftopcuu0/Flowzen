import { BulbOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useUIStore } from "../../store/useUIStore";

export const ThemeToggle = () => {
  const theme = useUIStore((state) => state.theme);
  const toggleTheme = useUIStore((state) => state.toggleTheme);
  return (
    <Button icon={<BulbOutlined />} onClick={toggleTheme}>
      {theme === "dark" ? "Light Mode" : "Dark Mode"}
    </Button>
  );
};
