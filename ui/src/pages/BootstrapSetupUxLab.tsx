import type { ReactElement, ReactNode } from "react";
import { Loader2, ShieldCheck, Terminal, TriangleAlert } from "lucide-react";
import { BOOTSTRAP_FALLBACK_COMMAND } from "@/bootstrapSetup";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type LabFixtureKey =
  | "signed-out-private"
  | "signed-in-private"
  | "claiming"
  | "claim-error"
  | "claim-success"
  | "public-invite-only";

const FIXTURE_LABELS: Record<LabFixtureKey, string> = {
  "signed-out-private": "1 · authenticated/private — signed out (browser claim available)",
  "signed-in-private": "2 · authenticated/private — signed in (claim CTA primary)",
  claiming: "3 · authenticated/private — claim in flight",
  "claim-error": "4 · authenticated/private — claim error (e.g. 409 already claimed)",
  "claim-success": "5 · authenticated/private — claim succeeded, redirect pending",
  "public-invite-only": "6 · authenticated/public — invite-only (no browser claim)",
};

const FIXTURE_ORDER: LabFixtureKey[] = [
  "signed-out-private",
  "signed-in-private",
  "claiming",
  "claim-error",
  "claim-success",
  "public-invite-only",
];

function CliFallback({ hasActiveInvite }: { hasActiveInvite: boolean }) {
  return (
    <div className="mt-6 border-t border-border pt-5">
      <div className="flex items-center gap-2 text-sm font-medium">
        <Terminal className="size-4 text-muted-foreground" aria-hidden />
        <span>Preferisci completare la configurazione dall'host?</span>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        {hasActiveInvite
          ? "Un invito di inizializzazione è già attivo. Controlla i log di avvio di Paperclip per l'URL del primo amministratore, oppure esegui questo comando sull'host per ruotarlo:"
          : "Esegui questo comando sull'host che esegue Paperclip per stampare un URL di invito monouso per il primo amministratore:"}
      </p>
      <pre className="mt-3 overflow-x-auto rounded-md border border-border bg-muted/30 p-3 font-mono text-xs">
{BOOTSTRAP_FALLBACK_COMMAND}
      </pre>
    </div>
  );
}

function StateChrome({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-xl py-10">
      <Card className="block p-6">{children}</Card>
    </div>
  );
}

function SignedOutPrivate() {
  return (
    <StateChrome>
      <h1 className="text-xl font-semibold">Completa la configurazione di questo Paperclip</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Nessun amministratore ha ancora rivendicato questa istanza. Accedi o crea il tuo account Paperclip per diventarne il primo
        amministratore da questo browser.
      </p>
      <div className="mt-5">
        <Button asChild>
          <a href="/auth?next=/">Accedi / Crea un account</a>
        </Button>
      </div>
      <CliFallback hasActiveInvite={false} />
    </StateChrome>
  );
}

function SignedInPrivate() {
  return (
    <StateChrome>
      <h1 className="text-xl font-semibold">Completa la configurazione di questo Paperclip</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Nessun amministratore ha ancora rivendicato questa istanza. Rivendicala ora per diventare il primo amministratore e avviare la configurazione.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button>Rivendica questa istanza</Button>
        <span className="text-sm text-muted-foreground">
          Accesso effettuato come <span className="font-medium text-foreground">jane@appliance.local</span>
        </span>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Account sbagliato?{" "}
        <a href="/auth?next=/" className="underline underline-offset-2">
          Cambia account
        </a>
        .
      </p>
      <CliFallback hasActiveInvite={false} />
    </StateChrome>
  );
}

function ClaimingPrivate() {
  return (
    <StateChrome>
      <h1 className="text-xl font-semibold">Completa la configurazione di questo Paperclip</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Nessun amministratore ha ancora rivendicato questa istanza. Rivendicala ora per diventare il primo amministratore e avviare la configurazione.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button disabled>
          <Loader2 className="mr-2 size-4 animate-spin" aria-hidden />
          Rivendicazione in corso…
        </Button>
        <span className="text-sm text-muted-foreground">
          Accesso effettuato come <span className="font-medium text-foreground">jane@appliance.local</span>
        </span>
      </div>
      <CliFallback hasActiveInvite={false} />
    </StateChrome>
  );
}

function ClaimErrorPrivate() {
  return (
    <StateChrome>
      <h1 className="text-xl font-semibold">Completa la configurazione di questo Paperclip</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Nessun amministratore ha ancora rivendicato questa istanza. Rivendicala ora per diventare il primo amministratore e avviare la configurazione.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button>Rivendica questa istanza</Button>
        <span className="text-sm text-muted-foreground">
          Accesso effettuato come <span className="font-medium text-foreground">jane@appliance.local</span>
        </span>
      </div>
      <div
        role="alert"
        className="mt-4 flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
      >
        <TriangleAlert className="mt-0.5 size-4 flex-shrink-0" aria-hidden />
        <div>
          <p className="font-medium">Qualcun altro ha già rivendicato questa istanza.</p>
          <p className="mt-1 text-destructive/90">
            Aggiorna per accedere, oppure chiedi all'amministratore esistente di invitarti da{" "}
            <span className="font-mono">Impostazioni istanza → Accesso</span>.
          </p>
        </div>
      </div>
      <CliFallback hasActiveInvite={false} />
    </StateChrome>
  );
}

function ClaimSuccess() {
  return (
    <StateChrome>
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex size-9 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <ShieldCheck className="size-5" aria-hidden />
        </div>
        <div>
          <h1 className="text-xl font-semibold">Sei l'amministratore dell'istanza</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Configurazione completata. Ti portiamo all'avvio per creare la tua prima azienda…
          </p>
        </div>
      </div>
      <div className="mt-5 flex items-center gap-3">
        <Loader2 className="size-4 animate-spin text-muted-foreground" aria-hidden />
        <span className="text-sm text-muted-foreground">Reindirizzamento…</span>
      </div>
      <div className="mt-5">
        <Button asChild variant="outline">
          <a href="/">Vai alla dashboard</a>
        </Button>
      </div>
    </StateChrome>
  );
}

function PublicInviteOnly() {
  return (
    <StateChrome>
      <h1 className="text-xl font-semibold">Questo Paperclip attende il suo primo amministratore</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Questa istanza funziona in modalità solo su invito. L'operatore deve generare dall'host un URL di invito monouso per il
        primo amministratore. Una volta ottenuto il link, aprilo da questo browser per completare la configurazione.
      </p>
      <CliFallback hasActiveInvite />
      <p className="mt-4 text-xs text-muted-foreground">
        La rivendicazione dal browser è disattivata di proposito in modalità pubblica, così nessuno sulla rete può
        promuoversi da solo.
      </p>
    </StateChrome>
  );
}

const FIXTURE_BODIES: Record<LabFixtureKey, ReactElement> = {
  "signed-out-private": <SignedOutPrivate />,
  "signed-in-private": <SignedInPrivate />,
  claiming: <ClaimingPrivate />,
  "claim-error": <ClaimErrorPrivate />,
  "claim-success": <ClaimSuccess />,
  "public-invite-only": <PublicInviteOnly />,
};

export function BootstrapSetupUxLab() {
  return (
    <div className="bg-background min-h-screen pb-16">
      <header className="border-b border-border bg-muted/20">
        <div className="mx-auto max-w-3xl px-6 py-6">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">UX Lab</p>
          <h1 className="mt-1 text-2xl font-semibold">Stati di configurazione in attesa di inizializzazione</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Fixture per la schermata di inizializzazione in attesa in <span className="font-mono">CloudAccessGate</span>. Usato
            come specifica UX per{" "}
            <a className="underline underline-offset-2" href="/PAP/issues/PAP-10113">
              PAP-10113
            </a>{" "}
            e il riferimento di implementazione per{" "}
            <a className="underline underline-offset-2" href="/PAP/issues/PAP-10114">
              PAP-10114
            </a>
            . Il pulsante di rivendicazione nel browser compare solo quando{" "}
            <span className="font-mono">deploymentMode === &quot;authenticated&quot;</span> and{" "}
            <span className="font-mono">deploymentExposure === &quot;private&quot;</span>.
          </p>
        </div>
      </header>
      <main className="mx-auto max-w-3xl space-y-12 px-6 pt-10">
        {FIXTURE_ORDER.map((key) => (
          <section key={key} aria-labelledby={`lab-${key}`}>
            <h2
              id={`lab-${key}`}
              className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground"
            >
              {FIXTURE_LABELS[key]}
            </h2>
            <div className="rounded-lg border border-dashed border-border/70 bg-muted/10 p-2">
              {FIXTURE_BODIES[key]}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
