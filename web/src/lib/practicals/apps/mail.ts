// An email app: inbox, sent, drafts, spam and trash; compose with To, Cc, Bcc, subject and attachments;
// reply, reply all, forward, delete, report spam and a signature.
export type Msg = { id: string; from: string; name: string; to: string[]; cc?: string[]; subject: string; body: string; date: string; attachments?: string[]; spam?: boolean };
export type Sent = { to: string[]; cc: string[]; bcc: string[]; subject: string; body: string; attachments: string[]; kind: "new" | "reply" | "replyall" | "forward"; ref?: string };
export type MailConfig = { prompt?: string; me: string; myName: string; inbox: Msg[]; files?: string[] };
export type MailState = { sent: Sent[]; drafts: Sent[]; inbox: string[]; spam: string[]; trash: string[]; read: string[]; signature: string; events: string[] };

const low = (s: string) => s.toLowerCase().trim();
export const did = (s: MailState, e: string) => s.events.includes(e);
export const sentTo = (s: MailState, who: string) => s.sent.filter((m) => [...m.to].some((t) => low(t) === low(who)));
export const sentWhere = (s: MailState, test: (m: Sent) => boolean) => s.sent.some(test);
export const has = (list: string[], who: string) => list.some((t) => low(t) === low(who));
/** More than half the letters are capitals: shouting. */
export const shouting = (text: string) => { const l = text.replace(/[^A-Za-z]/g, ""); return l.length > 8 && l.replace(/[^A-Z]/g, "").length / l.length > 0.6; };
export const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
