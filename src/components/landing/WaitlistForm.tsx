import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CODE_TTL_MS,
  LOOKING_FOR,
  UNIVERSITIES,
  makeCode,
  saveConfirmed,
  waitlistSchema,
  type PendingCode,
  type WaitlistInput,
} from "@/lib/waitlist";

type Step = "form" | "verify" | "done";

export function WaitlistForm() {
  const [step, setStep] = useState<Step>("form");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [values, setValues] = useState({
    firstName: "",
    email: "",
    university: "",
    lookingFor: "",
  });
  const [pending, setPending] = useState<PendingCode | null>(null);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!pending) return;
    const tick = () => setSecondsLeft(Math.max(0, Math.round((pending.expiresAt - Date.now()) / 1000)));
    tick();
    timer.current = setInterval(tick, 1000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [pending]);

  function issueCode(email: string) {
    const next: PendingCode = { code: makeCode(), expiresAt: Date.now() + CODE_TTL_MS, email };
    setPending(next);
    setCode("");
    setCodeError("");
    // Demo delivery: the code is logged until email sending is connected.
    console.info(`[Leasy] verification code for ${email}: ${next.code}`);
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = waitlistSchema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setSubmitting(true);
    setTimeout(() => {
      issueCode(parsed.data.email);
      setSubmitting(false);
      setStep("verify");
    }, 500);
  }

  function handleVerify(event: React.FormEvent) {
    event.preventDefault();
    if (!pending) return;
    if (Date.now() > pending.expiresAt) {
      setCodeError("That code expired. Send a new one.");
      return;
    }
    if (code.trim() !== pending.code) {
      setCodeError("That code doesn't match. Check your email and try again.");
      return;
    }
    saveConfirmed(waitlistSchema.parse(values) as WaitlistInput);
    setStep("done");
  }

  if (step === "done") {
    return (
      <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-soft">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success/15 text-success">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-2xl">You're confirmed!</h3>
        <p className="mt-2 text-muted-foreground">
          You're on the list. We'll email you the moment Leasy launches at {values.university}.
        </p>
      </div>
    );
  }

  if (step === "verify") {
    return (
      <form onSubmit={handleVerify} className="rounded-3xl border border-border bg-card p-8 shadow-soft">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Mail className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-2xl">Check your email!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          We sent a 6-digit code to <span className="font-medium text-foreground">{values.email}</span>. It
          expires in 10 minutes.
        </p>
        <div className="mt-6 space-y-2">
          <Label htmlFor="code">Verification code</Label>
          <Input
            id="code"
            inputMode="numeric"
            maxLength={6}
            placeholder="123456"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            className="text-center text-lg tracking-[0.4em]"
          />
          {codeError ? <p className="text-sm text-destructive">{codeError}</p> : null}
          <p className="text-xs text-muted-foreground">
            {secondsLeft > 0
              ? `Code expires in ${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`
              : "Code expired."}
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="submit" size="lg" className="flex-1">
            Confirm my spot
          </Button>
          <Button type="button" variant="outline" size="lg" onClick={() => issueCode(values.email)}>
            Resend code
          </Button>
        </div>
        <button
          type="button"
          onClick={() => setStep("form")}
          className="mt-4 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Use a different email
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName">First name</Label>
          <Input
            id="firstName"
            value={values.firstName}
            maxLength={60}
            onChange={(e) => setValues((v) => ({ ...v, firstName: e.target.value }))}
            placeholder="Jordan"
          />
          {errors['firstName'] ? <p className="text-sm text-destructive">{errors['firstName']}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">School email</Label>
          <Input
            id="email"
            type="email"
            value={values.email}
            maxLength={255}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            placeholder="you@ucr.edu"
          />
          {errors['email'] ? <p className="text-sm text-destructive">{errors['email']}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="university">University</Label>
          <Select
            value={values.university}
            onValueChange={(university) => setValues((v) => ({ ...v, university }))}
          >
            <SelectTrigger id="university" className="w-full">
              <SelectValue placeholder="Select your university" />
            </SelectTrigger>
            <SelectContent>
              {UNIVERSITIES.map((u) => (
                <SelectItem key={u} value={u}>
                  {u}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors['university'] ? <p className="text-sm text-destructive">{errors['university']}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="lookingFor">What are you looking for?</Label>
          <Select
            value={values.lookingFor}
            onValueChange={(lookingFor) => setValues((v) => ({ ...v, lookingFor }))}
          >
            <SelectTrigger id="lookingFor" className="w-full">
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
              {LOOKING_FOR.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors['lookingFor'] ? <p className="text-sm text-destructive">{errors['lookingFor']}</p> : null}
        </div>
      </div>
      <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto" disabled={submitting}>
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        Sign up
      </Button>
    </form>
  );
}
