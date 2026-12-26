import { useRef, useState } from "react";
import { z } from "zod";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { whatsLink } from "@/data/plans";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const interesses = [
  "Novaes Start",
  "Novaes Pro",
  "Novaes Premium",
  "Novaes Empresarial",
  "Integração WhatsApp API",
  "Ainda não sei",
];

const schema = z.object({
  nome: z.string().trim().min(2, "Digite seu nome").max(100),
  whatsapp: z
    .string()
    .trim()
    .transform((v) => v.replace(/\D/g, ""))
    .pipe(z.string().min(10, "WhatsApp com DDD").max(13, "Número inválido")),
  interesse: z.string().min(2, "Escolha uma opção"),
  mensagem: z.string().trim().max(1000, "Máximo de 1000 caracteres").optional(),
});

const field =
  "lead-field w-full rounded-xl border border-neon-violet/40 bg-background/80 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-neon-pink focus:outline-none";

type FieldKey = "nome" | "whatsapp" | "interesse" | "mensagem";

export function LeadForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({ nome: "", whatsapp: "", interesse: "", mensagem: "" });
  const [invalidFields, setInvalidFields] = useState<Record<FieldKey, boolean>>({
    nome: false,
    whatsapp: false,
    interesse: false,
    mensagem: false,
  });
  const [erro, setErro] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "ok">("idle");
  const [empresa, setEmpresa] = useState("");

  function syncFieldValidity(key: FieldKey, el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
    let isInvalid = false;
    try {
      isInvalid = el.matches(":user-invalid");
    } catch {
      isInvalid = !el.validity.valid;
    }
    setInvalidFields((prev) => (prev[key] === isInvalid ? prev : { ...prev, [key]: isInvalid }));
  }

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setErro(null);
    const r = schema.safeParse(form);
    if (!r.success) {
      const firstIssue = r.error.issues[0];
      const issueKey = firstIssue?.path[0] as FieldKey | undefined;
      if (issueKey) {
        setInvalidFields((prev) => ({ ...prev, [issueKey]: true }));
        const target = formRef.current?.querySelector<HTMLElement>(`[data-field="${issueKey}"]`);
        target?.focus();
      }
      return setErro(firstIssue?.message ?? "Confira os campos");
    }
    setInvalidFields({ nome: false, whatsapp: false, interesse: false, mensagem: false });
    if (empresa.trim()) {
      setStatus("ok");
      return;
    }
    try {
      const lastSent = Number(sessionStorage.getItem("novaesweb-lead-sent-at") || 0);
      if (lastSent && Date.now() - lastSent < 45_000) {
        return setErro("Aguarde um instante antes de enviar outro pedido.");
      }
    } catch {
      /* sessionStorage pode estar indisponível; o envio segue normalmente. */
    }
    setStatus("sending");
    try {
      const { error } = await supabase.from("leads").insert({
        ...r.data,
        mensagem: r.data.mensagem || null,
      });
      if (error) throw error;
      try {
        sessionStorage.setItem("novaesweb-lead-sent-at", String(Date.now()));
      } catch {
        /* ignore */
      }
      setStatus("ok");
    } catch {
      setStatus("idle");
      return setErro("Não foi possível enviar agora. Tente de novo ou chame no WhatsApp.");
    }
  }

  if (status === "ok")
    return (
      <div role="status" className="feedback-enter flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-neon-emerald" />
        <h3 className="text-xl font-bold">Cadastro recebido!</h3>
        <p className="text-muted-foreground">Obrigado, {form.nome.split(" ")[0]}. Vamos te chamar no WhatsApp em breve.</p>
      </div>
    );

  const describedBy = erro ? "lead-privacy lead-error" : "lead-privacy";

  return (
    <form ref={formRef} onSubmit={enviar} className="relative grid gap-4 md:grid-cols-2">
      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Empresa
          <input
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium">
        <span>Seu nome <span aria-hidden="true">*</span></span>
        <input
          data-field="nome"
          className={field}
          placeholder="Seu nome"
          autoComplete="name"
          enterKeyHint="next"
          required
          aria-invalid={invalidFields.nome}
          aria-describedby={describedBy}
          maxLength={100}
          value={form.nome}
          onBlur={(e) => syncFieldValidity("nome", e.currentTarget)}
          onInvalid={(e) => syncFieldValidity("nome", e.currentTarget)}
          onChange={(e) => {
            setForm({ ...form, nome: e.target.value });
            if (invalidFields.nome) syncFieldValidity("nome", e.currentTarget);
          }}
          aria-label="Nome"
        />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        <span>WhatsApp com DDD <span aria-hidden="true">*</span></span>
        <input
          data-field="whatsapp"
          className={field}
          placeholder="WhatsApp com DDD"
          type="tel"
          autoComplete="tel"
          enterKeyHint="next"
          required
          aria-invalid={invalidFields.whatsapp}
          aria-describedby={describedBy}
          inputMode="tel"
          maxLength={20}
          value={form.whatsapp}
          onBlur={(e) => syncFieldValidity("whatsapp", e.currentTarget)}
          onInvalid={(e) => syncFieldValidity("whatsapp", e.currentTarget)}
          onChange={(e) => {
            setForm({ ...form, whatsapp: e.target.value });
            if (invalidFields.whatsapp) syncFieldValidity("whatsapp", e.currentTarget);
          }}
          aria-label="WhatsApp"
        />
      </label>
      <label className="grid gap-2 text-sm font-medium md:col-span-2">
        <span>Plano ou serviço <span aria-hidden="true">*</span></span>
        <select
          data-field="interesse"
          className={field}
          value={form.interesse}
          required
          aria-invalid={invalidFields.interesse}
          aria-describedby={describedBy}
          aria-label="Plano ou serviço"
          onBlur={(e) => syncFieldValidity("interesse", e.currentTarget)}
          onInvalid={(e) => syncFieldValidity("interesse", e.currentTarget)}
          onChange={(e) => {
            setForm({ ...form, interesse: e.target.value });
            syncFieldValidity("interesse", e.currentTarget);
          }}
        >
          <option value="">Qual plano ou serviço te interessa?</option>
          {interesses.map((i) => <option key={i} value={i}>{i}</option>)}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-medium md:col-span-2">
        <span>Mensagem (opcional)</span>
        <textarea
          data-field="mensagem"
          className={`${field} min-h-28`}
          placeholder="Conte um pouco do que você precisa (opcional)"
          aria-invalid={invalidFields.mensagem}
          aria-describedby={describedBy}
          maxLength={1000}
          value={form.mensagem}
          onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
          aria-label="Mensagem"
        />
      </label>
      <p id="lead-privacy" className="text-sm leading-relaxed text-muted-foreground md:col-span-2">Usaremos os dados para responder ao seu pedido e preparar uma proposta pelo WhatsApp. A mensagem é opcional: não envie documentos, senhas ou dados sensíveis. Este pedido não autoriza publicidade. Saiba sobre armazenamento e seus direitos na <Link to="/privacidade" className="underline underline-offset-4">Política de privacidade</Link>.</p>
      {erro && (
        <div
          id="lead-error"
          role="alert"
          className="feedback-enter flex flex-wrap items-center justify-between gap-3 rounded-xl border border-destructive/60 bg-destructive/15 px-4 py-3 text-sm text-foreground md:col-span-2"
        >
          <span>{erro}</span>
          <a
            href={whatsLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-neon-pink underline underline-offset-4"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            Falar pelo WhatsApp
          </a>
        </div>
      )}
      <Button type="submit" disabled={status === "sending"}
        className="neon-pulse min-h-11 h-auto whitespace-normal inline-flex items-center justify-center gap-2 rounded-full bg-neon px-7 py-3 font-semibold shadow-neon disabled:opacity-60 md:col-span-2 md:justify-self-start">
        {status === "sending" ? (
          <Loader2 className="h-5 w-5 motion-safe:animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-5 w-5" aria-hidden="true" />
        )}{" "}
        {status === "sending" ? "Enviando..." : "Quero ser chamado"}
      </Button>
    </form>
  );
}
