
import { useCallback, useEffect, useMemo, useState } from "react";

import {
  getVolunteers,
  getVolunteerTeams,
  createVolunteer,
  updateVolunteer,
  deleteVolunteer,
  createVolunteerTeam,
  assignVolunteerToTeam,
  updateVolunteerActivity,
  updateVolunteerTeamLeader,
} from "../services/volunteerService";

import {
  normalizeList,
  normalizeTeams,
  getVolunteerName,
  getToday,
  initialVolunteerForm,
} from "../utils/volunteerHelpers";

export default function useAdminVolunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [teams, setTeams] = useState([]);

  const [search, setSearch] = useState("");
  const [teamFilter, setTeamFilter] = useState("Hamısı");

  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [teamName, setTeamName] = useState("");

  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState(initialVolunteerForm);
  const [editingVolunteer, setEditingVolunteer] = useState(null);

  const [loading, setLoading] = useState(true);
  const [savingTeam, setSavingTeam] = useState(false);
  const [savingVolunteer, setSavingVolunteer] = useState(false);
  const [updatingVolunteer, setUpdatingVolunteer] = useState(null);
  const [deletingVolunteer, setDeletingVolunteer] = useState(null);
  const [error, setError] = useState("");

  const refreshData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [volunteersData, teamsData] = await Promise.all([
        getVolunteers(),
        getVolunteerTeams(),
      ]);

      setVolunteers(normalizeList(volunteersData));
      setTeams(normalizeTeams(normalizeList(teamsData)));
    } catch (err) {
      console.error("Könüllülər yüklənmədi:", err);

      setError(
        err.response?.data?.message ||
          "Könüllü məlumatlarını yükləmək mümkün olmadı."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const activeVolunteers = useMemo(
    () =>
      volunteers.filter(
        (item) =>
          item.active !== false &&
          item.completed !== true &&
          item.status?.toLowerCase() !== "completed"
      ),
    [volunteers]
  );

  const filteredVolunteers = useMemo(() => {
    return activeVolunteers.filter((item) => {
      const name = (
        item.name ||
        item.fullName ||
        `${item.firstName || ""} ${item.lastName || ""}`
      ).toLowerCase();

      const email = (item.email || "").toLowerCase();
      const query = search.toLowerCase();

      const matchesSearch =
        name.includes(query) || email.includes(query);

      const volunteerTeamId = String(
        item.team?.id ?? item.team?.teamId ?? item.teamId ?? ""
      );

      const volunteerTeamName =
        item.team?.name ??
        item.team?.teamName ??
        item.teamName ??
        (typeof item.team === "string" ? item.team : "");

      const selectedTeam = teams.find(
        (team) => team.name === teamFilter
      );

      const matchesTeam =
        teamFilter === "Hamısı" ||
        volunteerTeamName === teamFilter ||
        (selectedTeam &&
          volunteerTeamId === String(selectedTeam.id));

      return matchesSearch && matchesTeam;
    });
  }, [activeVolunteers, search, teamFilter, teams]);

  const sortedVolunteers = useMemo(
    () =>
      [...filteredVolunteers].sort(
        (a, b) =>
          Number(Boolean(b.isTeamLeader ?? b.teamLeader)) -
          Number(Boolean(a.isTeamLeader ?? a.teamLeader))
      ),
    [filteredVolunteers]
  );

  const leaderCount = activeVolunteers.filter(
    (item) => Boolean(item.isTeamLeader ?? item.teamLeader)
  ).length;

  const handleVolunteerInput = (e) => {
    const { name, value } = e.target;

    setVolunteerForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const openCreateVolunteerModal = () => {
    setEditingVolunteer(null);
    setVolunteerForm(initialVolunteerForm);
    setIsVolunteerModalOpen(true);
  };

  // Mövcud könüllünün məlumatlarını redaktə formasına yerləşdir
  const openEditVolunteerModal = (item) => {
    setEditingVolunteer(item);

    setVolunteerForm({
      firstName: item.firstName || "",
      lastName: item.lastName || "",
      fatherName: item.fatherName || "",
      gender: item.gender || "",
      birthDate: item.birthDate || "",
      email: item.email || "",
      phone: item.phone || "",
      address: item.address || "",
      citizenship: item.citizenship || "",
      citizenshipOther: item.citizenshipOther || "",
      education: item.education || "",
      educationOther: item.educationOther || "",
      institution: item.institution || "",
      specialty: item.specialty || "",
      languages: item.languages || "",
      computerSkills: item.computerSkills || "",
      canva: item.canva || "",
      interests: Array.isArray(item.interests)
        ? item.interests.join(", ")
        : item.interests || "",
      interestOther: item.interestOther || "",
      experience: item.experience || "",
      expectations: item.expectations || "",
      instagram: item.instagram || "",
      facebook: item.facebook || "",
      linkedin: item.linkedin || "",
      extraNotes: item.extraNotes || "",
      teamId: item.team?.id
        ? String(item.team.id)
        : item.teamId
          ? String(item.teamId)
          : "",
    });

    setIsVolunteerModalOpen(true);
  };

  const closeVolunteerModal = () => {
    if (savingVolunteer) return;

    setIsVolunteerModalOpen(false);
    setEditingVolunteer(null);
    setVolunteerForm(initialVolunteerForm);
  };

  const buildVolunteerPayload = () => ({
    firstName: volunteerForm.firstName.trim(),
    lastName: volunteerForm.lastName.trim(),
    fatherName: volunteerForm.fatherName.trim(),
    gender: volunteerForm.gender.trim(),
    birthDate: volunteerForm.birthDate,
    email: volunteerForm.email.trim(),
    phone: volunteerForm.phone.trim(),
    address: volunteerForm.address.trim(),
    citizenship: volunteerForm.citizenship.trim(),
    citizenshipOther: volunteerForm.citizenshipOther.trim(),
    education: volunteerForm.education.trim(),
    educationOther: volunteerForm.educationOther.trim(),
    institution: volunteerForm.institution.trim(),
    specialty: volunteerForm.specialty.trim(),
    languages: volunteerForm.languages.trim(),
    computerSkills: volunteerForm.computerSkills.trim(),
    canva: volunteerForm.canva.trim(),
    interests: volunteerForm.interests
      .split(/[,;\n]/)
      .map((item) => item.trim())
      .filter(Boolean),
    interestOther: volunteerForm.interestOther.trim(),
    experience: volunteerForm.experience.trim(),
    expectations: volunteerForm.expectations.trim(),
    instagram: volunteerForm.instagram.trim(),
    facebook: volunteerForm.facebook.trim(),
    linkedin: volunteerForm.linkedin.trim(),
    extraNotes: volunteerForm.extraNotes.trim(),
    teamId: volunteerForm.teamId
      ? Number(volunteerForm.teamId)
      : null,
  });

  // Yeni könüllü yarat və ya mövcud məlumatları yenilə
  const handleCreateVolunteer = async (e) => {
    e.preventDefault();

    if (
      !volunteerForm.firstName.trim() ||
      !volunteerForm.lastName.trim() ||
      !volunteerForm.email.trim() ||
      !volunteerForm.birthDate
    ) {
      alert("Ad, soyad, doğum tarixi və e-poçt sahələrini doldur.");
      return;
    }

    const payload = buildVolunteerPayload();

    setSavingVolunteer(true);

    try {
      if (editingVolunteer) {
        await updateVolunteer(editingVolunteer.id, {
          ...payload,
          status: editingVolunteer.status || "Qəbul edildi",
          admissionDate: editingVolunteer.admissionDate || getToday(),
          endDate: editingVolunteer.endDate || "",
          active: editingVolunteer.active ?? true,
          certificateIssued: editingVolunteer.certificateIssued ?? false,
        });

        alert("Könüllü məlumatları uğurla yeniləndi.");
      } else {
        await createVolunteer({
          ...payload,
          status: "Qəbul edildi",
          admissionDate: getToday(),
          endDate: "",
          active: true,
          certificateIssued: false,
        });

        alert("Könüllü uğurla əlavə edildi.");
      }

      setIsVolunteerModalOpen(false);
      setEditingVolunteer(null);
      setVolunteerForm(initialVolunteerForm);

      await refreshData();
    } catch (err) {
      console.error("Könüllü məlumatları yadda saxlanmadı:", err);

      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Əməliyyatı tamamlamaq mümkün olmadı."
      );
    } finally {
      setSavingVolunteer(false);
    }
  };

  // Könüllünü sil
  const handleDeleteVolunteer = async (item) => {
    if (!item.id) {
      alert("Könüllünün ID məlumatı tapılmadı.");
      return;
    }

    const confirmed = window.confirm(
      `${getVolunteerName(item)} adlı könüllünü silmək istəyirsən? Bu əməliyyat geri qaytarılmır.`
    );

    if (!confirmed) return;

    setDeletingVolunteer(item.id);

    try {
      await deleteVolunteer(item.id);

      setVolunteers((prev) =>
        prev.filter((volunteer) => volunteer.id !== item.id)
      );

      alert("Könüllü uğurla silindi.");
    } catch (err) {
      console.error("Könüllü silinmədi:", err);

      alert(
        err.response?.data?.message ||
          "Könüllünü silmək mümkün olmadı."
      );
    } finally {
      setDeletingVolunteer(null);
    }
  };

  const closeTeamModal = () => {
    if (savingTeam) return;

    setIsTeamModalOpen(false);
    setTeamName("");
  };

  const handleCreateTeam = async (e) => {
    e.preventDefault();

    const name = teamName.trim();

    if (!name) {
      alert("Komanda adı boş ola bilməz.");
      return;
    }

    const exists = teams.some(
      (team) => team.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      alert("Bu adda komanda artıq mövcuddur.");
      return;
    }

    setSavingTeam(true);

    try {
      await createVolunteerTeam(name);
      await refreshData();
      closeTeamModal();

      alert(`${name} komandası uğurla yaradıldı.`);
    } catch (err) {
      console.error("Komanda yaradılmadı:", err);

      alert(
        err.response?.data?.message ||
          "Komanda yaratmaq mümkün olmadı."
      );
    } finally {
      setSavingTeam(false);
    }
  };

  const handleTeamChange = async (id, newTeamId) => {
    if (!id) {
      alert("Könüllünün ID məlumatı tapılmadı.");
      return;
    }

    if (!newTeamId) {
      alert("Komandanı dəyişmək üçün siyahıdan komanda seç.");
      return;
    }

    setUpdatingVolunteer(id);

    try {
      await assignVolunteerToTeam(id, Number(newTeamId));
      await refreshData();
    } catch (err) {
      console.error("Komanda yenilənmədi:", err);

      alert(
        err.response?.data?.message ||
          "Könüllünün komandasını dəyişmək mümkün olmadı."
      );

      await refreshData();
    } finally {
      setUpdatingVolunteer(null);
    }
  };

  const handleFinishActivity = async (item) => {
    if (!item.id) {
      alert("Könüllünün ID məlumatı tapılmadı.");
      return;
    }

    const confirmed = window.confirm(
      `${getVolunteerName(item)} adlı könüllünün fəaliyyətini bitirmək istəyirsən?`
    );

    if (!confirmed) return;

    setUpdatingVolunteer(item.id);

    try {
      await updateVolunteerActivity(item.id, false);
      await refreshData();

      alert("Könüllünün fəaliyyəti bitirildi.");
    } catch (err) {
      console.error("Könüllü aktivliyi yenilənmədi:", err);

      alert(
        err.response?.data?.message ||
          "Könüllünün fəaliyyətini bitirmək mümkün olmadı."
      );
    } finally {
      setUpdatingVolunteer(null);
    }
  };

  const handleTeamLeaderChange = async (item, checked) => {
    if (!item.id) {
      alert("Könüllünün ID məlumatı tapılmadı.");
      return;
    }

    setUpdatingVolunteer(item.id);

    try {
      const updated = await updateVolunteerTeamLeader(
        item.id,
        checked
      );

      setVolunteers((prev) =>
        prev.map((volunteer) =>
          volunteer.id === item.id
            ? {
                ...volunteer,
                ...updated,
                isTeamLeader: checked,
                teamLeader: checked,
              }
            : volunteer
        )
      );

      await refreshData();
    } catch (err) {
      console.error("Team Leader statusu yenilənmədi:", err);

      alert(
        err.response?.data?.message ||
          "Team Leader statusunu dəyişmək mümkün olmadı."
      );

      await refreshData();
    } finally {
      setUpdatingVolunteer(null);
    }
  };

  return {
    volunteers,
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
    setIsVolunteerModalOpen,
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
  };
}
