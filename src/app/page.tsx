"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle, BarChart, Zap, Box, Users, Phone, Mail, MessageCircle, ChevronDown } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { ThemeToggle } from '@/components/theme-toggle';
import Image from 'next/image';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { motion } from 'framer-motion';

function LandingHeader() {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-background/50 backdrop-blur-md">
      <AppLogo />
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button>
                Login <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                    <Link href="/admin/dashboard">Login as Admin</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/dashboard">Login as Client</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/staff/dashboard">Login as Staff</Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.header>
  );
}


export default function LandingPage() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <LandingHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-24 pb-12 md:pt-32 md:pb-20 text-center bg-gradient-to-b from-background to-secondary/20">
          <div className="container mx-auto px-4">
            <div
              className="absolute inset-0 top-0 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]"></div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative">
              <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tight mb-4 text-primary">Take Control of Your Stock — From Shelves to Sales.</h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                StockFlow is your intelligent inventory assistant. Designed for busy business owners who want precision, speed, and peace of mind — all in one place.
              </p>
              <div className="flex justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="#pricing">Start Your Free Trial</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#demo">See How It Works <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
              </div>
              <div className="mt-4 text-sm text-muted-foreground">
                Powered by <a href="#" className="font-semibold text-accent hover:underline">Entity AI</a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Visual Demo Section */}
        <motion.section 
          id="demo" 
          className="py-16 md:py-24 bg-background"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}>
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12">See It in Action</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <Image src="https://picsum.photos/seed/s1/500/300" alt="Add products easily" width={500} height={300} className="rounded-lg shadow-xl mb-4 border" data-ai-hint="product form" />
                <h3 className="text-xl font-semibold mb-2">1. Add Your Products</h3>
                <p className="text-muted-foreground">Simply add your products or import them automatically. Smart recognition fills common fields for you.</p>
              </div>
              <div className="flex flex-col items-center">
                <Image src="https://picsum.photos/seed/s2/500/300" alt="Record sales in seconds" width={500} height={300} className="rounded-lg shadow-xl mb-4 border" data-ai-hint="point of sale" />
                <h3 className="text-xl font-semibold mb-2">2. Record Sales in Seconds</h3>
                <p className="text-muted-foreground">Process sales with one tap. Barcode or QR scan, auto-calculation, and instant stock updates.</p>
              </div>
              <div className="flex flex-col items-center">
                 <Image src="https://picsum.photos/seed/s3/500/300" alt="Get insights instantly" width={500} height={300} className="rounded-lg shadow-xl mb-4 border" data-ai-hint="analytics dashboard" />
                <h3 className="text-xl font-semibold mb-2">3. Get Insights Instantly</h3>
                <p className="text-muted-foreground">Real-time insights help you restock smartly, forecast demand, and never run out of your best-sellers.</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Emotional Selling Section */}
        <motion.section 
          className="py-16 md:py-24 bg-secondary/50"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}>
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <Image src="https://picsum.photos/seed/owner/600/400" alt="Business owner looking relieved" width={600} height={400} className="rounded-lg shadow-2xl" data-ai-hint="business owner" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-6">Why Businesses Choose StockFlow</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  No more manual errors. No more stock confusion. With StockFlow, every sale updates your stock, every restock syncs instantly, and every insight helps you grow. It’s not just software — it’s your digital operations manager.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <Zap className="h-8 w-8 text-accent shrink-0" />
                    <div>
                      <h4 className="font-semibold">Save Hours</h4>
                      <p className="text-sm text-muted-foreground">Automate stock updates and reports.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <CheckCircle className="h-8 w-8 text-accent shrink-0" />
                    <div>
                      <h4 className="font-semibold">Always Accurate</h4>
                      <p className="text-sm text-muted-foreground">Zero human error with smart sync.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <BarChart className="h-8 w-8 text-accent shrink-0" />
                    <div>
                      <h4 className="font-semibold">Smarter Decisions</h4>
                      <p className="text-sm text-muted-foreground">AI tells you what to restock and when.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Users className="h-8 w-8 text-accent shrink-0" />
                    <div>
                      <h4 className="font-semibold">Team-Ready</h4>
                      <p className="text-sm text-muted-foreground">Create staff accounts for real collaboration.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Live Preview Section */}
        <motion.section 
          className="py-16 md:py-24 bg-background"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}>
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Your Dashboard, Reimagined</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                    Experience a dashboard that’s as smart as it is beautiful. Interactive, intuitive, and always on.
                </p>
                <div className="relative rounded-xl shadow-2xl border p-8 bg-card/50 backdrop-blur-sm">
                    <div
                        className="absolute inset-0 top-0 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] dark:bg-[radial-gradient(#ffffff20_1px,transparent_1px)]"></div>

                    <div className="relative">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold font-headline">Live Stock Value</h3>
                            <p className="text-3xl font-bold text-primary">$12,450.75</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-4 mb-6">
                            <Card className="hover:shadow-lg hover:border-accent transition-all">
                                <CardHeader>
                                    <CardTitle className="text-lg flex items-center gap-2"><Box /> Ergonomic Chair</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-2xl font-bold">25 <span className="text-sm font-normal text-muted-foreground">units</span></p>
                                </CardContent>
                            </Card>
                            <Card className="hover:shadow-lg hover:border-accent transition-all">
                                <CardHeader>
                                    <CardTitle className="text-lg flex items-center gap-2"><Box /> Wireless Keyboard</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-2xl font-bold">8 <span className="text-sm font-normal text-muted-foreground">units</span></p>
                                </CardContent>
                            </Card>
                             <Card className="hover:shadow-lg hover:border-accent transition-all">
                                <CardHeader>
                                    <CardTitle className="text-lg flex items-center gap-2"><Box /> Desk Lamp</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-2xl font-bold">50 <span className="text-sm font-normal text-muted-foreground">units</span></p>
                                </CardContent>
                            </Card>
                        </div>
                        <div className="flex justify-center gap-4">
                            <Button variant="secondary">Add Product</Button>
                            <Button variant="secondary">Record Sale</Button>
                            <Button variant="secondary">Generate Report</Button>
                        </div>
                    </div>
                </div>
            </div>
        </motion.section>

        {/* Pricing Section */}
        <motion.section 
          id="pricing" 
          className="py-16 md:py-24 bg-secondary/50"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}>
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-4">Simple, Transparent, All-Inclusive</h2>
             <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12">One price, no confusion — presented with elegance.</p>
            <div className="flex justify-center">
              <Card className="w-full max-w-md shadow-2xl relative overflow-hidden bg-card/80 backdrop-blur-xl">
                 <div className="absolute top-0 right-0 h-24 w-24 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                 <div className="absolute bottom-0 left-0 h-24 w-24 bg-primary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
                <CardHeader className="text-center pb-8 pt-10">
                  <CardDescription>PER MONTH</CardDescription>
                  <CardTitle className="text-5xl font-extrabold font-headline">KES 5,000</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent" /> Unlimited products</li>
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent" /> Smart analytics & AI insights</li>
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent" /> Staff logins and credentials</li>
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent" /> M-PESA integration</li>
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent" /> 24/7 support</li>
                  </ul>
                  <Button size="lg" className="w-full text-lg py-6 glow-on-hover">
                    Start My 1-Month Free Trial
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.section>
        
        {/* Call to Action Section */}
        <motion.section 
          className="py-16 md:py-24 bg-background"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}>
            <div className="container mx-auto px-4 text-center">
                <Image src="https://picsum.photos/seed/manager/800/400" alt="Manager using StockFlow on phone" width={800} height={400} className="rounded-lg shadow-lg mb-8 mx-auto" data-ai-hint="manager phone" />
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Ready to Simplify Your Business?</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                    StockFlow doesn’t just track — it transforms how your business runs. Focus on growth. Let us handle your stock.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <Button size="lg">Start Free Trial</Button>
                    <Button size="lg" variant="outline">Book a Demo</Button>
                    <Button size="lg" variant="outline" asChild>
                        <a href="https://wa.me/254708889016" target="_blank" rel="noopener noreferrer">
                            Talk to Us on WhatsApp <MessageCircle className="ml-2 h-5 w-5" />
                        </a>
                    </Button>
                </div>
            </div>
        </motion.section>

      </main>

      {/* Footer */}
      <footer className="bg-card border-t">
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <AppLogo />
              <p className="text-sm text-muted-foreground mt-2">The Future of Smart Inventory</p>
            </div>
            <div className="flex flex-col items-center justify-center">
               <p className="text-sm text-muted-foreground">
                  Powered by <a href="#" className="font-semibold text-accent hover:underline">Entity AI</a>
                </p>
            </div>
            <div className="space-y-2">
                <h4 className="font-semibold">Contact Us</h4>
                <a href="mailto:info@theeentityke.com" className="flex items-center justify-center md:justify-start gap-2 text-sm text-muted-foreground hover:text-primary">
                    <Mail className="h-4 w-4" /> info@theeentityke.com
                </a>
                 <a href="tel:+254708889016" className="flex items-center justify-center md:justify-start gap-2 text-sm text-muted-foreground hover:text-primary">
                    <Phone className="h-4 w-4" /> +254 708 889 016
                </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Thee Entity. All rights reserved.</p>
            <div className="flex justify-center gap-4 mt-2">
                <Link href="#" className="hover:underline">Privacy</Link>
                <Link href="/terms" className="hover:underline">Terms</Link>
                <Link href="#" className="hover:underline">Support</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
