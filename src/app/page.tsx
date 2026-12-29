import MemoryGallery from "@/components/MemoryGallery";
import { memories } from "@/data/memories";

export default function Home() {
  return <MemoryGallery memories={memories} />;
}
