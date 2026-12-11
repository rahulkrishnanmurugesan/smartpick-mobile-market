import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please write a message").max(1000),
});

type ContactInput = z.infer<typeof contactSchema>;
const empty: ContactInput = { name: "", email: "", message: "" };

// Saves one row in public.contact_messages (visitors may only insert; they cannot read messages back).
async function sendMessage(input: ContactInput) {
  const { error } = await supabase.from("contact_messages").insert(input);
  if (error) throw new Error(error.message);
}

export function ContactSection() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});

  const mutation = useMutation({
    mutationFn: sendMessage,
    onSuccess: () => {
      setValues(empty);
      toast.success("Thanks! Your message has been sent.");
    },
    onError: () => toast.error("Your message could not be sent. Please try again."),
  });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    // Ignore extra clicks while a message is already being sent.
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<keyof ContactInput, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field === "name" || field === "email" || field === "message") next[field] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  const set = (field: keyof ContactInput) => (value: string) =>
    setValues((prev) => ({ ...prev, [field]: value }));

  return (
    <section id="contact" className="bg-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
        <div className="min-w-0">
          <h2 className="text-3xl font-extrabold tracking-tight">Contact us</h2>
          <p className="mt-3 max-w-md text-muted-foreground">
            Have a question about a phone? Send us a message and tell us what you're looking for.
          </p>
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-elegant">
          <div className="space-y-1.5">
            <Label htmlFor="contact-name">Name</Label>
            <Input id="contact-name" value={values.name} maxLength={100} onChange={(e) => set("name")(e.target.value)} aria-invalid={Boolean(errors.name)} />
            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="contact-email">Email</Label>
            <Input id="contact-email" type="email" value={values.email} maxLength={255} onChange={(e) => set("email")(e.target.value)} aria-invalid={Boolean(errors.email)} />
            {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea id="contact-message" rows={4} value={values.message} maxLength={1000} onChange={(e) => set("message")(e.target.value)} aria-invalid={Boolean(errors.message)} />
            {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
          </div>
          <Button type="submit" className="w-full rounded-full" disabled={mutation.isPending}>
            {mutation.isPending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
            {mutation.isPending ? "Sending…" : "Send message"}
          </Button>
        </form>
      </div>
    </section>
  );
}
