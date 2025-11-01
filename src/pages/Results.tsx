import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { JobStatus, JobStatusType } from "@/components/JobStatus";
import { ProgressBar } from "@/components/ProgressBar";
import { Download, ArrowLeft, FileText } from "lucide-react";
import { toast } from "sonner";

const Results = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const jobId = searchParams.get("jobId") || "N/A";

  const [status, setStatus] = useState<JobStatusType>("queued");
  const [progress, setProgress] = useState(0);
  const [queuePosition, setQueuePosition] = useState(5);
  const [results, setResults] = useState<string | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (status === "queued") {
      timer = setTimeout(() => {
        setStatus("processing");
        setProgress(10);
      }, 2000);
    } else if (status === "processing") {
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setStatus("complete");
            setResults("Detection analysis completed successfully. File contains 0 threats.");
            toast.success("Detection complete!");
            return 100;
          }
          return prev + 10;
        });
      }, 500);
    }

    return () => clearTimeout(timer);
  }, [status, progress]);

  const handleDownload = () => {
    const blob = new Blob([results || ""], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `results-${jobId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Results downloaded!");
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Upload
        </Button>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Detection Results
            </h1>
            <p className="text-muted-foreground">
              Track your file processing status and view results
            </p>
          </div>

          <Card className="p-6 shadow-elegant bg-gradient-card">
            <JobStatus
              status={status}
              jobId={jobId}
              queuePosition={status === "queued" ? queuePosition : undefined}
              estimatedWait={status === "queued" ? "2 minutes" : undefined}
            />

            {(status === "processing" || status === "complete") && (
              <div className="mt-6">
                <ProgressBar progress={progress} />
              </div>
            )}
          </Card>

          {status === "complete" && results && (
            <>
              <Card className="p-6 shadow-elegant bg-gradient-card">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold text-foreground">
                    Analysis Results
                  </h2>
                </div>
                <div className="rounded-lg bg-muted p-4">
                  <pre className="text-sm text-foreground whitespace-pre-wrap font-mono">
                    {results}
                  </pre>
                </div>
              </Card>

              <div className="flex justify-end">
                <Button variant="hero" onClick={handleDownload} size="lg">
                  <Download className="mr-2 h-4 w-4" />
                  Download Results
                </Button>
              </div>
            </>
          )}

          {status === "error" && (
            <Card className="p-6 shadow-elegant bg-destructive/5 border-destructive">
              <p className="text-destructive">
                An error occurred while processing your file. Please try again.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Results;
