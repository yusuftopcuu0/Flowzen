import { AppRouter } from "./router";
import { AppProviders } from "./providers";
import { useEffect } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useTaskStore } from "../store/useTaskStore";

export const App = () => {
  const restoreSession = useAuthStore((state) => state.restoreSession);
  const hydrate = useTaskStore((state) => state.hydrate);

  useEffect(() => {
    restoreSession();
    hydrate();
  }, [restoreSession, hydrate]);

  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
};
