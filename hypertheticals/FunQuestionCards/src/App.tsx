import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

const colors = [
  { name: "Lavender", fill: "#C9B6FF", art: "#9169EF" },
  { name: "Lime", fill: "#DDF477", art: "#A1C626" },
  { name: "Pink", fill: "#FFAED3", art: "#EB67A4" },
  { name: "Orange", fill: "#FFAE79", art: "#F47D43" },
  { name: "Blue", fill: "#A8D8FF", art: "#61ACEA" },
  { name: "Yellow", fill: "#FFE37D", art: "#EDB633" },
  { name: "Mint", fill: "#8CE9BF", art: "#43BA91" },
  { name: "Coral", fill: "#FF9A93", art: "#E95B65" },
  { name: "Turquoise", fill: "#79E4E0", art: "#34B9B8" },
  { name: "Periwinkle", fill: "#A9B6FF", art: "#7184EA" },
  { name: "Fuchsia", fill: "#F3A2F5", art: "#D86BD8" },
  { name: "Peach", fill: "#FFD2AA", art: "#EF9F68" },
];

const shapes = [
  {
    id: "sparkle",
    name: "Sparkle",
    art: (
      <path d="M60 0c3 41 19 57 60 60-41 3-57 19-60 60C57 79 41 63 0 60 41 57 57 41 60 0Z" />
    ),
  },
  {
    id: "burst",
    name: "Burst",
    art: (
      <path
        transform="scale(.93)"
        d="m55 4 16 1 2 36 28-22 13 13-22 27 36 2v18l-36 2 22 27-13 13-28-22-2 36H53l-2-36-28 22-13-13 22-27L0 79V61l32-2L10 32l13-13 28 22Z"
      />
    ),
  },
  {
    id: "rings",
    name: "Rings",
    art: (
      <g fill="none" stroke="currentColor" strokeWidth="8">
        <circle cx="60" cy="60" r="54" />
        <circle cx="60" cy="60" r="37" />
        <circle cx="60" cy="60" r="20" />
      </g>
    ),
  },
  {
    id: "heart",
    name: "Heart",
    art: (
      <path d="M60 111 17 68C-15 35 23-2 48 20l12 11 12-11C97-2 135 35 103 68Z" />
    ),
  },
  {
    id: "bolt",
    name: "Bolt",
    art: <path d="M71 3 16 72h39l-9 45 58-72H65Z" />,
  },
  {
    id: "wave",
    name: "Wave",
    art: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="11"
        strokeLinecap="round"
        d="M8 30c20-28 32 28 52 0s32 28 52 0M8 60c20-28 32 28 52 0s32 28 52 0M8 90c20-28 32 28 52 0s32 28 52 0"
      />
    ),
  },
  {
    id: "flower",
    name: "Flower",
    art: (
      <path
        fillRule="evenodd"
        d="M60 28C44-13 9 13 31 43-12 36-8 82 33 77 12 113 52 132 60 92 68 132 108 113 87 77 128 82 132 36 89 43 111 13 76-13 60 28Zm0 17a15 15 0 1 0 0 30 15 15 0 0 0 0-30Z"
      />
    ),
  },
  { id: "none", name: "None", art: null },
] as const;

type Shape = (typeof shapes)[number]["id"];
type Card = {
  id: number;
  title: string;
  text: string;
  color: number;
  shape?: Shape;
};

function defaultShape(color: number): Shape {
  return shapes[color % 3].id;
}
const initialCards: Card[] = [
  {
    id: 3,
    title: "Smart Baby",
    text: "You are pregnant. Your doctor has told you about a new pill you can take that has the chance of your baby being up to 50% more intelligent. It could be 10%, 50%, or 0% but you have to be pregnant for 3x as long. Do you do it?",
    color: 2,
  },
  {
    id: 4,
    title: "Time Traveler",
    text: "A time traveler has come to you because he figured out how to go to the past. He proposes to you to have women be swapped out with five historical world leaders. This could be a good or bad world leader - including the possibility of one of the women being Hitler. Do you do it?",
    color: 0,
  },
];

function Icon({
  name,
  size = 20,
}: {
  name: "plus" | "shuffle" | "print" | "close" | "check";
  size?: number;
}) {
  const paths = {
    plus: <path d="M12 5v14M5 12h14" />,
    shuffle: (
      <>
        <path d="M3 6h2c4.5 0 5.5 12 11 12h5m-4-4 4 4-4 4M3 18h2c1.4 0 2.4-1.1 3.3-2.6M13 8.8C13.8 7.2 14.8 6 16 6h5m-4-4 4 4-4 4" />
      </>
    ),
    print: (
      <>
        <path d="M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
        <path d="M6 14h12v7H6zM18 12h.01" />
      </>
    ),
    close: <path d="m6 6 12 12M18 6 6 18" />,
    check: <path d="m5 12 4 4L19 6" />,
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function CardArt({
  shape,
  fill,
  className,
}: {
  shape: Shape;
  fill: string;
  className: string;
}) {
  const art = shapes.find((option) => option.id === shape)?.art;
  if (!art) return null;
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 120 120"
      style={{ color: fill }}
      fill="currentColor"
    >
      {art}
    </svg>
  );
}

const solidButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-ink bg-[#DDF477] px-4 py-2.5 text-sm font-extrabold shadow-[3px_3px_0_var(--color-ink)] transition hover:-translate-y-0.5 hover:bg-[#e8fa9b] active:translate-y-0.5 active:shadow-none";
const outlineButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-ink bg-[#FFFDF6] px-3.5 py-2 text-sm font-extrabold transition hover:bg-[#EEE5FF] disabled:cursor-not-allowed disabled:opacity-60";
const questionLimit = 1000;

function QuestionCard({ card, onEdit }: { card: Card; onEdit: () => void }) {
  const color = colors[card.color];
  const originalText = initialCards.some(
    (original) => original.id === card.id && original.text === card.text,
  );
  const isExtraLong = card.text.length > 500;
  const isLongest = card.text.length > 700;
  const textSize =
    card.text.length > 900
      ? "text-xs"
      : card.text.length > 700
        ? "text-[13px]"
        : card.text.length > 500
          ? "text-sm"
          : card.text.length > 400
            ? "text-[15px]"
            : card.text.length > 300
              ? "text-base"
              : card.text.length > 240
                ? "text-[19px]"
                : "text-[23px]";
  const spacing = isLongest
    ? "leading-[1.08] print:w-[125%] print:origin-left print:scale-x-[0.6] print:leading-none"
    : "leading-[1.12]";
  const printSize = isExtraLong
    ? "print:text-sm"
    : card.text.length > 300
      ? "print:text-sm"
      : card.text.length > 200
        ? "print:text-[17px]"
        : "";
  const titleSpacing = card.id === 4 ? "pb-2" : "pb-3";
  return (
    <article
      style={{ backgroundColor: color.fill }}
      className={`relative isolate flex aspect-[3/4] min-h-min min-w-0 flex-col overflow-hidden rounded-[18px] border-2 border-ink p-4 shadow-[4px_4px_0_var(--color-ink)] sm:p-5 print:h-[4in] print:min-h-0 print:w-[3in] print:break-inside-avoid print:shadow-none ${isExtraLong ? "print:p-3" : ""}`}
    >
      <CardArt
        shape={card.shape ?? defaultShape(card.color)}
        fill={color.art}
        className="pointer-events-none absolute -right-6 -bottom-6 h-36 w-36"
      />
      <div
        className={`relative flex items-start font-mono text-xs font-bold tracking-[.13em] ${titleSpacing}`}
      >
        <span className="max-w-full rounded-full border border-ink px-2 py-0.5 wrap-anywhere uppercase">
          {card.title}
        </span>
      </div>
      <p
        className={`${card.id === 4 ? "z-0" : "relative"} w-full wrap-anywhere font-display font-medium tracking-[-.038em] ${spacing} ${textSize} ${printSize} ${isExtraLong && !isLongest ? "print:leading-[1.08]" : ""}`}
      >
        {card.text}
      </p>
      <button
        type="button"
        onClick={onEdit}
        aria-label={`Edit ${card.title}`}
        title="Click to edit this card"
        className="absolute inset-0 cursor-pointer rounded-[16px] hover:shadow-[inset_0_0_0_1px_var(--color-ink)] focus-visible:outline-offset-[-4px] print:hidden"
      />
    </article>
  );
}

function CardEditor({
  card,
  nextColor,
  onClose,
  onSave,
  onDelete,
}: {
  card: Card | null;
  nextColor: number;
  onClose: () => void;
  onSave: (title: string, text: string, color: number, shape: Shape) => void;
  onDelete: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleInput = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState(card?.title ?? "");
  const [text, setText] = useState(card?.text ?? "");
  const [color, setColor] = useState(card?.color ?? nextColor);
  const [shape, setShape] = useState(
    card?.shape ?? defaultShape(card?.color ?? nextColor),
  );
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    titleInput.current?.focus();
    return () => element?.close();
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (title.trim() && text.trim())
      onSave(title.trim().toUpperCase(), text.trim(), color, shape);
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="editor-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-3xl border-2 border-ink bg-[#FFFDF6] p-6 text-ink shadow-[6px_6px_0_var(--color-ink)] backdrop:bg-[#191521]/45 sm:p-8"
    >
      <form onSubmit={submit} className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="editor-title"
            className="font-display text-3xl font-bold tracking-tight"
          >
            {card ? "Edit your card" : "Dream up a question"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-[#EEE5FF]"
          >
            <Icon name="close" />
          </button>
        </div>
        <div>
          <label htmlFor="card-title" className="mb-2 block text-sm font-bold">
            Card title
          </label>
          <input
            ref={titleInput}
            id="card-title"
            required
            maxLength={32}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Time Traveler"
            className="min-h-11 w-full rounded-xl border-2 border-ink bg-white px-3 text-base uppercase"
          />
        </div>
        <div>
          <label htmlFor="question" className="mb-2 block text-sm font-bold">
            Your hypothetical question
          </label>
          <textarea
            id="question"
            required
            maxLength={questionLimit}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="What if…"
            aria-describedby="question-limit"
            className="min-h-36 w-full resize-y rounded-xl border-2 border-ink bg-white p-3 text-base"
          />
          <p id="question-limit" className="text-right text-sm text-[#584D63]">
            {text.length}/{questionLimit} characters
          </p>
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-bold">
            Card color{" "}
            <span className="font-medium text-[#584D63]">
              · {colors[color].name}
            </span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {colors.map((option, index) => (
              <button
                key={option.name}
                type="button"
                aria-label={option.name}
                title={option.name}
                aria-pressed={color === index}
                onClick={() => setColor(index)}
                style={{ backgroundColor: option.fill }}
                className="grid size-11 place-items-center rounded-full border-2 border-ink aria-pressed:ring-2 aria-pressed:ring-ink aria-pressed:ring-offset-2"
              >
                {color === index && <Icon name="check" size={17} />}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-sm font-bold">Corner shape</legend>
          <div className="grid grid-cols-2 gap-2 min-[420px]:grid-cols-4">
            {shapes.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={shape === option.id}
                onClick={() => setShape(option.id)}
                style={
                  shape === option.id
                    ? { backgroundColor: colors[color].fill }
                    : undefined
                }
                className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border-2 border-ink bg-white px-1.5 py-2 text-sm font-bold hover:bg-[#EEE5FF] aria-pressed:shadow-[2px_2px_0_var(--color-ink)]"
              >
                {option.id === "none" ? (
                  <span aria-hidden="true">—</span>
                ) : (
                  <CardArt
                    shape={option.id}
                    fill="var(--color-ink)"
                    className="size-4 shrink-0"
                  />
                )}
                {option.name}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-wrap justify-end gap-3 pt-2">
          {card && (
            <button
              type="button"
              onClick={onDelete}
              className="mr-auto min-h-11 rounded-lg px-2 text-sm font-bold text-[#9B2550] hover:bg-[#FFE4EF]"
            >
              Delete card
            </button>
          )}
          <button type="button" onClick={onClose} className={outlineButton}>
            Cancel
          </button>
          <button
            type="submit"
            disabled={!title.trim() || !text.trim()}
            className={`${solidButton} disabled:cursor-not-allowed disabled:opacity-60`}
          >
            {card ? "Save changes" : "Add to deck"}
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default function App() {
  const [cards, setCards] = useState(initialCards);
  const [editor, setEditor] = useState<Card | "new" | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const nextId = useRef(5);

  function shuffle() {
    if (cards.length < 2) return;
    const reordered = [...cards];
    for (let i = reordered.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [reordered[i], reordered[j]] = [reordered[j], reordered[i]];
    }
    if (reordered.every((card, index) => card === cards[index]))
      reordered.push(reordered.shift()!);
    setCards(reordered);
    setAnnouncement((previous) =>
      previous === "Deck shuffled." ? "Deck shuffled again." : "Deck shuffled.",
    );
  }

  return (
    <>
      <header className="border-b-2 border-ink bg-[#FFFDF6] print:hidden">
        <div className="mx-auto flex min-h-[76px] max-w-[1232px] items-center justify-between gap-3 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-10 -rotate-6 place-items-center rounded-[10px] border-2 border-ink bg-[#C9B6FF] font-display text-[28px] leading-none font-bold shadow-[2px_2px_0_var(--color-ink)]"
            >
              ?
            </span>
            <span className="font-display text-[23px] font-bold tracking-[-.05em]">
              What If?
            </span>
          </div>
          <button
            type="button"
            disabled={!cards.length}
            onClick={() => window.print()}
            className={outlineButton}
          >
            <Icon name="print" size={17} /> Print deck
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-[1232px] px-5 pt-8 pb-12 sm:px-8 sm:pt-10 print:max-w-none print:p-0">
        <section aria-labelledby="deck-heading" className="mt-11 print:mt-0">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3 print:hidden">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2
                  id="deck-heading"
                  className="font-display text-[36px] leading-none font-bold tracking-[-.065em]"
                >
                  Your deck
                </h2>
                <span className="rounded-full border border-ink bg-[#EEE5FF] px-2.5 py-1 font-mono text-xs font-bold">
                  {cards.length} {cards.length === 1 ? "card" : "cards"}
                </span>
              </div>
              <p className="mt-2 text-sm font-medium text-[#584D63]">
                Pick a card and see where the conversation goes.
              </p>
            </div>
            <button
              type="button"
              onClick={shuffle}
              disabled={cards.length < 2}
              className={outlineButton}
            >
              <Icon name="shuffle" size={17} /> Shuffle
            </button>
          </div>
          <div className="grid gap-5 min-[530px]:grid-cols-2 min-[820px]:grid-cols-3 min-[1100px]:grid-cols-4 print:grid-cols-[repeat(2,3in)] print:justify-center print:gap-[0.2in]">
            {cards.map((card) => (
              <QuestionCard
                key={card.id}
                card={card}
                onEdit={() => setEditor(card)}
              />
            ))}
            <button
              type="button"
              onClick={() => setEditor("new")}
              className="group flex aspect-[3/4] w-full min-w-0 flex-col items-center justify-center rounded-[18px] border-2 border-dashed border-[#857493] bg-[#F8F1EC] px-4 py-6 text-center transition hover:border-ink hover:bg-[#EEE5FF] print:hidden"
            >
              <span className="mb-4 grid size-14 place-items-center rounded-full border-2 border-ink bg-[#DDF477] shadow-[3px_3px_0_var(--color-ink)] transition group-hover:-translate-y-1">
                <Icon name="plus" size={26} />
              </span>
              <span className="font-display text-[23px] font-medium tracking-tight">
                Add a card
              </span>
              <span className="mt-1 text-sm font-medium text-[#584D63]">
                What are you wondering?
              </span>
            </button>
          </div>
          <p className="mt-7 text-sm text-[#584D63] print:hidden">
            Cards print at 3 × 4 in. Edits last until you reload this page.
          </p>
        </section>
        <p role="status" className="sr-only">
          {announcement}
        </p>
      </main>
      {editor && (
        <CardEditor
          card={editor === "new" ? null : editor}
          nextColor={cards.length % colors.length}
          onClose={() => setEditor(null)}
          onSave={(title, text, color, shape) => {
            if (editor === "new") {
              const id = nextId.current++;
              setCards((previous) => [
                ...previous,
                { id, title, text, color, shape },
              ]);
              setAnnouncement("New card added.");
            } else {
              setCards((previous) =>
                previous.map((card) =>
                  card.id === editor.id
                    ? { ...card, title, text, color, shape }
                    : card,
                ),
              );
              setAnnouncement("Card updated.");
            }
            setEditor(null);
          }}
          onDelete={() => {
            if (editor !== "new") {
              setCards((previous) =>
                previous.filter((card) => card.id !== editor.id),
              );
              setAnnouncement("Card deleted.");
            }
            setEditor(null);
          }}
        />
      )}
    </>
  );
}
