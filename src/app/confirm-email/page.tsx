import Link from "next/link";
import { MailCheck } from "lucide-react";

export default function ConfirmEmailPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center bg-muted/40 p-4 sm:p-6 md:p-8">
      <div className="bg-card p-8 rounded-lg shadow-lg max-w-md w-full">
        <MailCheck className="h-16 w-16 mx-auto text-primary mb-4" />
        <h1 className="text-3xl font-bold font-headline mb-2">Confirm Your Email</h1>
        <p className="text-muted-foreground mb-6">
          We've sent a confirmation link to your email address. Please click the link to complete your registration.
        </p>
        <p className="text-sm text-muted-foreground">
          Didn't receive an email? Check your spam folder or{" "}
          <Link href="/signup" className="underline text-primary">
            try signing up again
          </Link>.
        </p>
      </div>
    </div>
  );
}
