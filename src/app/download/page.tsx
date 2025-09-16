import Link from "next/link";

export default function DownloadPage() {
  return (
    <main className="section py-20">
      <h1 className="text-3xl md:text-4xl font-semibold">Download Feefence APK</h1>
      <p className="mt-4 text-white/80 max-w-prose">
        Click the button below to download the latest Feefence App Locker APK. After installing, open the app and follow the setup to grant required permissions.
      </p>
      <div className="mt-8 flex items-center gap-4">
        <a href="/FeeFence.apk" className="btn-primary glow" download>
          Download APK
        </a>
        <Link href="/" className="btn-secondary">Back to Home</Link>
      </div>
      <div className="mt-10 card">
        <h2 className="text-xl font-medium mb-2">Installation tips</h2>
        <ol className="list-decimal list-inside text-white/85 space-y-2">
          <li>You may need to allow installs from unknown sources on your device settings.</li>
          <li>After install, open Feefence and grant Usage Access, Overlay, and Accessibility permissions.</li>
          <li>Optionally enable Device Admin to prevent uninstallation.</li>
        </ol>
      </div>
      <p className="mt-8 text-sm text-white/60">
        Don’t see the download starting? Ensure the file exists at <code className="font-mono">public/FeeFence.apk</code>, or ask the maintainer for the latest link.
      </p>
    </main>
  );
}
