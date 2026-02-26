import type { TaskListProps } from "../../types";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onDelete, onEdit, onMoveUp, onMoveDown }: TaskListProps) {
  if (tasks.length === 0) return <p className="muted">No tasks found.</p>;

  return (
    <ul className="list">
      {tasks.map((task, idx) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onMoveUp={onMoveUp}
          onMoveDown={onMoveDown}
          isFirst={idx === 0}
          isLast={idx === tasks.length - 1}
        />
      ))}
    </ul>
  );
}