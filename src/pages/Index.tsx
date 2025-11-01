import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileUpload } from "@/components/FileUpload";
import { Shield, Upload } from "lucide-react";
import { toast } from "sonner";

const accepted_extensions = [".zip", ".rar", ".7z", ".pdf", ".docx", ".xlsx"];
const max_file_size = 10;

const Index = () => {
  const navigate = useNavigate();
  const [inputMethod, setInputMethod] = useState<"file" | "url" | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedFile && !fileUrl) {
      toast.error("Please upload a file or provide a URL");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const jobId = Math.random().toString(36).substring(7).toUpperCase();
      toast.success("File submitted for detection!");
      navigate(`/results?jobId=${jobId}`);
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="h-screen bg-gradient-subtle flex justify-center">
      <div className="px-4 py-14 min-w-[70%]">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-[100%] bg-gradient-primary mb-4 ">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-3">
            File Detection System
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload a file or send a link — we will quickly and accurately scan it for security.
            Thanks to modern Sandbox Engines, we detect threats in time and keep you protected.
          </p>
        </div>

        <Card className="p-8 shadow-elegant bg-gradient-card">
          {!inputMethod ? (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground text-center mb-6">
                Choose Input Method
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => setInputMethod("file")}
                  className="h-32 flex flex-col gap-3 border-2 hover:border-primary hover:bg-primary/10"
                >
                  <Upload className="h-10 w-10" />
                  <span className="text-lg font-semibold">Upload File (Drag & Drop)</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => setInputMethod("url")}
                  className="h-32 flex flex-col gap-3 border-2 hover:border-primary hover:bg-primary/10"
                >
                  <Shield className="h-10 w-10" />
                  <span className="text-lg font-semibold">Use URL</span>
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">
                  {inputMethod === "file" ? "Upload File" : "Provide File URL"}
                </h2>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setInputMethod(null);
                    setSelectedFile(null);
                    setFileUrl("");
                  }}
                >
                  Change Method
                </Button>
              </div>

              {inputMethod === "file" ? (
                <FileUpload
                  onFileSelect={setSelectedFile}
                  selectedFile={selectedFile}
                  acceptedExtensions={accepted_extensions}
                  maxSizeMB={max_file_size}
                />
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="url">File URL</Label>
                  <Input
                    id="url"
                    type="url"
                    placeholder="https://example.com/file.zip"
                    value={fileUrl}
                    onChange={(e) => setFileUrl(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Provide a direct link to download the file
                  </p>
                </div>
              )}

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={isSubmitting || (inputMethod === "file" ? !selectedFile : !fileUrl)}
              >
                {isSubmitting ? "Submitting..." : "Detect File"}
              </Button>
            </form>
          )}
        </Card>

        {inputMethod && (
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Supported formats: {ACCEPTED_EXTENSIONS.join(", ")} • Maximum size: {MAX_FILE_SIZE_MB}MB
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
