import type { BusinessData } from "./BusinessDataStep";
import type { LocationData } from "./LocationStep";
import type { ReviewData } from "./ReviewStep";
import type { SplashSelection } from "@/Shared/components/Splash/SplashConfigurator";
import { cleaners } from "@/Shared/ui/forms/helpers/masks";

const orNull = (s: string) => s.trim() || null;

/** Splash elegido. Las imágenes viajan como archivo; la foto del negocio se marca con usesBusinessPhoto */
function splashPayload(splash: SplashSelection | null | undefined) {
  if (!splash) return null;

  const imageFiles = splash.images
    .map((img) => img.file)
    .filter((file): file is File => file !== null);

  // Una imagen sin archivo propio es la foto del paso de Identificação
  const usesBusinessPhoto = [splash.image, ...splash.images].some(
    (img) => !!img && img.file === null,
  );

  return {
    variant: splash.variant,
    colors: { ...splash.colors },
    title: splash.title.trim(),
    subtitle: orNull(splash.subtitle),
    tagline: orNull(splash.tagline),
    logo: splash.logo?.file ?? null,
    image: splash.image?.file ?? null,
    images: imageFiles,
    usesBusinessPhoto,
  };
}

export function toPayload(data: Record<string, unknown>) {
  const business = data.business as BusinessData;
  const location = data.location as LocationData;
  const review = data.review as ReviewData;
  const splash = data.splash as SplashSelection | null | undefined;

  const docDigits = business.cnpjCpf.replace(/\D/g, "");
  const cleanDocument = docDigits.length === 11
    ? cleaners.cpf(business.cnpjCpf) // limpia a 11 dígitos
    : cleaners.cnpj(business.cnpjCpf); // limpia a 14 dígitos

  return {
    business: {
      name: business.name.trim(),
      category: business.category,
      document: orNull(cleanDocument),
      logo: business.logoFile ?? null,
      photo: business.photoFile ?? null,
    },
    location: {
      cep: orNull(cleaners.cep(location.cep)),
      street: location.street.trim(),
      number: orNull(location.number),
      complement: orNull(location.complement),
      neighborhood: orNull(location.neighborhood),
      city: location.city.trim(),
      state: location.state.toUpperCase(),
      latitude: Number(location.latitude.replace(",", ".")),
      longitude: Number(location.longitude.replace(",", ".")),
    },
    splash: splashPayload(splash),
    referralCode: orNull(review?.referralCode ?? ""),
  };
}

/** Aplana objetos anidados a claves tipo business[name]; omite null y undefined */
function appendFields(form: FormData, key: string, value: unknown) {
  if (value === null || value === undefined) return;
  if (value instanceof File) {
    form.append(key, value);
    return;
  }
  // Laravel valida booleanos como 1 o 0, no como "true" o "false"
  if (typeof value === "boolean") {
    form.append(key, value ? "1" : "0");
    return;
  }
  if (typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      appendFields(form, `${key}[${k}]`, v);
    }
    return;
  }
  form.append(key, String(value));
}

/** Convierte el payload en FormData (necesario para enviar la foto al backend) */
export function toFormData(payload: Record<string, unknown>): FormData {
  const form = new FormData();
  for (const [k, v] of Object.entries(payload)) {
    appendFields(form, k, v);
  }
  return form;
}
