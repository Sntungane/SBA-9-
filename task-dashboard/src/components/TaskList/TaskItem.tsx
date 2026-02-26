import type { TaskItemProps } from "../../types";
import { formatDate } from "../../utils/taskUtils";

export default function TaskItem({ task, onToggle, onDelete, onEdit, onMoveUp, onMoveDown, isFirst, isLast }: TaskItemProps) {
  return (
    <li className={`item ${task.completed ? "done" : ""}`}>
      <label className="row gap">
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
        <div className="grow">
          <div className="row wrap gap">
            <strong>{task.text}</strong>
            <span className={`badge ${task.priority}`}>{task.priority}</span>
            <span className="muted">{formatDate(task.createdAt)}</span>
          </div>
        </div>
      </label>

      <div className="row gap">
        <button className="btn secondary" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn danger" onClick={() => onDelete(task.id)}>Delete</button>
        <button className="btn ghost" onClick={() => onMoveUp(task.id)} disabled={isFirst}>↑</button>
        <button className="btn ghost" onClick={() => onMoveDown(task.id)} disabled={isLast}>↓</button>
      </div>
    </li>
  );
}