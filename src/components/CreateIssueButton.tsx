import { useState } from "react";
import { useLinear, Status, Priority } from "../context/LinearContext";

export default function CreateIssueButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { createIssue, users, labels } = useLinear();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<Status>("todo");
  const [priority, setPriority] = useState<Priority>("medium");
  const [assigneeId, setAssigneeId] = useState("");
  const [selectedLabelIds, setSelectedLabelIds] = useState<string[]>([]);

  const handleCreate = () => {
    if (!title.trim()) return;

    const assignee = assigneeId
      ? users.find((u) => u.id === assigneeId) || null
      : null;
    const issueLabels = selectedLabelIds
      .map((id) => labels.find((l) => l.id === id))
      .filter(Boolean) as typeof labels;

    createIssue({
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      assignee,
      labels: issueLabels,
    });

    // Reset form
    setTitle("");
    setDescription("");
    setStatus("todo");
    setPriority("medium");
    setAssigneeId("");
    setSelectedLabelIds([]);
    setIsModalOpen(false);
  };

  const toggleLabel = (labelId: string) => {
    setSelectedLabelIds((prev) =>
      prev.includes(labelId)
        ? prev.filter((id) => id !== labelId)
        : [...prev, labelId]
    );
  };

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-linear-purple hover:bg-linear-purple-hover text-text-inverse rounded-full shadow-lg flex items-center justify-center z-40 transition-colors"
        title="Create new issue"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 5V19M5 12H19"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {isModalOpen && (
        <div
          className="fixed inset-0 bg-bg-overlay/50 flex items-center justify-center z-50 p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-bg-elevated rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <h2 className="text-xl font-semibold text-text-primary">
                  Create New Issue
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-text-tertiary hover:text-text-primary"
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

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full h-10 px-3 bg-bg-secondary rounded-lg text-sm text-text-primary focus:bg-bg-tertiary"
                    placeholder="Enter issue title..."
                    autoFocus
                  />
                </div>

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
                      <option value="backlog">Backlog</option>
                      <option value="todo">Todo</option>
                      <option value="in-progress">In Progress</option>
                      <option value="in-review">In Review</option>
                      <option value="done">Done</option>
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
                      <option value="none">No priority</option>
                      <option value="urgent">Urgent</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    My Role
                  </label>
                  <select
                    value={assigneeId}
                    onChange={(e) => setAssigneeId(e.target.value)}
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
              </div>

              <div className="flex justify-end gap-2 mt-8 pt-6 border-t border-border-primary">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-text-secondary hover:bg-bg-secondary rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreate}
                  disabled={!title.trim()}
                  className="px-4 py-2 text-sm font-medium text-text-inverse bg-linear-purple hover:bg-linear-purple-hover rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Create Issue
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

