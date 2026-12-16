import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Building2,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Mail,
  UserRound,
} from "lucide-react";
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
  LOOKING_FOR_BY_ROLE,
  ROLE_LABELS,
  ROLES,
  unlockPreview,
  waitlistSchema,
  type Role,
  type WaitlistInput,
} from "@/lib/waitlist";
import { cn } from "@/lib/utils";
import { SchoolPicker } from "./SchoolPicker";

const ROLE_ICONS = {
  student: GraduationCap,
  landlord: Building2,
  other: UserRound,
} as const;
import {
  requestWaitlistCodeFn,
  getTurnstileSiteKeyFn,
  verifyWaitlistCodeFn,
} from "@/lib/waitlist.functions";
import { Turnstile } from "./Turnstile";

type Step = "form" | "verify" | "done";

export function WaitlistForm() {
  const [step, setStep] = useState<Step>("form");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [values, setValues] = useState({
    role: "" as Role | "",
    firstName: "",
    email: "",
    schools: [] as string[],
    lookingFor: "",
  });
  const [pending, setPending] = useState<{
    email: string;
    expiresAt: number;
  } | null>(null);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState("");
  const [formError, setFormError] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  // Bot check: undefined while loading, null when it isn't set up yet.
  const [siteKey, setSiteKey] = useState<string | null | undefined>(undefined);
  const [turnstileToken, setTurnstileToken] = useState("");
  // Bumped after each use, because a Turnstile token works only once.
  const [turnstileRound, setTurnstileRound] = useState(0);

  useEffect(() => {
    getTurnstileSiteKeyFn()
      .then((r) => setSiteKey(r.siteKey))
      .catch(() => setSiteKey(null));
  }, []);

  const botCheck = siteKey ? (
    <Turnstile
      key={`${step}-${turnstileRound}`}
      siteKey={siteKey}
      onToken={setTurnstileToken}
    />
  ) : null;

  // Returns an error message when the bot check hasn't finished yet.
  function botCheckPending(): string | null {
    if (siteKey === undefined) return "One moment, still loading. Try again.";
    if (siteKey && !turnstileToken)
      return "One moment while we check you're not a bot, then try again.";
    return null;
  }

  useEffect(() => {
    if (step === "done") unlockPreview();
  }, [step]);

  useEffect(() => {
    if (!pending) return;
    const tick = () =>
      setSecondsLeft(
        Math.max(0, Math.round((pending.expiresAt - Date.now()) / 1000)),
      );
    tick();
    timer.current = setInterval(tick, 1000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [pending]);

  // Saves the signup and emails a code. Returns an error message, or null on success.
  async function sendCode(input: WaitlistInput): Promise<string | null> {
    try {
      const token = turnstileToken;
      setTurnstileToken("");
      setTurnstileRound((n) => n + 1);
      const result = await requestWaitlistCodeFn({
        data: { ...input, turnstileToken: token || undefined },
      });
      if (!result.ok) return result.error;
      if (result.alreadyConfirmed) {
        setStep("done");
        return null;
      }
      setPending({ email: input.email, expiresAt: result.expiresAt });
      setCode("");
      setCodeError("");
      setStep("verify");
      return null;
    } catch {
      return "We couldn't send your code right now. Please try again in a few minutes.";
    }
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = waitlistSchema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues)
        next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    const waiting = botCheckPending();
    if (waiting) {
      setFormError(waiting);
      return;
    }
    setFormError("");
    setSubmitting(true);
    const error = await sendCode(parsed.data);
    setSubmitting(false);
    if (error) setFormError(error);
  }

  async function handleResend() {
    const parsed = waitlistSchema.safeParse(values);
    if (!parsed.success) {
      setStep("form");
      return;
    }
    const waiting = botCheckPending();
    if (waiting) {
      setCodeError(waiting);
      return;
    }
    setResending(true);
    const error = await sendCode(parsed.data);
    setResending(false);
    setCodeError(error ?? "");
  }

  async function handleVerify(event: React.FormEvent) {
    event.preventDefault();
    if (!pending) return;
    if (Date.now() > pending.expiresAt) {
      setCodeError("That code expired. Send a new one.");
      return;
    }
    if (!/^\d{6}$/.test(code.trim())) {
      setCodeError("Enter the 6-digit code from your email.");
      return;
    }
    setVerifying(true);
    try {
      const result = await verifyWaitlistCodeFn({
        data: { email: pending.email, code: code.trim() },
      });
      if (result.ok) setStep("done");
      else setCodeError(result.error);
    } catch {
      setCodeError("Something went wrong. Please try again.");
    } finally {
      setVerifying(false);
    }
  }

  if (step === "done") {
    return (
      <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-soft">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success/15 text-success">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-2xl">You're confirmed!</h3>
        <p className="mt-2 text-muted-foreground">
          {values.role === "student"
            ? `You're on the list. We'll email you the moment Leasy launches at ${values.schools[0]}.`
            : "You're on the list. We'll email you the moment Leasy launches near you."}
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link to="/browse">Preview the app</Link>
        </Button>
      </div>
    );
  }

  if (step === "verify") {
    return (
      <form
        onSubmit={handleVerify}
        className="rounded-3xl border border-border bg-card p-8 shadow-soft"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Mail className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-2xl">Check your email!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          We sent a 6-digit code to{" "}
          <span className="font-medium text-foreground">{values.email}</span>.
          It expires in 10 minutes.
        </p>
        <div className="mt-6 space-y-2">
          <Label htmlFor="code">Verification code</Label>
          <Input
            id="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            aria-invalid={!!codeError}
            aria-describedby={codeError ? "code-error" : undefined}
            maxLength={6}
            placeholder="123456"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            className="text-center text-lg tracking-[0.4em]"
          />
          {codeError ? (
            <p
              id="code-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {codeError}
            </p>
          ) : null}
          <p className="text-xs text-muted-foreground">
            {secondsLeft > 0
              ? `Code expires in ${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`
              : "Code expired."}
          </p>
        </div>
        {botCheck}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            type="submit"
            size="lg"
            className="flex-1"
            disabled={verifying}
          >
            {verifying ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Confirm my spot
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={handleResend}
            disabled={resending}
          >
            {resending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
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

  const role = values.role;
  const isStudent = role === "student";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
    >
      <fieldset>
        <legend className="text-sm font-medium">
          What best describes you?
        </legend>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {ROLES.map((r) => {
            const Icon = ROLE_ICONS[r];
            const selected = role === r;
            return (
              <button
                key={r}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  setValues((v) => ({
                    ...v,
                    role: r,
                    schools:
                      r === "student" ? v.schools.slice(0, 1) : v.schools,
                    // Options differ by role, so clear a choice that no longer fits.
                    lookingFor: LOOKING_FOR_BY_ROLE[r].includes(v.lookingFor)
                      ? v.lookingFor
                      : "",
                  }))
                }
                className={cn(
                  "flex flex-col items-center gap-2 rounded-2xl border p-4 text-sm font-medium transition-colors",
                  selected
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/40 hover:bg-secondary/50",
                )}
              >
                <Icon className="h-5 w-5" />
                {ROLE_LABELS[r]}
              </button>
            );
          })}
        </div>
        {errors["role"] ? (
          <p
            id="role-error"
            role="alert"
            className="mt-2 text-sm text-destructive"
          >
            {errors["role"]}
          </p>
        ) : null}
      </fieldset>

      {role ? (
        <>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">First name</Label>
              <Input
                id="firstName"
                autoComplete="given-name"
                aria-invalid={!!errors["firstName"]}
                aria-describedby={
                  errors["firstName"] ? "firstName-error" : undefined
                }
                value={values.firstName}
                maxLength={60}
                onChange={(e) =>
                  setValues((v) => ({ ...v, firstName: e.target.value }))
                }
                placeholder="Jordan"
              />
              {errors["firstName"] ? (
                <p
                  id="firstName-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {errors["firstName"]}
                </p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                aria-invalid={!!errors["email"]}
                aria-describedby={errors["email"] ? "email-error" : undefined}
                value={values.email}
                maxLength={255}
                onChange={(e) =>
                  setValues((v) => ({ ...v, email: e.target.value }))
                }
                placeholder="you@example.com"
              />
              {errors["email"] ? (
                <p
                  id="email-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {errors["email"]}
                </p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="university">
                {isStudent
                  ? "Your school"
                  : role === "landlord"
                    ? "Schools near your property"
                    : "Schools near you"}
              </Label>
              <SchoolPicker
                id="university"
                multiple={!isStudent}
                value={values.schools}
                onChange={(schools) => setValues((v) => ({ ...v, schools }))}
              />
              {errors["schools"] ? (
                <p
                  id="schools-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {errors["schools"]}
                </p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lookingFor">What are you looking for?</Label>
              <Select
                value={values.lookingFor}
                onValueChange={(lookingFor) =>
                  setValues((v) => ({ ...v, lookingFor }))
                }
              >
                <SelectTrigger
                  id="lookingFor"
                  className="w-full"
                  aria-invalid={!!errors["lookingFor"]}
                  aria-describedby={
                    errors["lookingFor"] ? "lookingFor-error" : undefined
                  }
                >
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  {LOOKING_FOR_BY_ROLE[role].map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors["lookingFor"] ? (
                <p
                  id="lookingFor-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {errors["lookingFor"]}
                </p>
              ) : null}
            </div>
          </div>
          {botCheck}
          {formError ? (
            <p role="alert" className="mt-5 text-sm text-destructive">
              {formError}
            </p>
          ) : null}
          <Button
            type="submit"
            size="lg"
            className="mt-6 w-full sm:w-auto"
            disabled={submitting}
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Sign up
          </Button>
          <p className="mt-4 text-xs text-muted-foreground">
            By signing up, you agree to our{" "}
            <Link to="/terms" className="underline underline-offset-2">
              Terms
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="underline underline-offset-2">
              Privacy Policy
            </Link>
            . We'll email you a verification code and updates about Leasy's
            launch. You can unsubscribe at any time.
          </p>
        </>
      ) : null}
    </form>
  );
}
