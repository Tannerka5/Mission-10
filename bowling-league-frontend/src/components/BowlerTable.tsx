import type { Bowler } from "../types";

interface BowlerTableProps {
  bowlers: Bowler[];
}

const TEAM_STYLES: Record<string, { dot: string; bg: string; text: string }> = {
  Marlins: { dot: "bg-cerulean-500", bg: "bg-cerulean-50", text: "text-cerulean-700" },
  Sharks: { dot: "bg-ink-500", bg: "bg-ink-50", text: "text-ink-700" },
};

function TeamBadge({ team }: { team: string }) {
  const style = TEAM_STYLES[team] ?? { dot: "bg-taupe-400", bg: "bg-taupe-100", text: "text-taupe-700" };
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${style.bg} ${style.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {team}
    </span>
  );
}

export default function BowlerTable({ bowlers }: BowlerTableProps) {
  if (bowlers.length === 0) {
    return (
      <div className="text-center py-20 text-taupe-400 text-lg font-body">
        No bowlers found.
      </div>
    );
  }

  const columns = [
    { key: "name", label: "Bowler Name" },
    { key: "team", label: "Team" },
    { key: "address", label: "Address" },
    { key: "city", label: "City" },
    { key: "state", label: "State" },
    { key: "zip", label: "Zip" },
    { key: "phone", label: "Phone Number" },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse font-body text-sm">
        <thead>
          <tr className="bg-taupe-100 border-b border-taupe-200">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className="px-5 py-3.5 text-[11px] font-bold tracking-[0.12em] uppercase text-taupe-600 font-display"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bowlers.map((bowler, index) => (
            <tr
              key={`${bowler.fullName}-${bowler.teamName}`}
              className={`
                border-b border-taupe-100 transition-colors duration-200
                hover:bg-amber-50
                ${index % 2 === 0 ? "bg-white" : "bg-taupe-50"}
              `}
            >
              <td className="px-5 py-4 font-semibold text-ink-950 whitespace-nowrap">
                {bowler.fullName}
              </td>
              <td className="px-5 py-4">
                <TeamBadge team={bowler.teamName} />
              </td>
              <td className="px-5 py-4 text-silver-700 whitespace-nowrap">
                {bowler.address}
              </td>
              <td className="px-5 py-4 text-silver-700">{bowler.city}</td>
              <td className="px-5 py-4 text-silver-700">{bowler.state}</td>
              <td className="px-5 py-4 text-silver-700">{bowler.zip}</td>
              <td className="px-5 py-4 text-silver-700 whitespace-nowrap">
                {bowler.phoneNumber}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
