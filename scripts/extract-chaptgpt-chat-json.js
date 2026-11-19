
(async () => {
  const id = location.pathname.match(/\/c\/([^/]+)/)?.[1];
  if (!id) throw new Error("Open a ChatGPT conversation first");

  const session = await fetch("/api/auth/session", {
    credentials: "include",
  }).then(r => r.json());

  if (!session.accessToken) {
    throw new Error("No session access token found");
  }

  const res = await fetch(`/backend-api/conversation/${id}`, {
    credentials: "include",
    headers: {
      Authorization: `Bearer ${session.accessToken}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Conversation request failed: ${res.status}`);
  }

  const data = await res.json();
  const title = (data.title || id)
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, "_");

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" },
  );

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${title}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  console.log("Exported:", {
    title: data.title,
    id,
    nodes: Object.keys(data.mapping || {}).length,
    bytes: blob.size,
  });
})();

