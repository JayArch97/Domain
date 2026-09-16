import DrManhattanProjectBackground from "@/assets/dr-manhattan-alone.jpg";
import ProjectCards from "./components/section-cards";
import { NavigationHeaderMenu } from "../app_wide_componente/navigation_menu";

export default function Projects() {
  return (
    <>
      <img
        src={DrManhattanProjectBackground}
        className="fixed top-0 left-0 w-screen h-screen object-cover"
      />
      <NavigationHeaderMenu />
      <ProjectCards />
    </>
  );
}
