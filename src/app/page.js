import { BannerSec } from "@/components/common/HomeComponents/BannerSec";
import { ProductList } from "@/components/common/HomeComponents/ProductList";
import { Specialists } from "@/components/common/HomeComponents/Specialists";

export default function Home() {
  return (
    <main className="w-full bg-slate-950">
      <BannerSec />
      <ProductList />
      <Specialists />
    </main>
  );
}
