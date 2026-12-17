import { z } from "zod";
import type { Messages } from "@/lib/i18n/messages";

/** The texts of the visitor's language. The lengths are the ones the backend accepts. */
type Texts = Messages["forms"];

const text = (t: Texts, max: number) =>
  z
    .string()
    .trim()
    .min(2, { message: t.tooShort })
    .max(max, { message: t.tooLong.replace("{max}", String(max)) });

const email = (t: Texts) =>
  z
    .string()
    .trim()
    .email({ message: t.email })
    .max(120, { message: t.tooLong.replace("{max}", "120") });

export const corporateFormSchema = (t: Texts) =>
  z.object({
    name: text(t, 80),
    company: text(t, 120),
    phone: z.string().trim().regex(/^\+?[\d\s()-]{7,30}$/, { message: t.phone }),
    email: email(t),
    employees: z.string().min(1, { message: t.choose }),
    // Sent in one message of at most 2000 characters, together with the company, phone and size.
    notes: z.string().trim().max(1700, { message: t.tooLong.replace("{max}", "1700") }),
  });

export const partnerFormSchema = (t: Texts) =>
  z.object({
    gymName: text(t, 120),
    contactName: text(t, 80),
    phone: z.string().min(7, { message: t.phone }),
    email: email(t).or(z.literal("")),
    activity: z.string().min(1, { message: t.choose }),
  });

export const contactFormSchema = (t: Texts) =>
  z.object({
    name: text(t, 80),
    email: email(t),
    topic: z.string().min(1, { message: t.choose }),
    message: text(t, 2000),
  });

export const feedbackSchema = (t: Texts) =>
  z.object({
    fullname: text(t, 50),
    email: email(t),
    type: z.string({ message: t.choose }).min(1, { message: t.choose }),
    message: text(t, 500),
  });

export const LoginSchema = z.object({
  email: z.email({ message: "Düzgün email ünvanı daxil edin" }),
  password: z.string({ message: "Şifrə tələb olunur" }),
});

export const ForgetPassSchema = z.object({
  email: z.email({ message: "Düzgün email ünvanı daxil edin" }),
});

export const ResetPassSchema = z
  .object({
    email: z.email({ message: "Düzgün email ünvanı daxil edin" }),
    password: z
      .string()
      .min(8, { message: "Şifrə ən azı 8 simvol olmalıdır" })
      .max(20, { message: "Şifrə ən çox 20 simvol olmalıdır" })
      .regex(/[A-Z]/, { message: "Şifrə ən azı 1 böyük hərf olmalıdır" })
      .regex(/[0-9]/, { message: "Şifrə ən azı 1 rəqəm olmalıdır" }),
    passwordRepeat: z.string(),
  })
  .refine((data) => data.password === data.passwordRepeat, {
    message: "Şifrələr eyni deyil",
    path: ["passwordRepeat"],
  });

export const SignupSchema = z
  .object({
    name: z
      .string()
      .min(2, { message: "Ad ən azı 2 simvol olmalıdır" })
      .max(50, { message: "Ad ən çox 50 simvol olmalıdır" })
      .regex(/^[a-zA-ZəğüşıöçƏĞÜŞİÖÇ\s]+$/, {
        message: "Ad yalnız hərflərdən ibarət olmalıdır",
      }),
    surname: z
      .string()
      .min(2, { message: "Soyad ən azı 2 simvol olmalıdır" })
      .max(50, { message: "Soyad ən çox 50 simvol olmalıdır" })
      .regex(/^[a-zA-ZəğüşıöçƏĞÜŞİÖÇ\s]+$/, {
        message: "Soyad yalnız hərflərdən ibarət olmalıdır",
      }),
    email: z.string().email({ message: "Düzgün email ünvanı daxil edin" }),
    password: z
      .string()
      .min(8, { message: "Şifrə ən azı 8 simvol olmalıdır" })
      .max(20, { message: "Şifrə ən çox 20 simvol olmalıdır" })
      .regex(/[A-Z]/, { message: "Şifrə ən azı 1 böyük hərf olmalıdır" })
      .regex(/[0-9]/, { message: "Şifrə ən azı 1 rəqəm olmalıdır" }),
    passwordRepeat: z.string(),
  })
  .refine((data) => data.password === data.passwordRepeat, {
    message: "Şifrələr eyni deyil",
    path: ["passwordRepeat"],
  });
