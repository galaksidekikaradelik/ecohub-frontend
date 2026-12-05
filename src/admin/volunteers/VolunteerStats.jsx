
import React from "react";
import { Users, CheckCircle, Crown } from "lucide-react";

function VolunteerStats({ activeCount, teamCount, leaderCount }) {
  return (
    <div className="admin-stat-grid">
      <div className="admin-stat-card">
        <div className="admin-stat-icon green">
          <Users />
        </div>
        <span>Aktiv könüllülər</span>
        <strong>{activeCount}</strong>
      </div>

      <div className="admin-stat-card">
        <div className="admin-stat-icon blue">
          <CheckCircle />
        </div>
        <span>Ümumi komandalar</span>
        <strong>{teamCount}</strong>
      </div>

      <div className="admin-stat-card">
        <div className="admin-stat-icon green">
          <Crown />
        </div>
        <span>Team Leader-lər</span>
        <strong>{leaderCount}</strong>
      </div>
    </div>
  );
}

export default VolunteerStats;
