// Utility functions for property management

export const getDocumentVerificationStatus = (status) => {
  switch (status) {
    case "verified":
      return {
        text: "Verified",
        variant: "success",
        icon: "✅",
      };
    case "pending":
      return {
        text: "Pending",
        variant: "warning",
        icon: "⏳",
      };
    case "rejected":
      return {
        text: "Rejected",
        variant: "destructive",
        icon: "❌",
      };
    default:
      return {
        text: "Unknown",
        variant: "secondary",
        icon: "❓",
      };
  }
};

export const getSurveyStatus = (status) => {
  switch (status) {
    case "completed":
      return {
        text: "Completed",
        variant: "success",
        icon: "✅",
      };
    case "scheduled":
      return {
        text: "Scheduled",
        variant: "info",
        icon: "📅",
      };
    case "pending":
      return {
        text: "Pending",
        variant: "warning",
        icon: "⏳",
      };
    default:
      return {
        text: "Not Required",
        variant: "secondary",
        icon: "➖",
      };
  }
};

export const getPropertyStatus = (status) => {
  switch (status) {
    case "active":
      return {
        text: "Active",
        variant: "success",
      };
    case "pending":
      return {
        text: "Pending",
        variant: "warning",
      };
    case "sold":
      return {
        text: "Sold",
        variant: "info",
      };
    case "delisted":
      return {
        text: "Delisted",
        variant: "secondary",
      };
    default:
      return {
        text: "Draft",
        variant: "default",
      };
  }
};
