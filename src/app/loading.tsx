import { Spinner } from "@/components/ui/spinner";

export default function LoadingComponent() {
  return (
    <div className="min-h-[80vh] flex justify-center items-center">
      <div className="text-center">
        <Spinner className="size-8" />
      </div>
    </div>
  );
}
