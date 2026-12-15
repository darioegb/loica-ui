import type { TableSort } from "@loica-ui/react";

export type ActivityAction = "closed" | "commented" | "created" | "updated";

export interface Activity {
  action: ActivityAction;
  /** ISO date and time. */
  date: string;
  id: number;
  project: string;
  user: string;
}

export interface ActivityPage {
  done: boolean;
  rows: Activity[];
}

export const ACTIVITY_TOTAL = 5000;
const PAGE_SIZE = 100;
const HOUR = 3_600_000;
const START = Date.UTC(2026, 0, 1);

const USERS = [
  "Ada Lovelace",
  "Grace Hopper",
  "Ken Ito",
  "Noor Haddad",
  "Diego Alvarez",
];
const PROJECTS = ["Atlas", "Borealis", "Cobalt", "Delta", "Ember", "Fjord"];
const ACTIONS: ActivityAction[] = ["created", "updated", "commented", "closed"];

const entries: Activity[] = Array.from(
  { length: ACTIVITY_TOTAL },
  (_, index) => ({
    action: ACTIONS[(index * 7) % ACTIONS.length],
    date: new Date(START + (ACTIVITY_TOTAL - index) * HOUR).toISOString(),
    id: index + 1,
    project: PROJECTS[(index * 5) % PROJECTS.length],
    user: USERS[(index * 3) % USERS.length],
  }),
);

const compare = (sort: TableSort) => (first: Activity, second: Activity) => {
  const key = sort.column as keyof Activity;
  const [a, b] = [first[key], second[key]];
  const result =
    typeof a === "number" && typeof b === "number"
      ? a - b
      : String(a).localeCompare(String(b));
  return sort.direction === "ascending" ? result : -result;
};

// The simulated back end: it sorts every entry and hands them out a page at a time.
export async function getActivity(
  from: number,
  sort: TableSort | null,
): Promise<ActivityPage> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const ordered = sort ? [...entries].sort(compare(sort)) : entries;
  return {
    done: from + PAGE_SIZE >= ACTIVITY_TOTAL,
    rows: ordered.slice(from, from + PAGE_SIZE),
  };
}
