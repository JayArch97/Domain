import { NavigationHeaderMenu } from "../app_wide_componente/navigation_menu";
import GithubCommits from "./components/commits";
export default function GithubPage() {
  return (
    <>
      <NavigationHeaderMenu />
      <GithubCommits />
    </>
  );
}
