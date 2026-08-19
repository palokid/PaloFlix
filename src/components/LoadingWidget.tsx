import { AiOutlineLoading3Quarters } from "react-icons/ai";

interface LoadingWidgetProps {
  message?: string;
}
export default function LoadingWidget({
  message = "Fetching media...",
}: LoadingWidgetProps) {
  return (
    <div className="flex flex-col justify-center items-center flex-1 w-full min-h-65 p-4">
      <div className="flex flex-col justify-center items-center max-w-sm w-full bg-app-surface/60 border border-app-border backdrop-blur-md rounded-2xl p-6 text-center shadow-xl gap-3">
        <div className="p-3 bg-app-accent/10 border border-app-accent/20 rounded-full text-app-accent">
          <AiOutlineLoading3Quarters className="text-2xl animate-spin" />
        </div>

        <span className="text-app-muted text-xs font-medium tracking-wide animate-pulse">
          {message}
        </span>
      </div>
    </div>
  );
}
