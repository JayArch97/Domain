import { NavigationHeaderMenu } from "@/app/app_wide_componente/navigation_menu";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { prayer } from "../texts/prayer.ts";

export default function Prayer() {
  const formatted = prayer.replace(/\n(?=\S)/g, " "); // newline followed by text -> space

  return (
    <div
      className="absolute top-0 z-[-2] h-screen w-screen      
       opacity-90
       bg-[url('/assets/sadak_in_search_of_water.jpg')]
       bg-cover bg-no-repeat   bg-[position:center_calc(100%+130px)]
"
    >
      <NavigationHeaderMenu />
      <Card className="w-[calc(50%)] mx-auto mt-4 max-h-[50vh] overflow-y-scroll">
        <CardHeader>
          <CardTitle className="font-heading text-2xl">Lust</CardTitle>
          <CardDescription>The demon of fornication</CardDescription>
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
