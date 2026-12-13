// Observed DEV role codes and current routes; not an authorization source.
export const ROLE_REFERENCE_CATALOG = [
  {
    "code": "owner",
    "label": "Propriétaire",
    "currentRoute": "/school/dashboard",
    "scope": "school"
  },
  {
    "code": "director",
    "label": "Directeur",
    "currentRoute": "/school/dashboard",
    "scope": "school"
  },
  {
    "code": "pedagogic_director",
    "label": "Direction pédagogique",
    "currentRoute": "/school/academics",
    "scope": "school"
  },
  {
    "code": "school_admin",
    "label": "Administration",
    "currentRoute": "/school/workspace",
    "scope": "school"
  },
  {
    "code": "secretary",
    "label": "Secrétariat",
    "currentRoute": "/school/admissions",
    "scope": "school"
  },
  {
    "code": "finance",
    "label": "Comptabilité",
    "currentRoute": "/school/finance",
    "scope": "school"
  },
  {
    "code": "admissions",
    "label": "Admissions",
    "currentRoute": "/school/admissions",
    "scope": "school"
  },
  {
    "code": "surveillant_general",
    "label": "Surveillance générale",
    "currentRoute": "/school/attendance",
    "scope": "school"
  },
  {
    "code": "surveillant",
    "label": "Surveillance",
    "currentRoute": "/school/attendance",
    "scope": "school"
  },
  {
    "code": "teacher",
    "label": "Enseignant",
    "currentRoute": "/portal/teacher",
    "scope": "school"
  },
  {
    "code": "hr",
    "label": "RH",
    "currentRoute": "/school/hr",
    "scope": "school"
  },
  {
    "code": "communication",
    "label": "Communication",
    "currentRoute": "/school/communication",
    "scope": "school"
  },
  {
    "code": "librarian",
    "label": "Bibliothèque",
    "currentRoute": "/school/logistics/library",
    "scope": "school"
  },
  {
    "code": "transport_manager",
    "label": "Transport",
    "currentRoute": "/school/logistics/transport",
    "scope": "school"
  },
  {
    "code": "canteen_manager",
    "label": "Cantine",
    "currentRoute": "/school/logistics/canteen",
    "scope": "school"
  },
  {
    "code": "staff",
    "label": "Personnel",
    "currentRoute": "/school/workspace",
    "scope": "school"
  },
  {
    "code": "nurse",
    "label": "Santé scolaire",
    "currentRoute": "/school/logistics/infirmary",
    "scope": "school"
  },
  {
    "code": "parent",
    "label": "Parent",
    "currentRoute": "/portal/parent",
    "scope": "school"
  },
  {
    "code": "student",
    "label": "Élève",
    "currentRoute": "/portal/student",
    "scope": "school"
  },
  {
    "code": "group_owner",
    "label": "owner",
    "currentRoute": "/group",
    "scope": "group"
  },
  {
    "code": "group_director",
    "label": "director",
    "currentRoute": "/group",
    "scope": "group"
  },
  {
    "code": "group_administration",
    "label": "administration",
    "currentRoute": "/group",
    "scope": "group"
  },
  {
    "code": "group_secretary",
    "label": "secretary",
    "currentRoute": "/group",
    "scope": "group"
  },
  {
    "code": "group_finance",
    "label": "finance",
    "currentRoute": "/group",
    "scope": "group"
  },
  {
    "code": "group_pedagogy",
    "label": "pedagogy",
    "currentRoute": "/group",
    "scope": "group"
  },
  {
    "code": "group_auditor",
    "label": "auditor",
    "currentRoute": "/group",
    "scope": "group"
  }
] as const;
export const ROLES_WITHOUT_BASE_GRANTS = ['surveillant_general','surveillant','hr','communication','librarian','transport_manager','canteen_manager','nurse'] as const;
