export const fetcher = (
  url: string,
  token?: string,
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH" = "GET",
  body?: unknown,
  cache?: "no-store" | "default" | "force-cache" | "only-if-cached" | "reload",
) => {
  const res = fetch(url, {
    ...(cache && {
      cache: cache,
    }),
    method,
    headers: {
      ...(method !== "GET" && {
        "Content-Type": "application/json",
      }),
      ...(token && {
        authorization: `Bearer ${token}`,
      }),
    },
    ...(body !== undefined && {
      body: JSON.stringify(body),
    }),
  });

  return res;
};
