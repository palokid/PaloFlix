import { AiOutlineLoading3Quarters } from "react-icons/ai";

export default function LoadingWidget() {
  return (
    <div className="flex flex-col justify-center items-center flex-1 w-full gap-3">
      <AiOutlineLoading3Quarters className="text-6xl lg:text-8xl animate-spin text-white" />
      <span className="text-white text-3xl">Loading</span>
    </div>
  );
}
