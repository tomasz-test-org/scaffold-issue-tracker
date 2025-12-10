import { useLinear, Status } from "../context/LinearContext";
import IssueCard from "./IssueCard";

const STATUS_CONFIG: Record<Status, { label: string; color: string }> = {
  backlog: { label: "Backlog", color: "text-status-backlog" },
  todo: { label: "Todo", color: "text-status-todo" },
  "in-progress": { label: "In Progress", color: "text-status-progress" },
  "in-review": { label: "In Review", color: "text-status-review" },
  done: { label: "Done", color: "text-status-done" },
};

export default function KanbanBoard() {
  const { issues, searchQuery, statusFilter, priorityFilter, assigneeFilter } =
    useLinear();

  // Filter issues based on all active filters
  const filteredIssues = issues.filter((issue) => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        issue.title.toLowerCase().includes(query) ||
        issue.description.toLowerCase().includes(query) ||
        issue.identifier.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

    // Status filter
    if (statusFilter !== "all" && issue.status !== statusFilter) {
      return false;
    }

    // Priority filter
    if (priorityFilter !== "all" && issue.priority !== priorityFilter) {
      return false;
    }

    // Assignee filter
    if (assigneeFilter !== "all") {
      if (assigneeFilter === "unassigned") {
        if (issue.assignee !== null) return false;
      } else if (issue.assignee?.id !== assigneeFilter) {
        return false;
      }
    }

    return true;
  });

  const columns: Status[] = [
    "backlog",
    "todo",
    "in-progress",
    "in-review",
    "done",
  ];

  return (
    <div className="flex-1 overflow-x-auto overflow-y-hidden">
      <div className="flex h-full gap-4 p-6 min-w-max">
        {columns.map((status) => {
          const columnIssues = filteredIssues.filter(
            (issue) => issue.status === status
          );
          const config = STATUS_CONFIG[status];

          return (
            <div key={status} className="flex flex-col w-80 flex-shrink-0">
              <div className="flex items-center gap-2 mb-3 px-1">
                <h2 className={`text-sm font-medium ${config.color}`}>
                  {config.label}
                </h2>
                <span className="text-xs text-text-tertiary">
                  {columnIssues.length}
                </span>
              </div>

              <div className="flex-1 space-y-2 overflow-y-auto">
                {columnIssues.length === 0 ? (
                  <div className="h-24 border-2 border-dashed border-border-secondary rounded-lg flex items-center justify-center">
                    <p className="text-sm text-text-tertiary">Nothing here yet</p>
                  </div>
                ) : (
                  columnIssues.map((issue) => (
                    <IssueCard key={issue.id} issue={issue} />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
