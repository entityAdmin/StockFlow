
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/40 p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-4xl">
             <div className="mb-4">
                <Button asChild variant="outline">
                    <Link href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Home
                    </Link>
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl font-headline">Terms and Conditions</CardTitle>
                    <CardDescription>
                        Last updated: October 20, 2025
                    </CardDescription>
                </CardHeader>
                <CardContent>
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
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
