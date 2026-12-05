
import React from "react";
import { Plus, RefreshCw } from "lucide-react";

import useAdminVolunteers from "../../hooks/useAdminVolunteers";

import VolunteerStats from "../volunteers/VolunteerStats";
import VolunteerToolbar from "../volunteers/VolunteerToolbar";
import VolunteersTable from "../volunteers/VolunteersTable";
import VolunteerFormModal from "../volunteers/VolunteerFormModal";
import TeamFormModal from "../volunteers/TeamFormModal";

function AdminVolunteers() {
  const {
    teams,
    search,
    setSearch,
    teamFilter,
    setTeamFilter,

    isTeamModalOpen,
    setIsTeamModalOpen,
    teamName,
    setTeamName,

    isVolunteerModalOpen,
    volunteerForm,
    editingVolunteer,

    loading,
    savingTeam,
    savingVolunteer,
    updatingVolunteer,
    deletingVolunteer,
    error,

    refreshData,
    activeVolunteers,
    sortedVolunteers,
    leaderCount,

    handleVolunteerInput,
    openCreateVolunteerModal,
    openEditVolunteerModal,
    closeVolunteerModal,
    handleCreateVolunteer,
    handleDeleteVolunteer,

    closeTeamModal,
    handleCreateTeam,
    handleTeamChange,
    handleFinishActivity,
    handleTeamLeaderChange,
  } = useAdminVolunteers();

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <h1>Könüllülər</h1>
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <button
            className="admin-primary-btn"
            type="button"
            onClick={openCreateVolunteerModal}
          >
            <Plus size={18} />
            Yeni könüllü əlavə et
          </button>

          <button
            className="admin-primary-btn"
            type="button"
            onClick={() => setIsTeamModalOpen(true)}
          >
            <Plus size={18} />
            Yeni komanda yarat
          </button>

          <button
            className="admin-icon-btn"
            type="button"
            onClick={refreshData}
            disabled={loading}
            title="Məlumatları yenilə"
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </div>

      {error && (
        <div className="admin-empty">
          {error}

          <button
            type="button"
            onClick={refreshData}
            style={{ marginLeft: 12 }}
          >
            Yenidən yoxla
          </button>
        </div>
      )}

      <VolunteerStats
        activeCount={activeVolunteers.length}
        teamCount={teams.length}
        leaderCount={leaderCount}
      />

      <div className="admin-card">
        <VolunteerToolbar
          search={search}
          setSearch={setSearch}
          teamFilter={teamFilter}
          setTeamFilter={setTeamFilter}
          teams={teams}
        />

        <VolunteersTable
          volunteers={sortedVolunteers}
          activeCount={activeVolunteers.length}
          loading={loading}
          teams={teams}
          updatingVolunteer={updatingVolunteer}
          deletingVolunteer={deletingVolunteer}
          onTeamChange={handleTeamChange}
          onTeamLeaderChange={handleTeamLeaderChange}
          onFinishActivity={handleFinishActivity}
          onEdit={openEditVolunteerModal}
          onDelete={handleDeleteVolunteer}
        />
      </div>

      <VolunteerFormModal
        isOpen={isVolunteerModalOpen}
        volunteerForm={volunteerForm}
        teams={teams}
        savingVolunteer={savingVolunteer}
        editingVolunteer={editingVolunteer}
        onInputChange={handleVolunteerInput}
        onClose={closeVolunteerModal}
        onSubmit={handleCreateVolunteer}
      />

      <TeamFormModal
        isOpen={isTeamModalOpen}
        teamName={teamName}
        setTeamName={setTeamName}
        savingTeam={savingTeam}
        onClose={closeTeamModal}
        onSubmit={handleCreateTeam}
      />
    </section>
  );
}

export default AdminVolunteers;
