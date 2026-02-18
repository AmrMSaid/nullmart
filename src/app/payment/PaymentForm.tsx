"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ArrowLeft, Loader2, ShoppingBag } from "lucide-react";
import { cashOrder, visaOrder } from "./actions";
import { useCart } from "../cart/CartProvider";
import { formSchema } from "./schema";
import toast from "react-hot-toast";
import { PaymentFormValues, ShippingAddress } from "./types";

export default function PaymentForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { cartId } = useCart();

  const methods = [
    {
      id: "cash",
      title: "Cash on delivery",
    },
    {
      id: "visa",
      title: "Pay online (Visa)",
    },
  ] as const;

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      details: "",
      phone: "",
      city: "",
      method: "",
    },
  });

  async function onSubmit(values: PaymentFormValues) {
    setIsLoading(true);
    try {
      const shippingAddress: ShippingAddress = {
        details: values.details,
        phone: values.phone,
        city: values.city,
      };
      if (values.method == "cash") {
        await cashOrder(cartId, shippingAddress);
      } else {
        const visaOrderData = await visaOrder(cartId, shippingAddress);
        window.open(visaOrderData.data.session.url);
      }
      toast("Purchased", { icon: <ShoppingBag color="green" /> });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      toast.error(message || "Error, try again");
    }
    setIsLoading(false);
  }

  return (
    <div className="w-full flex justify-center">
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Payment</CardTitle>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="details"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Input
                      {...field}
                      type="text"
                      id="form-rhf-demo-details"
                      aria-invalid={fieldState.invalid}
                      placeholder="Address"
                      autoComplete="on"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="phone"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Input
                      {...field}
                      type="text"
                      id="form-rhf-demo-phone"
                      aria-invalid={fieldState.invalid}
                      placeholder="Phone number"
                      autoComplete="on"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="city"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Input
                      {...field}
                      type="text"
                      id="form-rhf-demo-city"
                      aria-invalid={fieldState.invalid}
                      placeholder="City"
                      autoComplete="on"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="method"
                control={form.control}
                render={({ field, fieldState }) => (
                  <FieldSet data-invalid={fieldState.invalid}>
                    <FieldDescription>Payment method</FieldDescription>
                    <RadioGroup
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                      aria-invalid={fieldState.invalid}
                    >
                      {methods.map((method) => (
                        <FieldLabel
                          key={method.id}
                          htmlFor={`form-rhf-radiogroup-${method.id}`}
                        >
                          <Field
                            orientation="horizontal"
                            data-invalid={fieldState.invalid}
                          >
                            <FieldContent>
                              <FieldTitle>{method.title}</FieldTitle>
                            </FieldContent>
                            <RadioGroupItem
                              value={method.id}
                              id={`form-rhf-radiogroup-${method.id}`}
                              aria-invalid={fieldState.invalid}
                            />
                          </Field>
                        </FieldLabel>
                      ))}
                    </RadioGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </FieldSet>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal">
            <Button
              type="button"
              variant="outline"
              onClick={() => form.reset()}
              disabled={isLoading}
            >
              Reset
            </Button>
            <Button type="submit" form="form-rhf-demo" disabled={isLoading}>
              {isLoading ? <Loader2 className="animate-spin mx-3.5" /> : "Pay"}
            </Button>
          </Field>
        </CardFooter>
        {isLoading ? (
          ""
        ) : (
          <CardDescription className="ms-6">
            <Link
              href={"/cart"}
              className="flex gap-1 items-center hover:underline w-fit"
            >
              <ArrowLeft size={16} /> Back to cart
            </Link>
          </CardDescription>
        )}
      </Card>
    </div>
  );
}
