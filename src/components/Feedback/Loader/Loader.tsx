import { LABELS } from "@/config/constants/Label";

export const Loader = ({
  message = LABELS.COMMON.LOADING,
}: {
  message?: string;
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      {/* Outer Ring */}
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-4 border-ee-blue/20"></div>
        {/* Animated Inner Ring */}
        <div className="absolute inset-0 rounded-full border-4 border-t-ee-blue animate-spin shadow-sm"></div>
      </div>

      {/* Text with subtle pulse */}
      <span className="font-lexend text-sm font-medium text-ee-charcoal/70 animate-pulse tracking-wide">
        {message}
      </span>
    </div>
  );
};
