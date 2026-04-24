import { STORAGE_KEYS } from "../constants/app";
import type { Session, User } from "../types/domain";
import { nowISO, uid } from "../utils/helpers";
import { storageService } from "./storage.service";

const users = () => storageService.get<User[]>(STORAGE_KEYS.users, []);

export const authService = {
  register(payload: { name: string; email: string; password: string }) {
    const existing = users().find((user) => user.email === payload.email);
    if (existing) throw new Error("Bu e-posta zaten kullaniliyor.");
    const user: User = { id: uid(), createdAt: nowISO(), ...payload };
    storageService.set(STORAGE_KEYS.users, [...users(), user]);
    return user;
  },
  login(payload: { email: string; password: string }) {
    const user = users().find(
      (candidate) =>
        candidate.email.toLowerCase() === payload.email.toLowerCase() &&
        candidate.password === payload.password,
    );
    if (!user) throw new Error("E-posta veya sifre hatali.");
    const session: Session = { userId: user.id, token: uid() };
    storageService.set(STORAGE_KEYS.session, session);
    return { user, session };
  },
  logout() {
    storageService.remove(STORAGE_KEYS.session);
  },
  getSession() {
    return storageService.get<Session | null>(STORAGE_KEYS.session, null);
  },
  getUserById(userId: string) {
    return users().find((user) => user.id === userId) ?? null;
  },
};
