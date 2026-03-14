import type { Bowler } from "../types";

interface BowlerTableProps {
  bowlers: Bowler[];
}

export default function BowlerTable({ bowlers }: BowlerTableProps) {
  if (bowlers.length === 0) {
    return (
      <div className="text-center py-20 text-text-muted text-lg font-body">
        No bowlers found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse font-body">
        <thead>
          <tr className="border-b-2 border-navy/10">
            <th scope="col" className="px-5 py-4 text-xs font-semibold tracking-widest uppercase text-text-muted">
              Name
            </th>
            <th scope="col" className="px-5 py-4 text-xs font-semibold tracking-widest uppercase text-text-muted">
              Team
            </th>
            <th scope="col" className="px-5 py-4 text-xs font-semibold tracking-widest uppercase text-text-muted">
              Address
            </th>
            <th scope="col" className="px-5 py-4 text-xs font-semibold tracking-widest uppercase text-text-muted">
              City
            </th>
            <th scope="col" className="px-5 py-4 text-xs font-semibold tracking-widest uppercase text-text-muted">
              State
            </th>
            <th scope="col" className="px-5 py-4 text-xs font-semibold tracking-widest uppercase text-text-muted">
              Zip
            </th>
            <th scope="col" className="px-5 py-4 text-xs font-semibold tracking-widest uppercase text-text-muted">
              Phone
            </th>
          </tr>
        </thead>
        <tbody>
          {bowlers.map((bowler, index) => (
            <tr
              key={`${bowler.fullName}-${bowler.teamName}`}
              className={`
                border-b border-navy/5 transition-colors duration-150 hover:bg-amber-light/40
                ${index % 2 === 0 ? "bg-white" : "bg-surface-alt"}
              `}
            >
              <td className="px-5 py-4 font-semibold text-navy whitespace-nowrap">
                {bowler.fullName}
              </td>
              <td className="px-5 py-4">
                <span className="inline-block bg-navy/10 text-navy text-xs font-semibold px-2.5 py-1 rounded-full">
                  {bowler.teamName}
                </span>
              </td>
              <td className="px-5 py-4 text-text-muted whitespace-nowrap">
                {bowler.address}
              </td>
              <td className="px-5 py-4 text-text-muted">{bowler.city}</td>
              <td className="px-5 py-4 text-text-muted">{bowler.state}</td>
              <td className="px-5 py-4 text-text-muted">{bowler.zip}</td>
              <td className="px-5 py-4 text-text-muted whitespace-nowrap">
                {bowler.phoneNumber}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
