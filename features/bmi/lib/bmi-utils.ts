export type Gender = "male" | "female";

export type BmiCategory = "underweight" | "normal" | "overweight" | "obesity";
export type Limits = { min: number; max: number; unit?: string };

// The backend accepts requests within the same limits.
export const HEIGHT: Limits = { min: 80, max: 250, unit: "cm" };
export const WEIGHT: Limits = { min: 25, max: 300, unit: "kg" };
export const AGE: Limits = { min: 10, max: 100 };

export const isWithin = (value: string, { min, max }: Limits) => Number(value) >= min && Number(value) <= max;

/** Rounded to one decimal, so the category always matches the number on screen. */
export const calculateBmi = (height: string, weight: string) =>
  isWithin(height, HEIGHT) && isWithin(weight, WEIGHT)
    ? Math.round((Number(weight) / (Number(height) / 100) ** 2) * 10) / 10
    : null;

/** Mifflin-St Jeor formula for adults, rounded to 10 because it is an estimate. */
export const restingCalories = ({
  height,
  weight,
  age,
  gender,
}: {
  height: string;
  weight: string;
  age: string;
  gender: Gender | null;
}) =>
  gender && isWithin(height, HEIGHT) && isWithin(weight, WEIGHT) && isWithin(age, AGE)
    ? Math.round((10 * Number(weight) + 6.25 * Number(height) - 5 * Number(age) + (gender === "male" ? 5 : -161)) / 10) * 10
    : null;

export const normalizeDecimalInput = (value: string) =>
  value.replace(/[^\d.,]/g, "").replace(",", ".");

export const normalizeAgeInput = (value: string) =>
  value.replace(/\D/g, "").slice(0, 3);

export const PHONE_COUNTRY_CODE = "994";
export const PHONE_PREFIX = `+${PHONE_COUNTRY_CODE}`;

export const normalizePhoneInput = (value: string) => {
  const digits = value.replace(/\D/g, "");
  const local = digits.startsWith(PHONE_COUNTRY_CODE)
    ? digits.slice(PHONE_COUNTRY_CODE.length)
    : digits;
  // People often type the local form, 050…
  return local.replace(/^0+/, "").slice(0, 9);
};

const AZ_MOBILE = /^(10|50|51|55|60|70|77|99)\d{7}$/;

export const isValidPhone = (value: string) =>
  AZ_MOBILE.test(normalizePhoneInput(value));

export const formatFullPhone = (value: string) =>
  `${PHONE_PREFIX}${normalizePhoneInput(value)}`;

export const isValidOptionalEmail = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
};
