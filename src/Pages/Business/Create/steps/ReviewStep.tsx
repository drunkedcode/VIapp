import { useEffect, useState } from "react";
import TextField from "@/Shared/ui/forms/TextField";
import StepCard from "@/Shared/components/wizards/StepCard";
import type { StepProps } from "@/Shared/components/wizards/BaseWizard";
import type { BusinessData } from "./BusinessDataStep";
import type { LocationData } from "./LocationStep";
import { masks } from "@/Shared/ui/forms/helpers/masks";
import { getSplash } from "@/Shared/components/Splash/splashRegistry";
import {
  selectionToProps,
  type SplashSelection,
} from "@/Shared/components/Splash/SplashConfigurator";

export interface ReviewData {
  referralCode: string;
}

type Errors = Partial<Record<keyof ReviewData, string>>;

export function validateReview(v: ReviewData): Errors {
  const errors: Errors = {};
  if (v.referralCode && !/^[A-Za-z0-9-]{3,20}$/.test(v.referralCode)) {
    errors.referralCode = "3 a 20 caracteres: letras, números y guiones";
  }
  return errors;
}

function Section({
  title,
  rows,
  imageUrl,
  logoUrl,
}: {
  title: string;
  rows: [string, string | undefined][];
  /** Imagen opcional que se muestra bajo el título */
  imageUrl?: string | null;
  /** Logo opcional en círculo, junto al título */
  logoUrl?: string | null;
}) {
  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--border-light)] p-4">
      <div className="mb-2 flex items-center gap-3">
        {logoUrl && (
          <img
            src={logoUrl}
            alt=""
            className="h-12 w-12 shrink-0 rounded-full border border-[var(--border-light)] object-cover"
          />
        )}
        <h3 className="text-sm font-bold text-[var(--brand-primary)]">{title}</h3>
      </div>
      {imageUrl && (
        <img
          src={imageUrl}
          alt=""
          className="mb-3 aspect-video w-full rounded-[var(--radius-md)] object-cover"
        />
      )}
      <dl className="grid gap-1 text-sm">
        {rows.map(([label, val]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-[var(--text-muted)]">{label}</dt>
            <dd className="text-right text-[var(--text-dark)]">{val || "—"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const PREVIEW_SCALE = 0.3;
const PREVIEW_WIDTH = 390;

/** Referencia del splash elegido: miniatura real a escala y sus datos principales */
function SplashReference({ splash }: { splash: SplashSelection }) {
  const entry = getSplash(splash.variant);
  if (!entry) return null;

  const Splash = entry.component;
  const swatches = [
    splash.colors.backgroundColor,
    splash.colors.accentColor,
    splash.colors.textColor,
  ];

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--border-light)] p-4">
      <h3 className="mb-3 text-sm font-bold text-[var(--brand-primary)]">Splash</h3>

      <div className="flex gap-4">
        {/* Miniatura: el splash real dibujado a escala, sin interacción */}
        <div
          className="shrink-0 overflow-hidden rounded-xl border border-[var(--border-light)] bg-black"
          style={{
            width: PREVIEW_WIDTH * PREVIEW_SCALE,
            height: `calc(100dvh * ${PREVIEW_SCALE})`,
          }}
        >
          <div
            aria-hidden="true"
            style={{
              width: PREVIEW_WIDTH,
              height: "100dvh",
              transform: `scale(${PREVIEW_SCALE})`,
              transformOrigin: "top left",
              pointerEvents: "none",
            }}
          >
            <Splash {...selectionToProps(splash)} />
          </div>
        </div>

        <dl className="grid min-w-0 flex-1 content-start gap-3 text-sm">
          <div>
            <dt className="text-[var(--text-muted)]">Modelo</dt>
            <dd className="font-semibold text-[var(--text-dark)]">{entry.label}</dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)]">Nome no splash</dt>
            <dd className="truncate text-[var(--text-dark)]">{splash.title}</dd>
          </div>
          <div>
            <dt className="mb-1 text-[var(--text-muted)]">Cores</dt>
            <dd className="flex gap-1.5">
              {swatches.map((color) => (
                <span
                  key={color}
                  className="h-5 w-5 rounded-full border border-black/10"
                  style={{ background: color }}
                />
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export default function ReviewStep({
  value,
  onChange,
  attempt,
  data,
}: StepProps<ReviewData>) {
  const [values, setValues] = useState<ReviewData>(
    value ?? { referralCode: "" },
  );

  const business = data.business as BusinessData | undefined;
  const location = data.location as LocationData | undefined;
  const splash = data.splash as SplashSelection | null | undefined;
  const errors = validateReview(values);

  useEffect(() => {
    onChange(values, Object.keys(validateReview(values)).length === 0);
  }, [values, onChange]);

  // Dirección formateada
  const fullAddress = [
    location?.street,
    location?.number,
    location?.complement,
  ]
    .filter(Boolean)
    .join(", ");

  // Formato dinámico CPF/CNPJ
  const formatDocument = (doc: string | undefined) => {
    if (!doc) return undefined;
    const digits = doc.replace(/\D/g, "");
    return digits.length === 11 ? masks.cpf(doc) : masks.cnpj(doc);
  };

  return (
    <StepCard
      title="Revisão"
      description="Confirme os dados antes de registrar seu negócio."
    >
      <div className="grid gap-4">
        {/* Datos del Negocio */}
        <Section
          title="Dados do Negócio"
          logoUrl={business?.logoUrl}
          imageUrl={business?.photoUrl}
          rows={[
            ["Nome", business?.name],
            ["Categoria", business?.category],
            ["CNPJ / CPF", formatDocument(business?.cnpjCpf)],
          ]}
        />

        {/* Splash elegido (referencia) */}
        {splash && <SplashReference splash={splash} />}

        {/* Ubicación */}
        <Section
          title="Ubicación"
          rows={[
            ["Endereço", fullAddress],
            ["Bairro", location?.neighborhood],
            ["Cidade / Estado", `${location?.city ?? ""} / ${location?.state ?? ""}`],
            ["CEP", location?.cep ? masks.cep(location.cep) : undefined],
            [
              "Coordenadas",
              location?.latitude && location?.longitude
                ? `${location.latitude}, ${location.longitude}`
                : undefined,
            ],
          ]}
        />

        {/* Código de referido */}
        <div className="mt-2">
          <TextField
            label="Código de promotor (opcional)"
            value={values.referralCode}
            onChange={(referralCode: string) => setValues({ referralCode })}
            error={attempt > 0 ? errors.referralCode : undefined}
            placeholder="Ex: ABC-123"
          />
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Se recebeu un código de divulgador, ingrésalo aquí.
          </p>
        </div>
      </div>
    </StepCard>
  );
}
