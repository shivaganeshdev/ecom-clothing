import MaterialIcon from "@/components/shared/MaterialIcon";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
}

export default function StatsCard({
  title,
  value,
  icon,
  change,
  changeType = "neutral",
}: StatsCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-brand-dark">{value}</p>
          {change && (
            <p
              className={`mt-2 text-xs font-medium ${
                changeType === "positive"
                  ? "text-green-600"
                  : changeType === "negative"
                    ? "text-red-600"
                    : "text-gray-500"
              }`}
            >
              {change}
            </p>
          )}
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange/10">
          <MaterialIcon name={icon} className="text-xl text-brand-orange" />
        </div>
      </div>
    </div>
  );
}
