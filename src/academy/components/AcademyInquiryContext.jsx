import { useCallback, useMemo, useState } from "react";
import AcademyInquiryContext from "./AcademyInquiryContext.js";

export function AcademyInquiryProvider({ children }) {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const openInquiry = useCallback(() => setIsInquiryOpen(true), []);
  const closeInquiry = useCallback(() => setIsInquiryOpen(false), []);

  const value = useMemo(() => ({
    isInquiryOpen,
    openInquiry,
    closeInquiry,
  }), [isInquiryOpen, openInquiry, closeInquiry]);

  return (
    <AcademyInquiryContext.Provider value={value}>
      {children}
    </AcademyInquiryContext.Provider>
  );
}

