export type InboundMessage = {
  id?: string; from?: string; type?: string;
  text?: { body?: string }; button?: { text?: string };
  interactive?: { button_reply?: { title?: string }; list_reply?: { title?: string } };
  image?: { id?: string; caption?: string }; document?: { id?: string; caption?: string; filename?: string };
  video?: { id?: string; caption?: string }; audio?: { id?: string }; voice?: { id?: string };
  sticker?: { id?: string }; reaction?: { emoji?: string };
};
