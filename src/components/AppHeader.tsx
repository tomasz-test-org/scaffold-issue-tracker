import { useLinear } from "../context/LinearContext";

export default function AppHeader() {
  const { searchQuery, setSearchQuery } = useLinear();

  return (
    <header className="h-14 border-b border-border-primary bg-bg-elevated flex items-center px-4 gap-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-linear-purple rounded flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 2L14 14M14 2L2 14"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1 className="text-base font-semibold leading-none text-text-primary">
            Really obnoxious team name
          </h1>
        </div>
        <span className="text-text-tertiary text-sm">/</span>
        <span className="text-text-secondary text-sm">Engineering</span>
      </div>

      <div className="flex-1 max-w-md">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M7 12C9.76142 12 12 9.76142 12 7C12 4.23858 9.76142 2 7 2C4.23858 2 2 4.23858 2 7C2 9.76142 4.23858 12 7 12Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M14 14L10.5 10.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <input
            type="text"
            placeholder="Search issues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-8 pl-9 pr-3 bg-bg-secondary rounded-md text-sm text-text-primary placeholder:text-text-placeholder focus:bg-bg-primary focus:ring-2 focus:ring-border-focus"
          />
          <kbd className="absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 bg-bg-tertiary rounded text-xs text-text-tertiary font-mono">
            ⌘K
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="h-8 px-3 rounded-md text-sm text-text-secondary hover:bg-bg-secondary flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect
              x="2"
              y="4"
              width="12"
              height="8"
              rx="1"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M2 7H14" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          Board
        </button>

        <div className="w-8 h-8 rounded-full bg-linear-purple flex items-center justify-center text-text-inverse text-sm font-medium cursor-pointer hover:opacity-80">
          R
        </div>
      </div>
    </header>
  );
}

