import { trackFormSubmission } from "@/lib/analytics/ga4";
import { executeRecaptcha } from "./recaptchaClient";

export type FormSubmissionPayload =
    | {
          formType: "footer-newsletter";
          email: string;
      }
    | {
          formType: "newsletter";
          firstName: string;
          lastName: string;
          email: string;
      }
    | {
          formType: "resource-unlock";
          firstName: string;
          lastName: string;
          country?: string;
          email: string;
          resourceTitle?: string;
          downloadUrl?: string;
      }
    | {
          formType: "gift-of-growth";
          fullName: string;
          email: string;
          interest?: string;
          consent?: boolean;
          campaignCode: string;
      };

export async function submitFormRequest(
    payload: FormSubmissionPayload
): Promise<{ ok: boolean; message: string }> {
    const actionName = payload.formType.replace(/-/g, "_");
    const recaptchaToken = await executeRecaptcha(actionName);

    const response = await fetch("/api/forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            ...payload,
            recaptchaToken,
        }),
    });

    const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
    };

    if (!response.ok || !data.ok) {
        return {
            ok: false,
            message:
                data.message ||
                "Something went wrong while submitting. Please try again.",
        };
    }

    trackFormSubmission(
        payload.formType,
        payload.formType === "resource-unlock"
            ? payload.resourceTitle
            : undefined
    );

    return {
        ok: true,
        message: data.message || "Submitted successfully.",
    };
}
