import { catalog, chapters } from "../catalog";
import reviews from "../../../phases/knowledge/reviews.json";
import type first from "../../../phases/knowledge/01.json";

export type Unit = (typeof first)[number] & { extension?: string };
export const units = Object.values(
  import.meta.glob<Unit[]>("../../../phases/knowledge/[0-9]*.json", {
    eager: true,
    import: "default",
  }),
).flat();
export const projects = catalog.map((p) => ({
  ...p,
  id:
    p.route === "make"
      ? "hello-0.2"
      : p.route === "input"
        ? "hello-1.0"
        : p.route,
}));
export const book = chapters.map((chapter, i) => ({
  ...chapter,
  ...reviews[i],
  id: "review-" + (i + 1),
  units: units.filter((u) => u.id.startsWith("k" + (i + 1) + "-")),
}));
// Additional dependencies of later versions, including cross-stage reuse.
const refresh: Record<string, string> = {
  "hello-0.2": "k1-2 k1-3",
  "hello-1.0": "k1-2 k1-3",
  "utility-0.1": "k2-1 k2-4 k4-1 k5-2 k9-1 k13-1",
  "utility-1.0": "k4-2 k5-1",
  "expense-0.1": "k2-3 k2-4 k4-2",
  "expense-0.2": "k3-1 k3-8 k9-1",
  "expense-1.0": "k4-4 k2-3",
  "task-0.1": "k5-7 k3-8",
  "task-0.2": "k5-6 k7-1 k9-3 k13-1",
  "task-0.3": "k5-4 k7-5 k10-6",
  "task-1.0": "k7-6 k4-4 k9-3 k15-4",
  "devtree-0.0": "k3-4 k5-5 k6-1 k7-4 k9-3",
  "devtree-0.1": "k13-1 k9-3 k15-2",
  "devtree-0.2": "k5-2 k3-6 k8-5 k9-3",
  "devtree-1.0": "k7-7 k3-5 k5-5",
  "monitor-0.1": "k5-6 k13-1 k13-2",
  "monitor-0.2": "k13-7 k14-1 k14-3",
  "monitor-1.0": "k12-11 k13-3 k7-7",
  "api-0.1": "k7-5 k12-12 k13-4 k15-9",
  "api-0.2": "k10-4 k14-4 k15-2 k15-4 k15-8",
  "api-0.3": "k9-3 k9-4 k13-8 k14-4 k15-11",
  "api-1.0": "k13-7 k14-3 k7-7",
  "live-0.1": "k3-4 k8-5",
  "live-0.2": "k12-11 k12-12 k14-4 k15-11",
  "live-1.0": "k12-8 k13-3 k14-2",
  "git-0.1": "k10-4 k9-3 k14-4 k3-5",
  "git-0.2": "k12-7 k12-9 k5-7",
  "git-0.3": "k7-7 k12-10 k14-2",
  "git-1.0": "k9-1 k15-8 k7-7",
  "workspace-0.1": "k13-1 k14-2 k9-3",
  "workspace-0.2": "k13-1 k14-4 k7-7",
  "workspace-1.0": "k7-8 k12-6 k15-8",
  "release-0.1": "k10-1 k10-4 k10-6 k15-10 k15-11",
  "release-0.2": "k7-6 k3-8 k15-7",
  "release-1.0": "k11-2 k15-10 k9-3",
};
export const prerequisites = (id: string) =>
  units.filter(
    (u) => u.before === id || refresh[id]?.split(" ").includes(u.id),
  );
export const path = projects.flatMap((p) => [
  ...units.filter((u) => u.before === p.id),
  p,
]);
for (const p of projects) {
  const required = prerequisites(p.id);
  if (
    !required.length ||
    required.some((u) => path.indexOf(u) >= path.indexOf(p)) ||
    refresh[p.id]?.split(" ").some((id) => !required.some((u) => u.id === id))
  )
    throw Error("Kiểm tra kiến thức đầu vào " + p.id);
}
export const raw = location.hash.slice(1);
export const route = raw.replace(/^(project|chapter)-/, "");
export const href = (id: string) =>
  (projects.some((p) => p.id === id) ? "#project-" : "#") + id;
export const active = path.find((x) => x.id === route);
export const unit = units.find((x) => x.id === route);
export const project = projects.find((x) => x.id === route);
export const review = book.find((x) => x.id === route);
export const target = project ?? projects.find((p) => p.id === unit?.before);
export const chapter =
  review ?? book.find((c) => c.units.some((u) => u === unit));
export const entryTitle = active?.title ?? review?.title ?? "Lộ trình tự học";
export const legacy = projects.some((p) => p.route === raw);
