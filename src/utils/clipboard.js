export async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const clipboardFallback = document.createElement("textarea");
  clipboardFallback.value = text;
  clipboardFallback.setAttribute("readonly", "");
  clipboardFallback.style.position = "fixed";
  clipboardFallback.style.top = "-9999px";
  document.body.appendChild(clipboardFallback);
  clipboardFallback.select();
  document.execCommand("copy");
  clipboardFallback.remove();
}
