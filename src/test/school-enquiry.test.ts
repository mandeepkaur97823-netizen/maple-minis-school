import { describe, expect, it } from "vitest";

import { createEnquiryWhatsAppUrl, operatingHours, school } from "@/lib/school";

describe("Maple Minis contact details", () => {
  it("keeps the supplied phone and WhatsApp numbers", () => {
    expect(school.phoneDisplay).toBe("086997 99570");
    expect(school.whatsappNumber).toBe("918699799570");
  });

  it("keeps Monday and Sunday hours as supplied", () => {
    expect(operatingHours[0]?.display).toBe("8:30 AM – 2:00 PM");
    expect(operatingHours[6]?.display).toBe("Closed");
  });

  it("builds a WhatsApp draft with enquiry details without claiming it was sent", () => {
    const url = new URL(createEnquiryWhatsAppUrl({
      parentName: "Mandeep Kaur",
      phoneNumber: "9876543210",
      childName: "Aarav",
      program: "Nursery",
      message: "Please share the admission details.",
    }));

    expect(url.host).toBe("wa.me");
    expect(url.pathname).toBe("/918699799570");
    expect(url.searchParams.get("text")).toContain("Program interested in: Nursery");
    expect(url.searchParams.get("text")).toContain("Parent name: Mandeep Kaur");
  });
});