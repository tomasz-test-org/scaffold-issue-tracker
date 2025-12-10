import { useLinear } from "../context/LinearContext";

export default function AppSidebar() {
  const {
    issues,
    users,
    labels,
    statusFilter,
    setStatusFilter,
    assigneeFilter,
    setAssigneeFilter,
  } = useLinear();

  const activeCount = issues.filter(
    (i) => i.status === "in-progress" || i.status === "in-review"
  ).length;
  const backlogCount = issues.filter((i) => i.status === "backlog").length;

  return (
    <aside className="w-60 border-r border-border-primary bg-bg-elevated flex flex-col h-full">
      <div className="p-3">
        <div className="rounded-lg bg-[#FFC53D] p-3 shadow-md">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white/60 text-text-primary font-semibold flex items-center justify-center">
                  T
                </div>
                <span className="text-base font-medium text-text-primary">
                  Tomasz's Workspace
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <div className="w-7 h-7 rounded-full bg-white/80 flex items-center justify-center text-xs font-medium text-text-primary">
                  T
                </div>
                <span className="text-text-primary">Tomasz Cichociński</span>
              </div>
            </div>
            <button className="h-8 px-3 rounded-md border border-black/20 text-sm font-medium text-text-primary hover:bg-black/5">
              Upgrade
            </button>
          </div>
        </div>
      </div>
      <div className="p-3 space-y-1">
        <button
          onClick={() => setStatusFilter("all")}
          className={`w-full h-8 px-3 rounded-md text-sm text-left flex items-center gap-2 ${
            statusFilter === "all"
              ? "bg-bg-secondary text-text-primary"
              : "text-text-secondary hover:bg-bg-secondary"
          }`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect
              x="2"
              y="2"
              width="12"
              height="12"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M2 6H14" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          All Issues
          <span className="ml-auto text-text-tertiary text-xs">
            {issues.length}
          </span>
        </button>

        <button
          onClick={() => {
            setStatusFilter("all");
            // This would filter for in-progress or in-review
          }}
          className="w-full h-8 px-3 rounded-md text-sm text-left flex items-center gap-2 text-text-secondary hover:bg-bg-secondary"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle
              cx="8"
              cy="8"
              r="6"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="8" cy="8" r="2" fill="currentColor" />
          </svg>
          Active
          <span className="ml-auto text-text-tertiary text-xs">
            {activeCount}
          </span>
        </button>

        <button
          onClick={() => setStatusFilter("backlog")}
          className={`w-full h-8 px-3 rounded-md text-sm text-left flex items-center gap-2 ${
            statusFilter === "backlog"
              ? "bg-bg-secondary text-text-primary"
              : "text-text-secondary hover:bg-bg-secondary"
          }`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect
              x="3"
              y="3"
              width="10"
              height="10"
              rx="1"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          Backlog
          <span className="ml-auto text-text-tertiary text-xs">
            {backlogCount}
          </span>
        </button>
      </div>

      <div className="h-px bg-border-primary mx-3 my-2" />

      <div className="px-3 py-2">
        <div className="text-xs font-medium text-text-tertiary uppercase tracking-wide mb-2">
          Labels
        </div>
        <div className="space-y-1">
          {labels.map((label) => {
            const count = issues.filter((i) =>
              i.labels.some((l) => l.id === label.id)
            ).length;
            return (
              <button
                key={label.id}
                className="w-full h-7 px-2 rounded text-xs text-left flex items-center gap-2 text-text-secondary hover:bg-bg-secondary"
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: label.color }}
                />
                {label.name}
                <span className="ml-auto text-text-tertiary text-xs">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-border-primary mx-3 my-2" />

      <div className="px-3 py-2 flex-1 overflow-y-auto">
        <div className="text-xs font-medium text-text-tertiary uppercase tracking-wide mb-2">
          Team
        </div>
        <div className="space-y-1">
          {users.map((user) => {
            const count = issues.filter(
              (i) => i.assignee?.id === user.id
            ).length;
            return (
              <button
                key={user.id}
                onClick={() =>
                  setAssigneeFilter(
                    assigneeFilter === user.id ? "all" : user.id
                  )
                }
                className={`w-full h-7 px-2 rounded text-xs text-left flex items-center gap-2 ${
                  assigneeFilter === user.id
                    ? "bg-bg-secondary text-text-primary"
                    : "text-text-secondary hover:bg-bg-secondary"
                }`}
              >
                <span>{user.avatar}</span>
                {user.name}
                <span className="ml-auto text-text-tertiary text-xs">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
