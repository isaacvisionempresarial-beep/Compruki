import { AgentsExplorerPanel } from "@/components/panel/agents-explorer-panel";
import type { AgentsScreenAgentsStackDiscoveryProps } from "@/components/panel/agents-screen-agents-stack-discovery-props";
import { AgentsScreenAgentsStackDiscoveryExtras } from "@/components/panel/agents-screen-agents-stack-discovery-extras";
import { ContentCreatorPanel } from "@/components/panel/content-creator-panel";

export function AgentsScreenAgentsStackDiscoveryBody(props: AgentsScreenAgentsStackDiscoveryProps) {
  const { explorer, creator, ag02, ag03, canApproveCatalog } = props;
  return (
    <>
      <AgentsExplorerPanel
        explorer={explorer}
        creatorSku={creator.selectedSku}
        enabled={ag02}
        canApproveCatalog={canApproveCatalog}
      />
      <ContentCreatorPanel
        products={creator.products}
        selectedSku={creator.selectedSku}
        facts={creator.facts}
        drafts={creator.drafts}
        saved={creator.saved}
        preserveQuery={explorer.query}
        preserveCategory={explorer.category}
        enabled={ag03}
        canTurnOn={canApproveCatalog}
      />
      <AgentsScreenAgentsStackDiscoveryExtras {...props} />
    </>
  );
}
