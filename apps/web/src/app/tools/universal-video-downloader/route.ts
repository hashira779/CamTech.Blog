/** Retired to keep the toolbox compliant with Google AdSense / platform copyright policies. */
export function GET() {
  return new Response("This media downloader utility has been retired on CamTech.Blog.", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
