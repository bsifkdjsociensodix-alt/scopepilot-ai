const CONTAINER_ID = "container-518dfba9b548541dee34add27a718c23";

const SRC = "https://bicea.org/21/518dfba9b548541dee34add27a718c23";

/**
 * Adsterra native banner. The snippet runs inside an isolated iframe, so the ad
 * script cannot write into the page document. The container div comes first so
 * it exists when the script runs.
 */
export function AdNativeBanner() {
  const doc = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:transparent;font-family:system-ui,sans-serif}body{display:flex;justify-content:center}</style></head><body><div style="width:100%"><div id="${CONTAINER_ID}"></div></div><script async fetchpriority="high" data-cfasync="false" src="${SRC}"></script></body></html>`;

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-6">
      <iframe
        title="Sponsored"
        width="100%"
        height={300}
        srcDoc={doc}
        scrolling="no"
        style={{ border: 0, display: "block", width: "100%", minHeight: 160 }}
      />
    </div>
  );
}
