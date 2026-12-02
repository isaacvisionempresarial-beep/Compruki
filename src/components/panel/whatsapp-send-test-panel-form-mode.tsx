export function WhatsAppSendTestFormMode() {
  return (
    <fieldset className="flex items-end gap-3 pb-0.5">
      <legend className="sr-only">Tipo</legend>
      <label className="flex items-center gap-1 text-[11px] font-semibold"><input type="radio" name="mode" value="text" defaultChecked />Texto</label><label className="flex items-center gap-1 text-[11px] font-semibold"><input type="radio" name="mode" value="template" />Plantilla</label>
    </fieldset>
  );
}
