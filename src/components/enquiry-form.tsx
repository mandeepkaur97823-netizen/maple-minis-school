import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createEnquiryWhatsAppUrl, programs } from "@/lib/school";

export function EnquiryForm() {
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const details = {
      parentName: String(formData.get("parentName") ?? "").trim(),
      phoneNumber: String(formData.get("phoneNumber") ?? "").trim(),
      childName: String(formData.get("childName") ?? "").trim(),
      program: String(formData.get("program") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    setWhatsappLink(createEnquiryWhatsAppUrl(details));
  }

  return (
    <form id="enquiry-form" className="enquiry-form" onSubmit={handleSubmit}>
      <h2>Send an enquiry</h2>
      <p>Share a few details, then review and send your message in WhatsApp.</p>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="parentName">Parent name</label>
          <Input id="parentName" name="parentName" autoComplete="name" required />
        </div>
        <div className="form-field">
          <label htmlFor="phoneNumber">Phone number</label>
          <Input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            pattern="[0-9+() -]{7,20}"
            title="Enter a valid phone number."
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="childName">Child’s name</label>
          <Input id="childName" name="childName" required />
        </div>
        <div className="form-field">
          <label htmlFor="program">Program interested in</label>
          <select className="form-select" id="program" name="program" defaultValue="" required>
            <option value="" disabled>Select a program</option>
            {programs.map((program) => (
              <option value={program.name} key={program.slug}>{program.name}</option>
            ))}
          </select>
        </div>
        <div className="form-field form-field-full">
          <label htmlFor="message">Message</label>
          <Textarea id="message" name="message" rows={4} placeholder="What would you like to know?" />
        </div>
        <div className="form-field form-field-full">
          <Button type="submit" className="cta-button">
            Submit enquiry <ArrowUpRight aria-hidden="true" />
          </Button>
        </div>
      </div>
      <p className="form-helper">
        This website does not send or store enquiries. Your details are only placed in a WhatsApp
        message when you choose to open it.
      </p>
      {whatsappLink ? (
        <div className="form-status" role="status">
          Your enquiry has not been sent yet. Open WhatsApp to review the message and press Send.
          <div>
            <Button asChild size="sm" className="mt-3">
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                Open WhatsApp <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      ) : null}
    </form>
  );
}