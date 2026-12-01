import { createContext, useContext, useState, type ReactNode } from "react";
import type { Filter } from "./data";
const Ctx = createContext<{ role: Filter; setRole: (r: Filter) => void }>({ role: "all", setRole: () => {} });
export const RoleProvider = ({ children }: { children: ReactNode }) => { const [role, setRole] = useState<Filter>("all"); return <Ctx.Provider value={{ role, setRole }}>{children}</Ctx.Provider>; };
export const useRole = () => useContext(Ctx);
