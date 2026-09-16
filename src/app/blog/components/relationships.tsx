import { NavigationHeaderMenu } from "@/app/app_wide_componente/navigation_menu";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Relationships() {
  return (
    <div
      className="
    absolute top-0 z-[-2] h-screen w-full
    opacity-90
    bg-[url('/assets/Orpheus.jpg')]
    bg-repeat
    bg-[length:25%_auto]
    bg-top
  "
    >
      {" "}
      <NavigationHeaderMenu />
      <Card className="w-[calc(50%)] mx-auto mt-4 max-h-[55vh] overflow-y-scroll">
        <CardHeader>
          <CardTitle className="font-heading text-2xl">Relationships</CardTitle>
          <CardDescription></CardDescription>
        </CardHeader>
        <CardContent>
          <h2 className="font-heading text-lg underline mt-2 mb-2">
            A True Singularity
          </h2>
          <p className="whitespace-pre-wrap">
            {"\t"}Orpheus one of the most famous figures in Greek mythology. He
            was a musician, poet, and prophet who could charm anyone with his
            music. He fell in love with Eurydice, a beautiful nymph, and they
            got married. However, their happiness was short-lived as Eurydice
            died from a snake bite. Orpheus was devastated and decided to go to
            the underworld to bring her back. He played his lyre and sang so
            beautifully that Hades and Persephone allowed him to take Eurydice
            back to the living world on one condition: he must not look back at
            her until they reached the surface. However, Orpheus could not
            resist and looked back too soon, causing Eurydice to vanish forever.
            <br />
            <br />
            {"\t"}The story of Orpheus and Eurydice is a tragic tale of love,
            loss, and the consequences of disobedience. Modern day relationships
            are full of these elements. I have been no exception. Shakespeare
            once said "The course of true love never did run smooth." I have had
            my share of heartbreaks and disappointments, but I have also
            experienced the joy and fulfillment that comes with being in a
            loving relationship. To borrow another quote "it is better to have
            loved and lost than never to have loved at all."
            <br />
            <br />
            However the last couple of years I have remained single, I was in a
            loving relationship prior that did end up in a messy seperation of
            parties but nonetheless I did feel genuine love and appreciation for
            this person, after her I failed to find that type of emotion with
            other people. What also does not help is the fact in the recent
            months I have become more hermatical and I expect this to be the
            case for the foreseeable future. Unless a mircale happens of course.
            Glory be god.
          </p>
        </CardContent>
        <CardFooter className="flex-col gap-2"></CardFooter>
      </Card>
    </div>
  );
}
