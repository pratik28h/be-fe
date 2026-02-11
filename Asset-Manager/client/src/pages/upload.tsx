import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  CloudUpload, 
  FileSpreadsheet, 
  Database, 
  Globe, 
  CheckCircle2, 
  Loader2, 
  X,
  ArrowRight
} from "lucide-react";
import { Link } from "wouter";

export default function UploadPage() {
  const [files, setFiles] = useState<any[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      progress: 0,
      status: 'uploading'
    }));
    
    setFiles(prev => [...prev, ...newFiles]);

    // Simulate upload progress
    newFiles.forEach((fileObj, index) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setFiles(prev => prev.map(f => 
          f.file === fileObj.file ? { ...f, progress } : f
        ));
        
        if (progress >= 100) {
          clearInterval(interval);
          setFiles(prev => prev.map(f => 
            f.file === fileObj.file ? { ...f, status: 'processing' } : f
          ));
          
          // Simulate processing delay
          setTimeout(() => {
            setFiles(prev => prev.map(f => 
              f.file === fileObj.file ? { ...f, status: 'complete' } : f
            ));
          }, 1500);
        }
      }, 300);
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-1">
        <h1 className="text-3xl font-display font-bold tracking-tight">Upload Data</h1>
        <p className="text-muted-foreground">Import your raw data files or connect to an external source.</p>
      </div>

      <div 
        {...getRootProps()} 
        className={`
          border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-200
          ${isDragActive ? 'border-primary bg-primary/5 ring-4 ring-primary/10' : 'border-border hover:border-primary/50 hover:bg-muted/50'}
        `}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-4">
          <div className="p-4 rounded-full bg-primary/10 text-primary">
            <CloudUpload className="size-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-semibold">Drop files here or click to upload</h3>
            <p className="text-sm text-muted-foreground">Support for CSV, Excel, JSON, and Parquet (max 500MB)</p>
          </div>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Upload Queue</h3>
          <div className="grid gap-3">
            {files.map((fileWrapper, i) => (
              <Card key={i} className="overflow-hidden">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="p-2 rounded bg-muted">
                    <FileSpreadsheet className="size-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium truncate">{fileWrapper.file.name}</p>
                      <span className="text-xs text-muted-foreground capitalize">{fileWrapper.status}</span>
                    </div>
                    {fileWrapper.status !== 'complete' ? (
                      <Progress value={fileWrapper.progress} className="h-1.5" />
                    ) : (
                      <div className="flex items-center gap-2 text-xs text-emerald-600 font-medium">
                        <CheckCircle2 className="size-3" />
                        Ready for review
                      </div>
                    )}
                  </div>
                  {fileWrapper.status === 'processing' && <Loader2 className="size-4 animate-spin text-muted-foreground" />}
                  {fileWrapper.status === 'complete' && (
                    <Link href="/preview">
                      <Button size="sm" variant="outline">
                        Preview <ArrowRight className="ml-2 size-3" />
                      </Button>
                    </Link>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4 pt-4">
         <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Or connect to</h3>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: Database, name: "SQL Database", desc: "Postgres, MySQL, Snowflake" },
              { icon: Globe, name: "API Endpoint", desc: "REST, GraphQL, OData" },
              { icon: FileSpreadsheet, name: "Google Sheets", desc: "Direct integration" },
            ].map((source, i) => (
              <Button key={i} variant="outline" className="h-auto p-4 flex flex-col items-start gap-3 hover:border-primary/50">
                <source.icon className="size-5 text-muted-foreground" />
                <div className="text-left">
                  <div className="font-semibold">{source.name}</div>
                  <div className="text-xs text-muted-foreground font-normal">{source.desc}</div>
                </div>
              </Button>
            ))}
         </div>
      </div>
    </div>
  );
}
