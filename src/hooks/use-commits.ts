import { useEffect, useState } from "react";

export const PER_ROW = 15;
export const SPACING = 1;

export function useCommitPoints(owner: string, repo: string) {
  const [positions, setPositions] = useState<Float32Array | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://api.github.com/repos/${owner}/${repo}/commits?per_page=100`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
        const commits: unknown[] = await res.json();

        // Grid of PER_ROW columns, centered on the origin in x and y
        const rows = Math.ceil(commits.length / PER_ROW);
        const arr = new Float32Array(commits.length * 3);
        commits.forEach((_, i) => {
          const col = i % PER_ROW;
          const row = Math.floor(i / PER_ROW);

          arr[i * 3] = (col - (PER_ROW - 1) / 2) * SPACING; // x
          arr[i * 3 + 1] = ((rows - 1) / 2 - row) * SPACING; // y
          arr[i * 3 + 2] = 0; // z
        });
        setPositions(arr);
      } catch (err: unknown) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadData();
    return () => controller.abort();
  }, [owner, repo]);

  return { positions, loading, error };
}
