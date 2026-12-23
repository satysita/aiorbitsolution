import { useContext } from "react";
import AcademyInquiryContext from "./AcademyInquiryContext.js";

export function useAcademyInquiry() {
  const context = useContext(AcademyInquiryContext);
  if (!context) {
    throw new Error("useAcademyInquiry must be used inside AcademyInquiryProvider");
  }
  return context;
}
