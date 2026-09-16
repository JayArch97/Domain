import { NavigationHeaderMenu } from "@/app/app_wide_componente/navigation_menu";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { loneliness } from "../texts/loneliness";

export default function Loneliness() {
  const formatted = loneliness.replace(/\n(?=\S)/g, " "); // newline followed by text -> space

  return (
    <div
      className="
      absolute top-0 z-[-2] h-screen w-screen
      opacity-90
      bg-[url('/assets/wallhaven-28gxyy.jpg')]
      bg-[length:100%_auto] bg-no-repeat bg-center

      "
    >
      <NavigationHeaderMenu />
      <Card className="w-[calc(50%)] mx-auto mt-4 max-h-[50vh] overflow-y-scroll">
        <CardHeader>
          <CardTitle className="font-heading text-2xl">Loneliness</CardTitle>
          <CardDescription>
            Is this the only way to be good at something?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <h2 className="font-heading text-lg underline mt-2 mb-2">
            By Design or Poor Choices
          </h2>
          <p className="whitespace-pre-wrap">{formatted}</p>
        </CardContent>
        <CardFooter className="flex-col gap-2"></CardFooter>
      </Card>
    </div>
  );
}
