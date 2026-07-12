import type { ReactNode } from "react";
import "../App.css";

interface TaskProps {
  children: ReactNode;
  created: Date;
}
export default function Task({ children }: TaskProps) {
  return <div>{children}</div>;
}
