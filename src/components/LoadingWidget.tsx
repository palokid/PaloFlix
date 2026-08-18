import { AiOutlineLoading3Quarters } from "react-icons/ai";

interface LoadingWidgetProps {
  message?: string;
}
export default function LoadingWidget({
  message = "Fetching media...",
}: LoadingWidgetProps) {
  return (
    <div className="flex flex-col justify-center items-center flex-1 w-full min-h-65 p-4">
      <div className="flex flex-col justify-center items-center max-w-sm w-full bg-slate-900/60 border border-white/10 backdrop-blur-md rounded-2xl p-6 text-center shadow-xl gap-3">
        <div className="p-3 bg-white/5 border border-white/10 rounded-full text-red-500">
          <AiOutlineLoading3Quarters className="text-2xl animate-spin" />
        </div>

        <span className="text-gray-300 text-xs font-medium tracking-wide animate-pulse">
          {message}
        </span>
      </div>
    </div>
  );
}
