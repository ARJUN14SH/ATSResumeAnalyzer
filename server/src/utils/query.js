export function asArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function buildJobQuery(query) {
  const filters = { isActive: true };
  const exactFields = {
    location: "location",
    department: "department",
    industry: "industry",
    contractType: "contractType",
    language: "language",
    seniority: "seniority",
    workplace: "workplace",
    businessModel: "businessModel"
  };

  for (const [param, field] of Object.entries(exactFields)) {
    const values = asArray(query[param]);
    if (values.length) filters[field] = { $in: values.map((v) => new RegExp(`^${escapeRegExp(v)}$`, "i")) };
  }

  if (query.search) {
    filters.$text = { $search: query.search };
  }

  return filters;
}

export function buildCompanyQuery(query) {
  const filters = {};
  const exactFields = {
    hqCity: "hqCity",
    stage: "stage",
    industry: "industry",
    employeeSize: "employeeSize",
    revenueModel: "revenueModel"
  };

  for (const [param, field] of Object.entries(exactFields)) {
    const values = asArray(query[param]);
    if (values.length) filters[field] = { $in: values.map((v) => new RegExp(`^${escapeRegExp(v)}$`, "i")) };
  }

  if (query.search) {
    filters.$text = { $search: query.search };
  }

  return filters;
}

export function pagination(query) {
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 12, 1), 50);
  return { page, limit, skip: (page - 1) * limit };
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
