export type TaskStatus = "active" | "completed";
export type TaskPriority = "low" | "medium" | "high";

export type FilterStatus = "all" | "active" | "completed";
export type SortOption =
  | "created_desc"
  | "created_asc"
  | "priority_desc"
  | "priority_asc"
  | "text_asc"
  | "text_desc";

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority: TaskPriority;
  createdAt: string; // ISO string
}

export interface TaskFormData {
  text: string;
  priority: TaskPriority;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void;
  onCancelEdit: () => void;
  editingTask: Task | null;
}

export interface TaskFilterProps {
  filterStatus: FilterStatus;
  priorityFilter: TaskPriority | "all";
  sortOption: SortOption;
  searchQuery: string;
  onChangeFilterStatus: (v: FilterStatus) => void;
  onChangePriorityFilter: (v: TaskPriority | "all") => void;
  onChangeSortOption: (v: SortOption) => void;
  onChangeSearchQuery: (v: string) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
  isFirst: boolean;
  isLast: boolean;
}

export interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
}