import { DealerProvider } from "@/context/DealerContext";
import DealerLayout from "@/components/dealer/DealerLayout";

export const metadata = { title: "Dealer Portal — CartHawk" };

export default function DealerPage() {
  return (
    <DealerProvider>
      <DealerLayout />
    </DealerProvider>
  );
}
