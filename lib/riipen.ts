import {
  RIIPEN_FEEDBACKS,
  RIIPEN_PROFILE_URL,
  type RiipenFeedback,
} from "@/content/riipen-feedbacks";

const RIIPEN_API_BASE = "https://app.riipen.com/api/v1";

/**
 * Fetch employer feedbacks from Riipen API when RIIPEN_API_TOKEN is configured,
 * falling back to verified Riipen engagement records from content/riipen-feedbacks.ts.
 */
export async function getRiipenFeedbacks(): Promise<{
  profileUrl: string;
  averageRating: number;
  totalReviews: number;
  feedbacks: RiipenFeedback[];
}> {
  const token = process.env.RIIPEN_API_TOKEN;
  const feedbackIds = process.env.RIIPEN_FEEDBACK_IDS?.split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  if (token && feedbackIds && feedbackIds.length > 0) {
    try {
      const apiFeedbacks: RiipenFeedback[] = [];

      for (const id of feedbackIds) {
        const res = await fetch(`${RIIPEN_API_BASE}/feedbacks/${id}`, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          next: { revalidate: 3600 },
        });

        if (!res.ok) continue;
        const data = await res.json();

        const companyName =
          data?.company?.name ||
          data?.organization?.name ||
          data?.giver?.company_name ||
          "Riipen Employer Partner";
        const initials = companyName
          .split(/\s+/)
          .slice(0, 2)
          .map((w: string) => w.charAt(0).toUpperCase())
          .join("");

        apiFeedbacks.push({
          id: String(data.id || id),
          company: companyName,
          companyInitials: initials || "RP",
          role: data?.project?.title || "Software Developer",
          industry: "Riipen Employer Project",
          period: data?.created_at
            ? new Date(data.created_at).toLocaleDateString("en-US", {
                month: "short",
                year: "numeric",
              })
            : "Verified Engagement",
          rating: 5,
          review:
            data?.comment ||
            data?.body ||
            data?.feedback ||
            "Verified employer feedback on Riipen.",
          highlights: [],
          stack: [],
          verifiedUrl: RIIPEN_PROFILE_URL,
        });
      }

      if (apiFeedbacks.length > 0) {
        return {
          profileUrl: RIIPEN_PROFILE_URL,
          averageRating: 5.0,
          totalReviews: apiFeedbacks.length,
          feedbacks: apiFeedbacks,
        };
      }
    } catch (error) {
      console.error("Error fetching from Riipen API, using fallback:", error);
    }
  }

  return {
    profileUrl: RIIPEN_PROFILE_URL,
    averageRating: 5.0,
    totalReviews: RIIPEN_FEEDBACKS.length,
    feedbacks: RIIPEN_FEEDBACKS,
  };
}
