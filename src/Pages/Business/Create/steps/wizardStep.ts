import type { StepItem } from "@/Shared/components/wizards/BaseWizard";
import BusinessDataStep from "./BusinessDataStep";
import LocationStep from "./LocationStep";
import SplashStep from "./SplashStep";
import ReviewStep from "./ReviewStep";

export const businessCreateSteps: StepItem[] = [
  { key: "splash", label: "Splash", component: SplashStep, hideFooterNav: true },
  { key: "business", label: "Identificação", component: BusinessDataStep },
  { key: "location", label: "Ubicación", component: LocationStep },
  {
    key: "review",
    label: "Revisión",
    component: ReviewStep,
    finishLabel: "Registrar negocio",
  },
];
