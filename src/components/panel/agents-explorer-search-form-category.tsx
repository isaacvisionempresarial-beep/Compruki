import type { AgentsExplorerSearchFormProps } from "@/components/panel/agents-explorer-search-form-props";

export function AgentsExplorerSearchFormCategory({ explorer, enabled }: Omit<AgentsExplorerSearchFormProps, "creatorSku">) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold">Categoría</span>
      <select
        name="categoria"
        defaultValue={explorer.category}
        disabled={!enabled}
        className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55"
      >
        <option value="">Todas</option>
        {explorer.categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </label>
  );
}
