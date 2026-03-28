import { ArchitectureHero } from "@/components/architecture/architecture-hero";
import { RouteDemoCard } from "@/components/architecture/route-demo-card";
import { RuntimeSplitPanel } from "@/components/architecture/runtime-split-panel";
import { StructurePanel } from "@/components/architecture/structure-panel";

const frontendStructure = [
  "src/app/page.tsx",
  "src/app/messages/page.tsx",
  "src/app/messages/[id]/page.tsx",
  "src/models/message.ts",
  "src/services/message-api.ts"
];

const backendStructure = [
  "message/MessageController.java",
  "message/MessageService.java",
  "message/MessageRepository.java",
  "message/MessageEntity.java",
  "message/dto/CreateMessageRequest.java",
  "message/dto/MessageResponse.java"
];

const routeCards = [
  {
    href: "/messages",
    title: "Messages Route",
    description:
      "Client-side page state fetches the list from the Spring API and posts new messages."
  },
  {
    href: "/messages/1",
    title: "Dynamic Detail Route",
    description:
      "A dynamic route fetches a single record using the message id from the URL."
  }
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <ArchitectureHero />
        <RuntimeSplitPanel />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <StructurePanel title="Frontend Structure" items={frontendStructure} />
        <StructurePanel title="Backend Feature Package" items={backendStructure} />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        {routeCards.map((card) => (
          <RouteDemoCard key={card.href} {...card} />
        ))}
      </section>
    </div>
  );
}
