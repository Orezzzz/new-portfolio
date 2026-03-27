import { portfolioData } from "@/data/portfolio";
import { PortfolioPage } from "@/components/portfolio/PortfolioPage";

export default function Page() {
  return <PortfolioPage data={portfolioData} />;
}

