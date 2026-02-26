import { useEffect, useMemo, useState } from "react";
import type { FieldErrors, TaskFormData, TaskFormProps, TaskPriority } from "../../types";
import { validateTask } from "../../utils/taskUtils";
import type { Task } from "../../types";

const priorities: TaskPriority[] = ["low", "medium", "high"];

export default function TaskForm({ onSubmit, onCancelEdit, editingTask }: TaskFormProps) {
  const [text, setText] = useState<string>("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [errors, setErrors] = useState<FieldErrors<TaskFormData>>({});

  // For validation duplicate-check, we don't have tasks here — Dashboard already blocks invalid add/update
  // But we still need robust validation & feedback, so we validate locally for required/min length.
  const localValidate = useMemo(() => {
    const e: FieldErrors<TaskFormData> = {};
    const trimmed = text.trim();
    if (!trimmed) e.text = "Task name is required.";
    else if (trimmed.length < 3) e.text = "Task name must be at least 3 characters.";
    if (!priority) e.priority = "Priority is required.";
    return { isValid: Object.keys(e).length === 0, errors: e };
  }, [text, priority]);

  useEffect(() => {
    if (editingTask) {
      setText(editingTask.text);
      setPriority(editingTask.priority);
      setErrors({});
    } else {
      setText("");
      setPriority("medium");
      setErrors({});
    }
  }, [editingTask]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const data: TaskFormData = { text, priority };

    if (!localValidate.isValid) {
      setErrors(localValidate.errors);
      return;
    }

    setErrors({});
    onSubmit({ text: text.trim(), priority });
    if (!editingTask) setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="stack">
      <div className="stack">
        <label>
          Task
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g., Finish lab deliverables"
          />
        </label>
        {errors.text && <div className="error">{errors.text}</div>}
      </div>

      <div className="stack">
        <label>
          Priority
          <select value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)}>
            {priorities.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        {errors.priority && <div className="error">{errors.priority}</div>}
      </div>

      <div className="row gap">
        <button className="btn" type="submit">
          {editingTask ? "Save Changes" : "Add Task"}
        </button>
        {editingTask && (
          <button className="btn secondary" type="button" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}