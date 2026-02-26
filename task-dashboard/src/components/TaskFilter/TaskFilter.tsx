import type { FilterStatus, SortOption, TaskFilterProps, TaskPriority } from "../../types";

const statusOptions: FilterStatus[] = ["all", "active", "completed"];
const priorityOptions: Array<TaskPriority | "all"> = ["all", "low", "medium", "high"];
const sortOptions: Array<{ value: SortOption; label: string }> = [
  { value: "created_desc", label: "Newest" },
  { value: "created_asc", label: "Oldest" },
  { value: "priority_desc", label: "Priority (High→Low)" },
  { value: "priority_asc", label: "Priority (Low→High)" },
  { value: "text_asc", label: "Text (A→Z)" },
  { value: "text_desc", label: "Text (Z→A)" },
];

export default function TaskFilter(props: TaskFilterProps) {
  const {
    filterStatus,
    priorityFilter,
    sortOption,
    searchQuery,
    onChangeFilterStatus,
    onChangePriorityFilter,
    onChangeSortOption,
    onChangeSearchQuery,
    theme,
    onToggleTheme,
  } = props;

  const hasActiveFilters =
    filterStatus !== "all" || priorityFilter !== "all" || searchQuery.trim().length > 0;

  return (
    <section className="card">
      <div className="row wrap gap">
        <div className="stack">
          <label>Status</label>
          <select value={filterStatus} onChange={(e) => onChangeFilterStatus(e.target.value as FilterStatus)}>
            {statusOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="stack">
          <label>Priority</label>
          <select
            value={priorityFilter}
            onChange={(e) => onChangePriorityFilter(e.target.value as TaskPriority | "all")}
          >
            {priorityOptions.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div className="stack">
          <label>Sort</label>
          <select value={sortOption} onChange={(e) => onChangeSortOption(e.target.value as SortOption)}>
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        <div className="stack grow">
          <label>Search</label>
          <input value={searchQuery} onChange={(e) => onChangeSearchQuery(e.target.value)} placeholder="Search tasks..." />
        </div>

        <div className="stack">
          <label>Theme</label>
          <button className="btn secondary" type="button" onClick={onToggleTheme}>
            {theme === "light" ? "Switch to Dark" : "Switch to Light"}
          </button>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="chips">
          {filterStatus !== "all" && <span className="chip">Status: {filterStatus}</span>}
          {priorityFilter !== "all" && <span className="chip">Priority: {priorityFilter}</span>}
          {searchQuery.trim() && <span className="chip">Search: “{searchQuery.trim()}”</span>}
        </div>
      )}
    </section>
  );
}