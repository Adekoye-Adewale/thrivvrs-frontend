import { z } from "zod";

export const footerNewsletterSchema = z.object({
    email: z.string().trim().email("Please enter a valid email address."),
});

export type FooterNewsletterValues = z.infer<typeof footerNewsletterSchema>;

export const newsletterSchema = z.object({
    firstName: z
        .string()
        .trim()
        .min(2, "First name must be at least 2 characters."),
    lastName: z
        .string()
        .trim()
        .min(2, "Last name must be at least 2 characters."),
    email: z.string().trim().email("Please enter a valid email address."),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const resourceUnlockSchema = z.object({
    firstName: z
        .string()
        .trim()
        .min(2, "First name must be at least 2 characters."),
    lastName: z
        .string()
        .trim()
        .min(2, "Last name must be at least 2 characters."),
    country: z.string().trim().optional(),
    email: z.string().trim().email("Please enter a valid email address."),
});

export type ResourceUnlockValues = z.infer<typeof resourceUnlockSchema>;

export const giftOfGrowthClaimSchema = z.object({
    fullName: z
        .string()
        .trim()
        .min(2, "Please enter your full name."),
    email: z.string().trim().email("Please enter a valid email address."),
    interest: z.string().optional(),
    consent: z.boolean().optional(),
    campaignCode: z.string().min(1),
});

export type GiftOfGrowthClaimValues = z.infer<typeof giftOfGrowthClaimSchema>;
