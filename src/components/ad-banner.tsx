const AT_OPTIONS = {
  key: "6687f589d58e5e4788449a916a6ab332",
  format: "iframe",
  height: 50,
  width: 320,
  params: {},
};

const SRC = "https://bicea.org/22/6687f589d58e5e4788449a916a6ab332";

/**
 * 320x50 Adsterra banner. The snippet runs inside an isolated iframe, so the
 * ad script cannot write into the page document.
 */
export function AdBanner() {
  const doc = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body><script>atOptions = ${JSON.stringify(
    AT_OPTIONS,
  )};</script><script data-cfasync="false" src="${SRC}"></script></body></html>`;

  return (
    <div className="flex shrink-0 justify-center overflow-hidden rounded-md border border-line bg-white">
      <iframe
        title="Advertisement"
        width={AT_OPTIONS.width}
        height={AT_OPTIONS.height}
        srcDoc={doc}
        scrolling="no"
        loading="lazy"
        style={{ border: 0, display: "block", maxWidth: "100%" }}
      />
    </div>
  );
}
