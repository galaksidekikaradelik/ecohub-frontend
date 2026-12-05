const endpoints = {
  auth: {
    adminLogin: "/auth/admin/login",
  },

  projects: {
    all: "/projects/all",
    list: "/projects",
    detail: (id) => `/projects/${id}`,
    admin: "/admin/projects",
    adminDetail: (id) => `/admin/projects/${id}`,
  },

  news: {
    list: "/news",
    detail: (id) => `/news/${id}`,
    categories: "/news/categories",
    admin: "/admin/news",
    adminDetail: (id) => `/admin/news/${id}`,
    adminCategories: "/admin/news-categories",
    adminCategoryDetail: (id) => `/admin/news-categories/${id}`,
  },

  partners: {
    list: "/partners",
    detail: (id) => `/partners/${id}`,
    admin: "/admin/partners",
    adminDetail: (id) => `/admin/partners/${id}`,
  },

  contact: {
    public: "/contact",
    admin: "/admin/contact",
    adminDetail: (id) => `/admin/contact/${id}`,
  },

  volunteers: {

    public: "/volunteers/apply",
    applications: "/admin/volunteers/applications",

    active: "/admin/volunteers",
    activeDetail: (id) => `/admin/volunteers/${id}`,

    teams: "/admin/volunteers/teams",

    assignTeam: (id) => `/admin/volunteers/${id}/team`,
    activity: (id) => `/admin/volunteers/${id}/activity`,

    stats: "/admin/volunteers/stats",

    certificates: "/admin/volunteers/certificates/list",
    certificateStats: "/admin/volunteers/certificates/stats",
    issueCertificate: (id) =>
      `/admin/volunteers/${id}/issue-certificate`,
  },

  teams: {
    list: "/admin/teams",
    create: "/admin/teams",
    detail: (id) => `/admin/teams/${id}`,
    delete: (id) => `/admin/teams/${id}`,
  },

  categories: {
    list: "/admin/categories",
    detail: (id) => `/admin/categories/${id}`,
    update: (id) => `/admin/categories/${id}`,
    delete: (id) => `/admin/categories/${id}`,
  },

  dashboard: {
    stats: "/admin/dashboard/stats",
    latestApplications: "/admin/dashboard/latest-applications",
  },
};

export default endpoints;