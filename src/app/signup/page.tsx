"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import AppLogo from "@/components/app-logo";
import { Eye, EyeOff } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/lib/supabase";

const passwordStrength = (password: string) => {
    let score = 0;
    if (!password) return 0;
    if (password.length > 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return (score / 5) * 100;
};

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  location: z.string().min(1, "Location is required"),
  businessName: z.string().min(1, "Business name is required"),
  terms: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms and conditions",
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

function PasswordStrengthIndicator({ password }: { password?: string }) {
    const strength = passwordStrength(password || "");
    const getStrengthColor = () => {
        if (strength < 40) return "bg-destructive";
        if (strength < 80) return "bg-yellow-500";
        return "bg-green-500";
    }
    return (
        <div>
            <Progress value={strength} className={`h-2 ${getStrengthColor()}`} />
            <p className="text-xs mt-1 text-muted-foreground">
                {strength < 40 && "Weak"}
                {strength >= 40 && strength < 80 && "Medium"}
                {strength >= 80 && "Strong"}
            </p>
        </div>
    );
}

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      location: "",
      businessName: "",
      terms: false,
    },
  });
  
  const password = form.watch("password");

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setError(null);
    const { error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: {
          full_name: `${values.firstName} ${values.lastName}`,
          // You can add other metadata here if needed
        }
      }
    });

    if (error) {
      setError(error.message);
    } else {
      // On successful signup, Supabase sends a confirmation email.
      // Redirect the user to a page that tells them to check their email.
      router.push('/confirm-email');
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/40 p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-2xl p-4 sm:p-8 bg-card text-card-foreground rounded-lg shadow-lg">
        <div className="text-center mb-8">
            <AppLogo className="justify-center mb-2" />
            <h1 className="text-3xl font-bold font-headline">Create your StockFlow Account</h1>
            <p className="text-muted-foreground">Join us to streamline your inventory and sales.</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <div className="grid md:grid-cols-2 gap-6">
                 <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                            <Input placeholder="John" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                 />
                 <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                            <Input placeholder="Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="john.doe@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number (Optional)</FormLabel>
                  <FormControl>
                    <Input type="tel" placeholder="+254 712 345 678" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                            <div className="relative">
                                <Input type={showPassword ? "text" : "password"} placeholder="••••••••" {...field} />
                                <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? <EyeOff /> : <Eye />}
                                </Button>
                            </div>
                        </FormControl>
                        <PasswordStrengthIndicator password={field.value} />
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Confirm Password</FormLabel>
                        <FormControl>
                             <div className="relative">
                                <Input type={showConfirmPassword ? "text" : "password"} placeholder="••••••••" {...field} />
                                <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                                    {showConfirmPassword ? <EyeOff /> : <Eye />}
                                </Button>
                            </div>
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
             <div className="grid md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Location</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. Nairobi, Kenya" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                <FormField
                    control={form.control}
                    name="businessName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Business Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. The Corner Shop" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <FormField
              control={form.control}
              name="terms"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      I agree to the{" "}
                       <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="link" className="p-0 h-auto">Terms and Conditions</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[600px]">
                            <DialogHeader>
                                <DialogTitle>Terms and Conditions</DialogTitle>
                                <DialogDescription>
                                    Please read our terms and conditions carefully.
                                </DialogDescription>
                            </DialogHeader>
                            <ScrollArea className="h-96 pr-6">
                                <div className="text-sm text-muted-foreground space-y-4">
                                   <p><strong>1. Introduction</strong><br/>Welcome to StockFlow. By using our platform, you agree to comply with and be bound by these Terms and Conditions. Please read them carefully.</p>
                                   <p><strong>2. Account Registration</strong><br/>Users must provide accurate information when signing up. Each user is responsible for maintaining the confidentiality of their password. You may not share your account with others.</p>
                                   <p><strong>3. Use of the Platform</strong><br/>StockFlow provides inventory management services. You agree to use the platform only for lawful business purposes. Unauthorized use, including reverse engineering, is prohibited.</p>
                                   <p><strong>4. Data & Privacy</strong><br/>You consent to StockFlow storing and processing your business and personal data. We follow our Privacy Policy regarding how your data is handled.</p>
                                   <p><strong>5. Intellectual Property</strong><br/>All content, trademarks, and software belong to StockFlow. Users may not copy, distribute, or create derivative works without permission.</p>
                                   <p><strong>6. Limitation of Liability</strong><br/>StockFlow is not liable for any indirect, incidental, or consequential losses from the use of the platform. Users are responsible for maintaining backup copies of their data.</p>
                                   <p><strong>7. Termination</strong><br/>StockFlow may suspend or terminate accounts that violate these terms. Users can request account deletion at any time.</p>
                                   <p><strong>8. Changes to Terms</strong><br/>StockFlow may update these Terms and Conditions. Users will be notified of significant changes. Continued use of the platform constitutes acceptance of updated terms.</p>
                                   <p><strong>9. Contact</strong><br/>For questions regarding these Terms and Conditions, contact us at support@stockflow.com.</p>
                                </div>
                            </ScrollArea>
                        </DialogContent>
                      </Dialog>
                    </FormLabel>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full text-lg h-12" disabled={!form.formState.isValid}>
              Create Account
            </Button>
          </form>
        </Form>
        <div className="mt-6 text-center text-sm">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
