import { ConfigProvider, App as AntApp, theme as antdTheme } from "antd";
import type { PropsWithChildren } from "react";
import { darkTheme, lightTheme } from "./theme";
import { useUIStore } from "../store/useUIStore";

export const AppProviders = ({ children }: PropsWithChildren) => {
  const mode = useUIStore((state) => state.theme);
  const isDark = mode === "dark";

  return (
    <ConfigProvider
      theme={{
        ...(isDark ? darkTheme : lightTheme),
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
      }}
    >
      <AntApp>{children}</AntApp>
    </ConfigProvider>
  );
};
