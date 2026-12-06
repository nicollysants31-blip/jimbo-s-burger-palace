import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { LOCATIONS } from "@/data/jimbos";
import { contactInquiryInputSchema } from "@/lib/order-pricing";
import { createDemoInquiry } from "@/lib/demo-confirmations";
import type { InquiryConfirmation } from "@/functions/ordering.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export type InquiryType = "General" | "Catering" | "Feedback";

interface ContactInquiryFormProps {
  defaultInquiryType?: InquiryType;
  defaultLocationId?: string;
}

export function ContactInquiryForm({
  defaultInquiryType = "General",
  defaultLocationId = "willis-bronx",
}: ContactInquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [locationId, setLocationId] = useState(
    LOCATIONS.some((l) => l.id === defaultLocationId) ? defaultLocationId : "willis-bronx",
  );
  const [inquiryType, setInquiryType] = useState<InquiryType>(defaultInquiryType);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<InquiryConfirmation | null>(null);


  useEffect(() => {
    setInquiryType(defaultInquiryType);
  }, [defaultInquiryType]);

  useEffect(() => {
    if (LOCATIONS.some((l) => l.id === defaultLocationId)) {
      setLocationId(defaultLocationId);
    }
  }, [defaultLocationId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = contactInquiryInputSchema.safeParse({
      name,
      email,
      phone,
      locationId,
      inquiryType,
      message,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please review the fields above.");
      return;
    }

    setSubmitting(true);
    try {
      const result = createDemoInquiry(parsed.data);
      setConfirmation(result);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="diner-card p-8 text-center space-y-4">
        <CheckCircle2 className="mx-auto h-12 w-12 text-success" />
        <h3 className="font-display text-3xl font-bold uppercase text-foreground">
          Demo Message Received
        </h3>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
          Thanks, <strong className="text-foreground">{confirmation.name}</strong>! Your{" "}
          <strong className="text-foreground">{confirmation.inquiryType}</strong> inquiry for{" "}
          <strong className="text-foreground">{confirmation.locationName}</strong> has been previewed.
        </p>
        <p className="text-sm text-muted-foreground">
          Demo only — in the live site, this message would go to the store manager.
        </p>
        <Button type="button" variant="outline" onClick={() => setConfirmation(null)}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="diner-card space-y-5 p-6 sm:p-8" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-name">Your Name *</Label>
          <Input
            id="contact-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Devon Brooks"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-email">Email Address *</Label>
          <Input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="devon@example.com"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label htmlFor="contact-phone">Phone Number</Label>
          <Input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Your phone number"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-location">Location *</Label>
          <select
            id="contact-location"
            value={locationId}
            onChange={(e) => setLocationId(e.target.value)}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.shortName}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-type">Inquiry Type *</Label>
          <select
            id="contact-type"
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value as InquiryType)}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
          >
            <option value="General">General</option>
            <option value="Catering">Catering</option>
            <option value="Feedback">Feedback</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-message">Message *</Label>
        <Textarea
          id="contact-message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            inquiryType === "Catering"
              ? "Tell us your event date, headcount, and preferred burger or breakfast trays..."
              : "How can our Harlem or Bronx team help you today?"
          }
          rows={4}
          maxLength={1500}
        />
      </div>

      {error && (
        <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full gap-2 sm:w-auto" disabled={submitting}>
        <Send className="h-4 w-4" />
        {submitting ? "Sending Inquiry..." : "Send Inquiry"}
      </Button>
    </form>
  );
}