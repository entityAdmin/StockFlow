import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/data";
import { PlusCircle, MinusCircle, X, CreditCard } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function SalesPage() {
  // In a real app, this would be managed with state
  const cartItems = [
    { ...products[0], quantity: 1 },
    { ...products[1], quantity: 2 },
  ];
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 lg:grid-cols-3 xl:grid-cols-3">
      <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
        <h1 className="text-3xl font-bold font-headline">Point of Sale</h1>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id}>
              <CardHeader className="p-0">
                <Image
                  alt={product.name}
                  className="aspect-video w-full rounded-t-lg object-cover"
                  height="150"
                  src={product.imageUrl}
                  width="250"
                  data-ai-hint={product.imageHint}
                />
              </CardHeader>
              <CardContent className="p-4 flex flex-col gap-2">
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
                <Button size="sm" className="w-full mt-2">
                  <PlusCircle className="mr-2 h-4 w-4" /> Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <div>
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle className="font-headline">Cart</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            {cartItems.map((item) => (
              <div key={item.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
                <Image
                  alt={item.name}
                  className="rounded-md object-cover"
                  height={64}
                  src={item.imageUrl}
                  width={64}
                  data-ai-hint={item.imageHint}
                />
                <div className="grid gap-1">
                  <p className="font-semibold">{item.name}</p>
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="outline" className="h-6 w-6">
                      <MinusCircle className="h-4 w-4" />
                    </Button>
                    <span>{item.quantity}</span>
                    <Button size="icon" variant="outline" className="h-6 w-6">
                      <PlusCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                  <Button size="icon" variant="ghost" className="h-6 w-6 text-muted-foreground">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
            <Separator />
            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between font-semibold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
              <CreditCard className="mr-2 h-4 w-4" /> Proceed to Payment
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
