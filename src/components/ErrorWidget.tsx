import { Link } from "react-router-dom";

interface ErrorWidgetProps {
  title?: string;
  message?: string;
}

export default function ErrorWidget({
  title = "Failed to load content",
  message = "Something went wrong while fetching data. Check your connection and try again.",
}: ErrorWidgetProps) {
  return (
    <div className="flex flex-col justify-center items-center flex-1 w-full min-h-65 p-4">
      <div className="flex flex-col justify-center items-center max-w-sm w-full bg-app-surface/60 border border-app-border backdrop-blur-md rounded-2xl p-6 text-center shadow-xl gap-4">
        <div className="p-3 bg-app-accent/10 border border-app-accent/20 rounded-full text-app-accent">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-app-text text-xl font-semibold">{title}</h3>
          <p className="text-app-muted text-base leading-relaxed">{message}</p>
        </div>

        <Link to="/home" className="w-full">
          <button className="mt-1 flex items-center justify-center gap-2 px-5 py-2.5 w-full text-xs font-medium text-app-text bg-app-accent hover:opacity-90 rounded-xl transition-all duration-200 active:scale-95 shadow-lg shadow-app-accent/20 cursor-pointer">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Click to go to home
          </button>
        </Link>
      </div>
    </div>
  );
}
