import type { ReactNode } from "react";
import { ResponsibleUserDenialNotice } from "@/components/ResponsibleUserDenialNotice";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

/**
 * UX lab for PAP-12462 (P7): run "on behalf of {user}" surfacing + responsible-user
 * denial copy. Renders before/after of both surfaces with real design tokens so the
 * states can be captured for UX review. Route: /ux-lab/responsible-user-denial
 */

function LabSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border/70 bg-background/85 p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">{children}</div>
    </section>
  );
}

function BeforeAfter({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <div className="text-(length:--text-micro) font-semibold uppercase tracking-(--tracking-caps) text-muted-foreground">
        {label}
      </div>
      <Card className="block border-border/60 p-3">{children}</Card>
    </div>
  );
}

/** A faithful copy of a run ledger row header (see IssueRunLedger.tsx). */
function RunLedgerRow({
  onBehalfOf,
  denial,
}: {
  onBehalfOf?: string | null;
  denial?: ReactNode;
}) {
  return (
    <article className="space-y-1.5 rounded-lg border border-border/60 px-3 py-2 text-xs text-muted-foreground">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-medium text-foreground">Esegui</span>
        <span className="min-w-0 max-w-full truncate font-mono text-foreground">a1b2c3d4</span>
        <span>di CodexCoder</span>
        {onBehalfOf ? (
          <span className="min-w-0 max-w-full truncate text-muted-foreground">
            per conto di <span className="text-foreground">{onBehalfOf}</span>
          </span>
        ) : null}
        <span className="rounded-md border border-border px-1.5 py-0.5 text-(length:--text-micro) capitalize text-muted-foreground">
          {denial ? "Fallito" : "Riuscito"}
        </span>
        <span className="ml-auto shrink-0">2 min fa</span>
      </div>
      <div className="grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
        <div className="min-w-0">
          <span className="text-foreground">Trascorso</span> 1m 4s
        </div>
        <div className="min-w-0">
          <span className="text-foreground">Ultima azione utile</span> 2 min fa
        </div>
        <div className="min-w-0">
          <span className="text-foreground">Ferma</span> {denial ? "Negato" : "Completato"}
        </div>
      </div>
      {denial}
    </article>
  );
}

/** A faithful copy of the run-detail header identity block (see AgentDetail.tsx RunDetail). */
function RunDetailHeader({ onBehalfOf, denial }: { onBehalfOf?: string | null; denial?: ReactNode }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold text-foreground">Esecuzione a1b2c3d4</span>
        <span className="rounded-md border border-border px-1.5 py-0.5 text-(length:--text-micro) capitalize text-muted-foreground">
          {denial ? "fallito" : "riuscito"}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-(length:--text-micro) text-muted-foreground">
        <span className="rounded bg-muted px-1.5 py-0.5 text-(length:--text-nano) font-medium uppercase tracking-wide">
          codex local
        </span>
        <span>anthropic/claude-opus-4-8</span>
      </div>
      {onBehalfOf ? (
        <div className="text-xs text-muted-foreground">
          Per conto di <span className="text-foreground">{onBehalfOf}</span>
        </div>
      ) : null}
      {denial}
    </div>
  );
}

export function ResponsibleUserDenialUxLab() {
  return (
    <div className="min-h-screen bg-muted/20 p-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <header>
          <div className="text-(length:--text-micro) font-semibold uppercase tracking-(--tracking-caps) text-muted-foreground">
            PAP-12462 · P7
          </div>
          <h1 className="mt-1 text-xl font-semibold text-foreground">
            Visualizzazione del «per conto di» nell'esecuzione + testo di rifiuto
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Confronto prima/dopo delle due superfici di esecuzione e dei quattro stati legati al rifiuto.
          </p>
        </header>

        <LabSection
          title="1 · Identità dell'esecuzione — «per conto di {user}»"
          description="Un'esecuzione che agisce per conto di una persona ora indica quell'utente sia nel registro esecuzioni della issue sia nell'intestazione del dettaglio."
        >
          <BeforeAfter label="Prima — registro delle esecuzioni">
            <RunLedgerRow />
          </BeforeAfter>
          <BeforeAfter label="Dopo — registro delle esecuzioni">
            <RunLedgerRow onBehalfOf="Ada Lovelace" />
          </BeforeAfter>
          <BeforeAfter label="Prima — dettaglio dell'esecuzione">
            <RunDetailHeader />
          </BeforeAfter>
          <BeforeAfter label="Dopo — dettaglio dell'esecuzione">
            <RunDetailHeader onBehalfOf="Ada Lovelace" />
          </BeforeAfter>
        </LabSection>

        <LabSection
          title="2 · Stato di rifiuto — utente responsabile non autorizzato"
          description="L'agente è autorizzato, ma l'utente per conto del quale agisce l'esecuzione non lo è. È diverso da un semplice errore di permesso mancante dell'agente."
        >
          <BeforeAfter label="Prima — testo di errore generico">
            <div className="text-xs">
              <span className="text-red-600 dark:text-red-400">
                Vietato: azione non consentita
              </span>
              <span className="ml-1 text-muted-foreground">(RESPONSIBLE_USER_UNAUTHORIZED)</span>
            </div>
          </BeforeAfter>
          <BeforeAfter label="Dopo — testo di rifiuto con indicazioni">
            <ResponsibleUserDenialNotice
              code="RESPONSIBLE_USER_UNAUTHORIZED"
              userName="Ada Lovelace"
            />
          </BeforeAfter>
        </LabSection>

        <LabSection
          title="3 · Stato di rifiuto — l'agente non ha il permesso (invariato)"
          description="Un rifiuto che NON è un codice utente-responsabile mantiene il testo di errore generico esistente, senza avviso sull'utente responsabile."
        >
          <BeforeAfter label="Errore: l'agente non ha il permesso">
            <div className="text-xs">
              <span className="text-red-600 dark:text-red-400">
                Vietato: l'agente non è autorizzato a compiere questa azione
              </span>
              <span className="ml-1 text-muted-foreground">(deny_missing_membership)</span>
            </div>
          </BeforeAfter>
          <BeforeAfter label="Nessun avviso sull'utente responsabile visualizzato">
            <div className="text-xs text-muted-foreground">
              L'avviso di rifiuto per utente responsabile è volutamente assente per i codici non relativi all'utente responsabile.
            </div>
          </BeforeAfter>
        </LabSection>

        <LabSection
          title="4 · Stato di rifiuto — utente responsabile non disponibile"
          description="L'utente per conto del quale agisce questa esecuzione è stato rimosso o disattivato. Induce l'agente a contrassegnare il lavoro come bloccato."
        >
          <BeforeAfter label="Prima — testo di errore generico">
            <div className="text-xs">
              <span className="text-red-600 dark:text-red-400">
                Vietato: utente responsabile non disponibile
              </span>
              <span className="ml-1 text-muted-foreground">(RESPONSIBLE_USER_UNAVAILABLE)</span>
            </div>
          </BeforeAfter>
          <BeforeAfter label="Dopo — testo di rifiuto con indicazioni">
            <ResponsibleUserDenialNotice
              code="RESPONSIBLE_USER_UNAVAILABLE"
              userName="Grace Hopper"
            />
          </BeforeAfter>
        </LabSection>

        <LabSection
          title="Nel contesto — rifiuto all'interno di una riga di registro di un'esecuzione fallita"
          description="Come si legge l'avviso all'interno di una riga di esecuzione nella cronologia della issue."
        >
          <BeforeAfter label="Non autorizzato">
            <RunLedgerRow
              onBehalfOf="Ada Lovelace"
              denial={
                <ResponsibleUserDenialNotice
                  code="RESPONSIBLE_USER_UNAUTHORIZED"
                  userName="Ada Lovelace"
                />
              }
            />
          </BeforeAfter>
          <BeforeAfter label="Non disponibile">
            <RunLedgerRow
              onBehalfOf="Grace Hopper"
              denial={
                <ResponsibleUserDenialNotice
                  code="RESPONSIBLE_USER_UNAVAILABLE"
                  userName="Grace Hopper"
                />
              }
            />
          </BeforeAfter>
        </LabSection>

        <p className={cn("text-center text-(length:--text-micro) text-muted-foreground")}>
          Il testo proviene dal file condiviso <code>describeResponsibleUserDenial</code> contratto.
        </p>
      </div>
    </div>
  );
}
