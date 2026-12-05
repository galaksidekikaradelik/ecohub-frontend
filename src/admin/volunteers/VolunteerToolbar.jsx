
import React from "react";
import { Search } from "lucide-react";

function VolunteerToolbar({
  search,
  setSearch,
  teamFilter,
  setTeamFilter,
  teams,
}) {
  return (
    <div className="admin-toolbar">
      <div className="admin-search">
        <Search size={18} />

        <input
          className="admin-input"
          placeholder="Könüllü axtar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <select
        className="admin-select"
        value={teamFilter}
        onChange={(e) => setTeamFilter(e.target.value)}
      >
        <option value="Hamısı">Bütün komandalar</option>

        {teams.map((team) => (
          <option key={team.id} value={team.name}>
            {team.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default VolunteerToolbar;
