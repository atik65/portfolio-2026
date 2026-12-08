/**
 * GitHub contribution calendar data (server side).
 * Order of sources: GitHub GraphQL (if GITHUB_TOKEN is set) -> public JSON API -> committed snapshot.
 * Output: { totalContributions, contributions: weeks[ days[ {date, contributionCount, contributionLevel} ] ] }
 */
import snapshot from "../data/github-contributions.json" with { type: "json" };

const LEVELS = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];

/** Flat [{date,count,level 0-4}] -> weeks (Sunday first), padded so columns line up. */
export function toWeeks(flat) {
  const weeks = [];
  let week = [];
  flat.forEach((d, i) => {
    const dow = new Date(d.date + "T00:00:00Z").getUTCDay();
    if (i === 0) for (let k = 0; k < dow; k++) week.push({ date: null });
    week.push({ date: d.date, contributionCount: d.count, contributionLevel: LEVELS[d.level] || "NONE" });
    if (dow === 6) {
      weeks.push(week);
      week = [];
    }
  });
  if (week.length) weeks.push(week);
  return weeks;
}

async function fromGraphQL(username, token) {
  const query = `query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { u: username } }),
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error("graphql " + res.status);
  const cal = (await res.json()).data.user.contributionsCollection.contributionCalendar;
  return {
    totalContributions: cal.totalContributions,
    contributions: cal.weeks.map((w) => w.contributionDays),
  };
}

export async function fetchPublicJson(username) {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error("public api " + res.status);
  const json = await res.json();
  return { totalContributions: json.total.lastYear, contributions: toWeeks(json.contributions) };
}

export async function getContributions(username) {
  try {
    if (process.env.GITHUB_TOKEN) return await fromGraphQL(username, process.env.GITHUB_TOKEN);
    return await fetchPublicJson(username);
  } catch {
    return snapshot;
  }
}
