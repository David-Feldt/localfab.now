import { OrderForm } from "@/components/order-form";

export default function Page() {
  return (
    <main className="min-h-screen flex flex-col">
      <OrderForm demo enableDelivery={false} locationName="localfab.now — Demo" />
    </main>
  );
}
