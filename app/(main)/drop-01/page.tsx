import { DropHero } from "@/components/drop/DropHero";
import { DropCollection } from "@/components/drop/DropCollection";
import { DropStory } from "@/components/drop/DropStory";
import { DropCountdown } from "@/components/drop/DropCountdown";

export default function Drop01Page() {
    return (
        <main className="min-h-screen bg-background pt-20">
            <DropHero />
            <DropCollection />
            <DropStory />
            <DropCountdown />
        </main>
    );
}
