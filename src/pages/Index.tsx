import { useEffect, useState } from "react";
import { CONFIG } from "@/config";

const Index = () => {
  const [status, setStatus] = useState<"loading" | "redirecting" | "error">("loading");

  useEffect(() => {
    const track = async () => {
      try {
        // Pass the FULL current URL (including query params, hash, etc.) as the origin
        const fullUrl = window.location.href;
        const separator = CONFIG.API_ENDPOINT.includes("?") ? "&" : "?";
        const url = `${CONFIG.API_ENDPOINT}${separator}origin=${encodeURIComponent(fullUrl)}`;

        await fetch(url);
        window.location.href = CONFIG.GITHUB_DOWNLOAD_URL;
      } catch {
        setStatus("error");
      }
    };

    track();
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background text-foreground">
      {status === "loading" && (
        <>
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary" />
          <p className="text-lg font-medium">Downloading App...</p>
        </>
      )}
      {status === "redirecting" && (
        <p className="text-lg font-medium text-muted-foreground">Redirecting to download...</p>
      )}
      {status === "error" && (
        <p className="text-lg font-medium text-destructive">Something went wrong. Please try again.</p>
      )}
    </div>
  );
};

export default Index;
