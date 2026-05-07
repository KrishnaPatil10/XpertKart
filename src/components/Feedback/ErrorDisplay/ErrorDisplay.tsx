import { LABELS } from "@/config/constants/Label";

interface Props {
  message?: string;
}

export const ErrorDisplay = ({
  message = LABELS.COMMON.ERROR_DEFAULT,
}: Props) => (
  <div className="rounded-lg bg-red-50 p-6 text-center font-lexend border border-red-100">
    <h2 className="text-lg font-bold text-red-800">Oops!</h2>
    <p className="text-red-600 mb-4">{message}</p>
  </div>
);
