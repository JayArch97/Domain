import { NavigationHeaderMenu } from "@/app/app_wide_componente/navigation_menu";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function P() {
  return (
    <div
      className="
    absolute top-0 z-[-2] h-screen w-screen
    opacity-90
    bg-[url('/assets/Fuzzy_color_image_of_Jupiter.jpeg')]
      bg-[length:100%_auto] bg-no-repeat bg-center

      "
    >
      <NavigationHeaderMenu />

      <Card className="w-[calc(50%)] mx-auto mt-4 max-h-[50vh] overflow-y-scroll">
        <CardHeader>
          <CardTitle className="font-heading text-2xl">P.V</CardTitle>
          <CardDescription>
            The first innocent girl and the last?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <h2 className="font-heading text-lg underline mt-2 mb-2">
            The first innocent girl and possibly the last?
          </h2>
          <p className="whitespace-pre-wrap">
            {"\t"}We met in highschool and this was the first woman I ever met
            that was truly innocent in nature. I came from a rough area, so
            there weren't many to being with. On top of that you add the fact
            that I wasn't liked much growing up either so lack of experiences
            definetly played a part in meeting a good woman. I don't think she
            liked me much at the beginning. I've always been kind of an ugly
            duckling even though people typically say I am good looking. I never
            thought that especially in high school, I was very skinny, I didn't
            have a car and well besides my awesome music taste I didn't have
            many talents. However I found her very attractive and funny from the
            start.
            <br />
            <br />
            {"\t"} I had failed gym and had to take it over a summer course. She
            had to take gym over the summer because she took AP or was student
            body president, something to that effect. Essentially the exact
            opposite of me the troublemaker.
            <br />
            <br />
          </p>
        </CardContent>
        <CardFooter className="flex-col gap-2"></CardFooter>
      </Card>
    </div>
  );
}
