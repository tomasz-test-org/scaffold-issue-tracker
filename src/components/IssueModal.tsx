import { useState } from "react";
import { Issue, Priority, Status, useLinear } from "../context/LinearContext";

interface IssueModalProps {
  issue: Issue;
  onClose: () => void;
}

const STATUS_OPTIONS: { value: Status; label: string }[] = [
  { value: "backlog", label: "Backlog" },
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In Progress" },
  { value: "in-review", label: "In Review" },
  { value: "done", label: "Done" },
];

const PRIORITY_OPTIONS: { value: Priority; label: string }[] = [
  { value: "none", label: "No priority" },
  { value: "urgent", label: "Urgent" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export default function IssueModal({ issue, onClose }: IssueModalProps) {
  const { updateIssue, deleteIssue, users, labels } = useLinear();
  const [title, setTitle] = useState(issue.title);
  const [description, setDescription] = useState(issue.description);
  const [status, setStatus] = useState(issue.status);
  const [priority, setPriority] = useState(issue.priority);
  const [selectedAssigneeId, setSelectedAssigneeId] = useState(
    issue.assignee?.id || ""
  );
  const [selectedLabelIds, setSelectedLabelIds] = useState(
    issue.labels.map((l) => l.id)
  );

  const handleSave = () => {
    const assignee = selectedAssigneeId
      ? users.find((u) => u.id === selectedAssigneeId) || null
      : null;
    const issueLabels = selectedLabelIds
      .map((id) => labels.find((l) => l.id === id))
      .filter(Boolean) as typeof labels;

    updateIssue(issue.id, {
      title,
      description,
      status,
      priority,
      assignee,
      labels: issueLabels,
    });
    onClose();
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this issue?")) {
      deleteIssue(issue.id);
      onClose();
    }
  };

  const toggleLabel = (labelId: string) => {
    setSelectedLabelIds((prev) =>
      prev.includes(labelId)
        ? prev.filter((id) => id !== labelId)
        : [...prev, labelId]
    );
  };

  return (
    <div
      className="fixed inset-0 bg-bg-overlay/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-bg-elevated rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <span className="text-xs text-text-tertiary font-mono">
                {issue.identifier}
              </span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-xl font-semibold text-text-primary mt-2 bg-transparent focus:bg-bg-secondary rounded px-2 py-1"
              />
            </div>
            <button
              onClick={onClose}
              className="text-text-tertiary hover:text-text-primary ml-4"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full min-h-[120px] p-3 bg-bg-secondary rounded-lg text-sm text-text-primary focus:bg-bg-tertiary"
                placeholder="Add a description..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as Status)}
                  className="w-full h-9 px-3 bg-bg-secondary rounded-lg text-sm text-text-primary cursor-pointer hover:bg-bg-tertiary"
                >
                  {STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as Priority)}
                  className="w-full h-9 px-3 bg-bg-secondary rounded-lg text-sm text-text-primary cursor-pointer hover:bg-bg-tertiary"
                >
                  {PRIORITY_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                My Role
              </label>
              <select
                value={selectedAssigneeId}
                onChange={(e) => setSelectedAssigneeId(e.target.value)}
                className="w-full h-9 px-3 bg-bg-secondary rounded-lg text-sm text-text-primary cursor-pointer hover:bg-bg-tertiary"
              >
                <option value="">Unassigned</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.avatar} {user.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Labels
              </label>
              <div className="flex flex-wrap gap-2">
                {labels.map((label) => (
                  <button
                    key={label.id}
                    onClick={() => toggleLabel(label.id)}
                    className={`px-3 py-1.5 rounded text-sm font-medium transition-opacity ${
                      selectedLabelIds.includes(label.id)
                        ? "text-text-inverse"
                        : "text-text-primary bg-bg-secondary hover:bg-bg-tertiary"
                    }`}
                    style={
                      selectedLabelIds.includes(label.id)
                        ? { backgroundColor: label.color }
                        : {}
                    }
                  >
                    {label.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-xs text-text-tertiary">
              Created {issue.createdAt.toLocaleDateString()} · Updated{" "}
              {issue.updatedAt.toLocaleDateString()}
            </div>
          </div>

          <div className="flex justify-between items-center mt-8 pt-6 border-t border-border-primary">
            <button
              onClick={handleDelete}
              className="px-4 py-2 text-sm font-medium text-priority-urgent hover:bg-bg-secondary rounded-lg"
            >
              Delete Issue
            </button>
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-text-secondary hover:bg-bg-secondary rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 text-sm font-medium text-text-inverse bg-linear-purple hover:bg-linear-purple-hover rounded-lg"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
