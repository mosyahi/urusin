import { HomeExplorer } from "@/components/HomeExplorer";
import { getAllLifeEvents, getAllServices } from "@/lib/repository";

export default async function HomePage() {
  const [services, lifeEvents] = await Promise.all([
    getAllServices(),
    getAllLifeEvents(),
  ]);

  return <HomeExplorer services={services} lifeEvents={lifeEvents} />;
}
