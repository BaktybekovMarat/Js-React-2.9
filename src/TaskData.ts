export default interface TaskData {
  id: number;
  description: string;
  created: Date;
  status: "active" | "editing" | "completed";
}
