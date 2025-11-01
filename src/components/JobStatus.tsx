import { Clock, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type JobStatusType = "queued" | "processing" | "complete" | "error";

interface JobStatusProps {
  status: JobStatusType;
  jobId: string;
  queuePosition?: number;
  estimatedWait?: string;
}

export const JobStatus = ({ status, jobId, queuePosition, estimatedWait }: JobStatusProps) => {
  const getStatusConfig = () => {
    switch (status) {
      case "queued":
        return {
          icon: Clock,
          label: "Queued",
          color: "text-muted-foreground",
          bgColor: "bg-muted",
        };
      case "processing":
        return {
          icon: Loader2,
          label: "Processing",
          color: "text-primary",
          bgColor: "bg-primary/10",
          animate: true,
        };
      case "complete":
        return {
          icon: CheckCircle2,
          label: "Detection Complete",
          color: "text-success",
          bgColor: "bg-success/10",
        };
      case "error":
        return {
          icon: AlertCircle,
          label: "Error",
          color: "text-destructive",
          bgColor: "bg-destructive/10",
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn("rounded-full p-2", config.bgColor)}>
            <Icon
              className={cn("h-5 w-5", config.color, config.animate && "animate-spin")}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">{config.label}</p>
            <p className="text-xs text-muted-foreground">Job ID: {jobId}</p>
          </div>
        </div>
      </div>

      {status === "queued" && queuePosition !== undefined && (
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">
            Queue position: <span className="font-medium text-foreground">{queuePosition}</span>
          </p>
          {estimatedWait && (
            <p className="text-sm text-muted-foreground mt-1">
              Estimated wait: <span className="font-medium text-foreground">{estimatedWait}</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
};
