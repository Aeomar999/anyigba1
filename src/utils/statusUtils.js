/**
 * Standardized status colors and variants for the application.
 * Ensures consistency across Badges, Charts, and other UI elements.
 */

// Color Palette from Tailwind Config
const COLORS = {
  primary: "#208C82", // Teal
  secondary: "#1F2121", // Dark Charcoal
  accent: "#E6815F", // Warm Orange
  success: "#22C55E", // Green
  warning: "#F59E0B", // Amber
  error: "#EF4444", // Red
  neutral: "#9CA3AF", // Gray-400
  info: "#0EA5E9", // Sky Blue
};

// Status Mappings with standardized color coding
const STATUS_CONFIG = {
  // Green / Success States (Active, Approved, Completed)
  active: { variant: "approved", color: COLORS.success, label: "Active" },
  approved: { variant: "approved", color: COLORS.success, label: "Approved" },
  completed: { variant: "approved", color: COLORS.success, label: "Completed" },
  published: { variant: "approved", color: COLORS.success, label: "Published" },
  available: { variant: "approved", color: COLORS.success, label: "Available" },

  // Teal / Primary States (Verified)
  verified: { variant: "verified", color: COLORS.primary, label: "Verified" },

  // Amber / Warning / Pending States (Pending, In Progress)
  pending: { variant: "pending", color: COLORS.warning, label: "Pending" },
  "in-progress": {
    variant: "pending",
    color: COLORS.warning,
    label: "In Progress",
  },
  reviewing: { variant: "pending", color: COLORS.warning, label: "Reviewing" },
  processing: {
    variant: "pending",
    color: COLORS.warning,
    label: "Processing",
  },
  "legal-review": {
    variant: "pending",
    color: COLORS.warning,
    label: "Legal Review",
  },

  // Red / Error States (Rejected, Cancelled, Suspended)
  rejected: { variant: "rejected", color: COLORS.error, label: "Rejected" },
  cancelled: { variant: "rejected", color: COLORS.error, label: "Cancelled" },
  suspended: { variant: "rejected", color: COLORS.error, label: "Suspended" },
  expired: { variant: "rejected", color: COLORS.error, label: "Expired" },
  failed: { variant: "rejected", color: COLORS.error, label: "Failed" },

  // Accent / New States (New)
  new: { variant: "premium", color: COLORS.accent, label: "New" },
  requested: { variant: "premium", color: COLORS.accent, label: "Requested" },

  // Info / Blue States (Informational, Ready)
  ready: { variant: "info", color: COLORS.info, label: "Ready" },
  informational: { variant: "info", color: COLORS.info, label: "Info" },
  drafting: { variant: "info", color: COLORS.info, label: "Drafting" },

  // Gray / Neutral States (Draft, Archived, Sold)
  draft: { variant: "draft", color: COLORS.neutral, label: "Draft" },
  archived: { variant: "draft", color: COLORS.neutral, label: "Archived" },
  sold: { variant: "default", color: COLORS.secondary, label: "Sold" },
  default: { variant: "default", color: COLORS.secondary, label: "Unknown" },
};

/**
 * Get the Badge variant for a given status.
 * @param {string} status - The status string (e.g., 'active', 'pending').
 * @returns {string} - The variant name for the Badge component.
 */
export const getStatusVariant = (status) => {
  const key = status?.toLowerCase();
  return STATUS_CONFIG[key]?.variant || "default";
};

/**
 * Get the hex color code for a given status.
 * Useful for charts and non-Badge UI elements.
 * @param {string} status - The status string.
 * @returns {string} - The hex color code.
 */
export const getStatusColor = (status) => {
  const key = status?.toLowerCase();
  return STATUS_CONFIG[key]?.color || COLORS.neutral;
};

/**
 * Get the human-readable label for a given status.
 * @param {string} status - The status string.
 * @returns {string} - The formatted label.
 */
export const formatStatus = (status) => {
  const key = status?.toLowerCase();
  return STATUS_CONFIG[key]?.label || status;
};

/**
 * Get the full configuration object for a status.
 * @param {string} status
 * @returns {object}
 */
export const getStatusConfig = (status) => {
  const key = status?.toLowerCase();
  return STATUS_CONFIG[key] || STATUS_CONFIG["default"];
};

/**
 * Get all available status keys for reference.
 * @returns {Array<string>} - List of all status keys.
 */
export const getAllStatusKeys = () => {
  return Object.keys(STATUS_CONFIG);
};
