# CLAUDE.md

Istruzioni per Claude Code su questo repository.

## Cos'è questo repository

Fork italiano di [paperclipai/paperclip](https://github.com/paperclipai/paperclip), clonato il 21 luglio 2026.
Rispetto all'upstream **è cambiato solo il testo visibile all'utente nella UI**, tradotto in italiano.
Nessuna modifica alla logica, alle API, agli schemi dati o alla struttura del codice.

Uso personale, non destinato a essere ricontribuito a monte.

## Stack

- Monorepo **pnpm** (`pnpm@9.15.4`), workspace: `packages/*`, `server`, `ui`, `cli`
- UI: React + TypeScript + Vite + Tailwind + shadcn/ui, in `ui/`
- i18n presente (`i18next`, `ui/src/i18n/`) ma **quasi inutilizzato**: contiene 3 stringhe
- Test: Vitest

## Comandi

```bash
pnpm install
pnpm dev          # dev server con watch
pnpm dev:once     # avvio singolo
pnpm build
pnpm typecheck
pnpm test
```

## Cosa è stato tradotto, e come

Ambito: i 431 file `.tsx` non-test sotto `ui/src/`. La traduzione è avvenuta in **due passate**.

**Passata 1** — testo dei tag JSX + attributi visibili (title, label, placeholder, aria-*, …):

| | |
|---|---|
| Stringhe uniche tradotte | 4.469 |
| Occorrenze sostituite | 6.171 |
| Termini tecnici lasciati in inglese | 254 |

**Passata 2** — stringhe dentro espressioni JS che la passata 1 non vedeva (rami di ternari/`&&`, template literal con `${}`):

| | |
|---|---|
| Stringhe uniche tradotte | 1.500 |
| Occorrenze sostituite | 1.925 |
| Escluse come CSS/logica/codice | ~550 (className, comparazioni `===`, JSON, comandi CLI) |

**Extra:** `formatCents` in `ui/src/lib/utils.ts` è stato cambiato da `$` (en-US) a **€ (it-IT)** → `0,00 €`. Nota: **non converte** l'importo, i valori restano in USD.

Glossari (fonte di verità, per ritradurre/correggere si modifica qui e si riapplica):
- `.glossario-traduzione/` — passata 1 (12 file JSON)
- `.glossario-traduzione-pass2/` — passata 2 (stringhe + template con segnaposto `{0}`)

### Note tecniche della passata 2

- Estrazione via AST che accetta una stringa solo se è in **posizione di render** (ramo di un ternario/`&&` dentro un `JSXExpressionContainer`), scartando comparazioni (`x === "system"`), argomenti di funzione, chiavi di oggetti e — soprattutto — qualsiasi stringa il cui attributo è `className`/`class`/`style` (lì stanno le classi Tailwind).
- I **template literal** sono normalizzati con segnaposto (`` `${a}% of ${b}` `` → `"{0}% of {1}"`), tradotti mantenendo/riordinando i `{n}`, e ricostruiti reinserendo le espressioni originali. L'ordine delle parole in italiano può differire dall'inglese: è gestito riordinando i `{n}`.
- **Trappola dei suffissi plurali**: pattern come `` `${n} run${n === 1 ? "" : "s"}` `` hanno un segnaposto che è il suffisso inglese "s"/"". In italiano non si può riusare: sono stati tradotti al plurale fisso ("{0} esecuzioni") eliminando quel segnaposto. Mai riusare lo stesso `{n}` due volte: duplica l'espressione JS e ne altera la struttura.
- Verifica finale: oltre al parsing di tutti i 431 file, un confronto AST che tratta ogni stringa/template come **blocco opaco** conferma che il codice attorno è rimasto identico all'originale (431/431).

### Metodo (importante se devi rifare l'operazione)

Non è stato usato un find-replace. La pipeline era:

1. **Estrazione via AST** (`@babel/parser` + `@babel/traverse`), non regex. Solo due tipi di nodo:
   - `JSXText` (testo tra tag)
   - `JSXAttribute` con `StringLiteral`, limitato a una allowlist di prop visibili all'utente
     (`title`, `label`, `placeholder`, `description`, `alt`, `aria-*`, …)
   Esclusi esplicitamente `className`, `id`, `key`, `href`, `data-testid`, `variant`, ecc.
2. **Sostituzione per offset esatti**, applicata dal fondo del file verso l'inizio.
3. **Verifica**: confronto dello "scheletro" AST originale vs tradotto — deve risultare **identico**.

### Trappole incontrate (non ripeterle)

- **Regex sul JSX non funziona**: i generics TypeScript (`useState<Foo>`) vengono scambiati per tag.
- **Offset UTF-16 vs code point**: Babel conta in unità UTF-16, Python in code point. Con caratteri
  fuori dal BMP gli offset slittano. Lo script di sostituzione **deve girare in Node**, non in Python.
- **Gli attributi JSX non supportano gli escape con backslash**: un apostrofo italiano
  (`un'esecuzione`) dentro un attributo delimitato da `'` chiude la stringa. Va usata l'entità `&apos;`.
- **Babel decodifica le entità HTML** in `JSXText.value`, il sorgente no. Per i nodi di testo vanno
  registrati gli offset del nodo **completo** e ricostruiti gli spazi dal grezzo, altrimenti le
  lunghezze non tornano.
- **Caratteri critici in JSX** (`<` `>` `{` `}`) in una traduzione vanno codificati come entità.

## Convenzioni di traduzione

Mantenuti in inglese (uso corrente tra sviluppatori italiani, o nomi propri di concetti del prodotto):

`workspace`, `pipeline`, `skill`, `plugin`, `adapter`, `gateway`, `repo`, `branch`, `commit`,
`worktree`, `token`, `runtime`, `sandbox`, `vault`, `heartbeat`, `issue`, `backlog`, `log`,
`prompt`, `frontmatter`, `slug`, `namespace`, `endpoint`, `provider`, `lease`, `snapshot`

Tradotti in modo coerente:

| EN | IT |
|---|---|
| Agent | Agente |
| Company | Azienda |
| Project | Progetto |
| Task | Attività |
| Run | Esecuzione |
| Secret | Segreto |
| Approval | Approvazione |
| Inbox | Posta in arrivo |
| Board | Bacheca / consiglio (a seconda del contesto) |
| Responsible | Responsabile |
| Blocker | Elemento bloccante |
| Case | Caso |
| Stage | Fase |

Registro: forma cortese ma diretta, seconda persona singolare (`Seleziona`, `Scegli`, `Riprova`).

## Regole per lavorare qui

- **Non tradurre** identificatori, chiavi i18n, nomi di rotte, classi CSS, `data-testid`, valori di
  enum, chiavi di query o qualsiasi stringa confrontata a runtime. Tradurre solo ciò che viene reso.
- I test **non** verificano il testo visibile (zero occorrenze di `getByText`/`getByLabelText`),
  quindi tradurre non li rompe. Se aggiungi test, non ancorarli al testo italiano.
- Aggiornando da upstream i conflitti saranno estesi: la strategia consigliata è riprendere i file
  upstream e **riapplicare il glossario**, non risolvere i conflitti a mano.
- Le stringhe non ancora tradotte compaiono in inglese: è il comportamento previsto, non un bug.

## Limiti noti

- La UI **non è internazionalizzata**: le stringhe italiane sono hardcoded nei `.tsx`. Non esiste un
  interruttore per tornare all'inglese. Volendo l'inglese, si riparte dall'upstream.
- Documentazione (`doc/`, `docs/`, `README.md`, ecc.), commenti nel codice, messaggi del server e
  output della CLI sono rimasti **in inglese**: fuori ambito per scelta.
- I file `.tsx` di test non sono stati toccati.
