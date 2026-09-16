import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import GitLine from "@/animations/git";
import { CommandDemo } from "./search";

export default function GithubCommits() {
  return (
    <div className="flex w-screen justify-center items-center">
      <Card className="min-w-1/4 max-w-1/2 py-2 mt-5 gap-2">
        <CardHeader>
          <CardTitle>Code Commits</CardTitle>
          <CardDescription>Commits in my career over a year</CardDescription>
        </CardHeader>
        <CardContent>
          <CommandDemo />
          <GitLine />
        </CardContent>
      </Card>
    </div>
  );
}
