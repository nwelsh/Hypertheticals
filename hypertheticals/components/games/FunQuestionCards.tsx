"use client";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { supabase } from "@/lib/supabase";

const colors = [
  {
    name: "Lavender",
    fill: "#C9B6FF",
    art: "#9169EF",
    darkFill: "#514477",
    darkArt: "#C9B6FF",
  },
  {
    name: "Lime",
    fill: "#DDF477",
    art: "#A1C626",
    darkFill: "#2d5733",
    darkArt: "#DDF477",
  },
  {
    name: "Pink",
    fill: "#FFAED3",
    art: "#EB67A4",
    darkFill: "#694052",
    darkArt: "#FFAED3",
  },
  {
    name: "Orange",
    fill: "#FFAE79",
    art: "#F47D43",
    darkFill: "#704832",
    darkArt: "#FFAE79",
  },
  {
    name: "Blue",
    fill: "#A8D8FF",
    art: "#61ACEA",
    darkFill: "#354F6B",
    darkArt: "#A8D8FF",
  },
  {
    name: "Yellow",
    fill: "#FFE37D",
    art: "#EDB633",
    darkFill: "#68572D",
    darkArt: "#FFE37D",
  },
  {
    name: "Mint",
    fill: "#8CE9BF",
    art: "#43BA91",
    darkFill: "#345B4B",
    darkArt: "#8CE9BF",
  },
  {
    name: "Coral",
    fill: "#FF9A93",
    art: "#E95B65",
    darkFill: "#704348",
    darkArt: "#FF9A93",
  },
  {
    name: "Turquoise",
    fill: "#79E4E0",
    art: "#34B9B8",
    darkFill: "#315B5C",
    darkArt: "#79E4E0",
  },
  {
    name: "Periwinkle",
    fill: "#A9B6FF",
    art: "#7184EA",
    darkFill: "#424D79",
    darkArt: "#A9B6FF",
  },
  {
    name: "Fuchsia",
    fill: "#F3A2F5",
    art: "#D86BD8",
    darkFill: "#68416A",
    darkArt: "#F3A2F5",
  },
  {
    name: "Peach",
    fill: "#FFD2AA",
    art: "#EF9F68",
    darkFill: "#70513D",
    darkArt: "#FFD2AA",
  },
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
  is_seed?: boolean;
};

function defaultShape(color: number): Shape {
  return shapes[color % 3].id;
}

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
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-ink border-ink dark:border-white bg-[#DDF477] px-4 py-2.5 text-sm font-extrabold shadow-[3px_3px_0_var(--color-ink)] transition hover:-translate-y-0.5 hover:bg-[#e8fa9b] active:translate-y-0.5 active:shadow-none";
const outlineButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-ink border-ink dark:border-white bg-[#FFFDF6] px-3.5 py-2 text-sm font-extrabold transition hover:bg-[#EEE5FF] disabled:cursor-not-allowed disabled:opacity-60";
const questionLimit = 1000;

function QuestionCard({
  card,
  onEdit,
  lowInk,
}: {
  card: Card;
  onEdit: () => void;
  lowInk: boolean;
}) {
  const color = colors[card.color];
  const originalText = card.is_seed === true;
  const isExtraLong = card.text.length > 500;
  const isLongest = card.text.length > 700;
  const textSize = isExtraLong
    ? "text-[16px]"
    : card.text.length > 400
      ? "text-[16px]"
      : card.text.length > 300
        ? "text-[24px]"
        : originalText && card.id === 3
          ? "text-[23px]"
          : card.text.length > 240
            ? "text-[22px]"
            : "text-[23px]";
  const spacing = isLongest
    ? "leading-[1.08] print:w-[125%] print:origin-left print:scale-x-[0.8] print:leading-none"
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
      style={
        {
          "--card-fill": color.fill,
          "--card-art": color.art,
          "--card-dark-fill": color.darkFill,
          "--card-dark-art": color.darkArt,
        } as React.CSSProperties
      }
      className={`relative isolate flex aspect-[3/4] min-h-min min-w-0 flex-col overflow-hidden rounded-[18px] border-2 border-ink border-ink dark:border-white p-4 shadow-[4px_4px_0_var(--color-ink)] sm:p-5 print:h-[4in] print:min-h-0 print:w-[3in] print:break-inside-avoid print:shadow-none bg-[var(--card-fill)] dark:bg-[var(--card-dark-fill)]
dark:[--card-art:var(--card-dark-art)]
dark:text-[#FFFDF6]${
        lowInk ? "print:!bg-white print:border-[var(--print-accent)]" : ""
      } ${isExtraLong ? "print:p-3" : ""}`}
    >
      <CardArt
        shape={card.shape ?? defaultShape(card.color)}
        fill="var(--card-art)"
        className="pointer-events-none absolute -right-6 -bottom-6 h-36 w-36"
      />
      <div
        className={`relative flex items-start font-mono text-xs font-bold tracking-[.13em] ${titleSpacing}`}
      >
        <span className="max-w-full rounded-full border border-ink border-ink dark:border-white px-2 py-0.5 wrap-anywhere uppercase">
          {card.title}
        </span>
      </div>
      <p
        className={`relative z-10 w-full min-h-0 wrap-anywhere font-display font-medium tracking-[-.038em] ${spacing} ${textSize} ${printSize} ${isExtraLong && !isLongest ? "print:leading-[1.08]" : ""}`}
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
  onSave: (
    title: string,
    text: string,
    color: number,
    shape: Shape,
  ) => void | Promise<void>;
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
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-3xl border-2 border-ink border-ink dark:border-white bg-[#FFFDF6] p-6 text-ink shadow-[6px_6px_0_var(--color-ink)] backdrop:bg-[#191521]/45 sm:p-8"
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
            className="min-h-11 w-full rounded-xl border-2 border-ink border-ink dark:border-white bg-white px-3 text-base uppercase"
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
            className="min-h-36 w-full resize-y rounded-xl border-2 border-ink border-ink dark:border-white bg-white p-3 text-base"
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
                className="grid size-11 place-items-center rounded-full border-2 border-ink border-ink dark:border-white aria-pressed:ring-2 aria-pressed:ring-ink aria-pressed:ring-offset-2"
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
                className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border-2 border-ink border-ink dark:border-white bg-white px-1.5 py-2 text-sm font-bold hover:bg-[#EEE5FF] aria-pressed:shadow-[2px_2px_0_var(--color-ink)]"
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
          {/* {card && (
            <button
              type="button"
              onClick={onDelete}
              className="mr-auto min-h-11 rounded-lg px-2 text-sm font-bold text-[#9B2550] hover:bg-[#FFE4EF]"
            >
              Delete card
            </button>
          )} */}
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
  const [cards, setCards] = useState<Card[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editor, setEditor] = useState<Card | "new" | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [mode, setMode] = useState<"edit" | "shuffle">("edit");
  const [lowInk, setLowInk] = useState(false);

  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  const activeCard = activeCardIndex === null ? null : cards[activeCardIndex];
  function showNextCard() {
    setActiveCardIndex((current) =>
      current === null ? 0 : Math.min(current + 1, cards.length - 1),
    );
  }

  function showPreviousCard() {
    setActiveCardIndex((current) =>
      current === null ? 0 : Math.max(current - 1, 0),
    );
  }

  function enterShuffleMode() {
    if (!cards.length) return;
    setActiveCardIndex(0);
    setMode("shuffle");
  }

  function enterEditMode() {
    setActiveCardIndex(null);
    setMode("edit");
  }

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
    setMode("shuffle");
    setActiveCardIndex(0);
  }

  useEffect(() => {
    async function loadCards() {
      const { data, error } = await supabase
        .from("cards")
        .select("*")
        .order("id", { ascending: true });

      if (error) {
        console.error("Error loading cards:", error);
        setAnnouncement("Could not load cards. Please refresh.");
        setIsLoading(false);
        return;
      }

      const loadedCards: Card[] = data.map((row) => ({
        id: Number(row.id),
        title: row.title,
        text: row.text,
        color: row.color,
        shape: (row.shape as Shape | null) ?? defaultShape(row.color),
        is_seed: row.is_seed,
      }));

      setCards(loadedCards);
      setIsLoading(false);
    }

    loadCards();
  }, []);

  return (
    <>
      <main className="mx-auto max-w-[1232px] px-5 pt-8 pb-12 sm:px-8 sm:pt-10 print:max-w-none print:p-0">
        <section aria-labelledby="deck-heading" className="mt-11 print:mt-0">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3 print:hidden">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2
                  id="deck-heading"
                  className="font-display text-[36px] leading-none font-bold tracking-[-.065em]"
                >
                  HYPERTHETICALS
                </h2>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  alignContent: "flex-start",
                  flexDirection: "row",
                  justifyContent: "center",
                  gap: "12px",
                  paddingTop: "8px",
                }}
                className="text-sm font-bold tracking-[.13em]"
              >
                <div className="inline-flex rounded-xl border-2 border-ink border-ink dark:border-white bg-[#FFFDF6] p-1 shadow-[3px_3px_0_var(--color-ink)] ">
                  <button
                    type="button"
                    onClick={enterEditMode}
                    aria-pressed={mode === "edit"}
                    className={`rounded-lg px-4 py-2 text-sm font-extrabold transition ${
                      mode === "edit"
                        ? "bg-[#DDF477] shadow-sm"
                        : "hover:bg-[#EEE5FF]"
                    }`}
                  >
                    EDIT
                  </button>

                  <button
                    type="button"
                    onClick={enterShuffleMode}
                    aria-pressed={mode === "shuffle"}
                    className={`rounded-lg px-4 py-2 text-sm font-extrabold transition ${
                      mode === "shuffle"
                        ? "bg-[#DDF477] shadow-sm"
                        : "hover:bg-[#EEE5FF]"
                    }`}
                  >
                    VIEW
                  </button>
                </div>

                <button
                  type="button"
                  onClick={shuffle}
                  disabled={cards.length < 2}
                  className={[
                    outlineButton,
                    " border-2 border-ink dark:border-white shadow-[3px_3px_0_var(--color-ink)] text-md rounded-lg px-4 py-3 font-extrabold transition hover:bg-[#EEE5FF] disabled:cursor-not-allowed disabled:opacity-60",
                  ].join(" ")}
                >
                  <Icon name="shuffle" size={17} /> SHUFFLE
                </button>
              </div>
            </div>
          </div>
          {isLoading ? (
            <p className="py-12 text-center font-bold">Loading cards...</p>
          ) : mode === "edit" ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {cards.map((card, index) => (
                <QuestionCard
                  key={card.id}
                  card={card}
                  onEdit={() => setEditor(card)}
                  lowInk={lowInk}
                />
              ))}
              <button
                type="button"
                onClick={() => setEditor("new")}
                className="group flex aspect-[3/4] w-full min-w-0 flex-col items-center justify-center rounded-[18px] border-2 border-dashed border-[#857493] border-ink dark:border-white bg-[#F8F1EC] px-4 py-6 text-center transition hover:border-ink hover:bg-[#EEE5FF] print:hidden"
              >
                <span className="mb-4 grid size-14 place-items-center rounded-full border-2 border-ink border-ink dark:border-white bg-[#DDF477] shadow-[3px_3px_0_var(--color-ink)] transition group-hover:-translate-y-1">
                  <Icon name="plus" size={26} />
                </span>
                <span className="font-display text-[23px] font-medium tracking-tight">
                  ADD YOUR OWN
                </span>
              </button>
            </div>
          ) : null}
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
          onSave={async (title, text, color, shape) => {
            if (editor === "new") {
              const { data, error } = await supabase
                .from("cards")
                .insert({
                  title,
                  text,
                  color,
                  shape,
                  is_seed: false,
                })
                .select()
                .single();

              if (error) {
                console.error("Error adding card:", error);
                setAnnouncement("Could not add card. Please try again.");
                return;
              }

              const newCard: Card = {
                id: Number(data.id),
                title: data.title,
                text: data.text,
                color: data.color,
                shape: (data.shape as Shape | null) ?? defaultShape(data.color),
                is_seed: data.is_seed,
              };

              setCards((previous) => [...previous, newCard]);
              setAnnouncement("New card added.");
            } else {
              const { data, error } = await supabase
                .from("cards")
                .update({ title, text, color, shape })
                .eq("id", editor.id)
                .select()
                .single();

              if (error) {
                console.error("Error updating card:", error);
                setAnnouncement("Could not update card. Please try again.");
                return;
              }

              const updatedCard: Card = {
                id: Number(data.id),
                title: data.title,
                text: data.text,
                color: data.color,
                shape: (data.shape as Shape | null) ?? defaultShape(data.color),
                is_seed: data.is_seed,
              };

              setCards((previous) =>
                previous.map((card) =>
                  card.id === updatedCard.id ? updatedCard : card,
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
      <header className="flex items-end border-b-2 border-ink border-ink dark:border-white bg-[#FFFDF6] print:hidden pb-4 pl-16">
        <div className="flex items-center gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm font-bold">
            <input
              type="checkbox"
              checked={lowInk}
              onChange={(event) => setLowInk(event.target.checked)}
              className="size-4 accent-[#9169EF]"
            />
            Less ink
          </label>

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
      {activeCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={enterEditMode}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="active-card-title"
            style={
              {
                "--card-fill": colors[activeCard.color].fill,
                "--card-dark-fill": colors[activeCard.color].darkFill,
                backgroundColor: "var(--card-fill)",
              } as React.CSSProperties
            }
            className="relative w-full max-w-2xl rounded-2xl border-2 border-ink border-ink dark:border-white p-6 shadow-xl sm:p-10 dark:[--card-fill:var(--card-dark-fill)]
dark:text-[#FFFDF6]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={enterEditMode}
              className="absolute right-5 top-5 text-2xl"
              aria-label="Close"
            >
              ×
            </button>

            <p className="mb-1 text-xs font-bold uppercase tracking-widest mt-2">
              {activeCardIndex! + 1} of {cards.length}
            </p>

            <h2
              id="active-card-title"
              className="mb-6 font-display text-md font-bold uppercase tracking-widest"
            >
              {activeCard.title}
            </h2>

            <p className="max-h-[55vh] overflow-y-auto whitespace-pre-wrap font-display text-xl font-medium leading-relaxed sm:text-2xl">
              {activeCard.text}
            </p>

            <div className="mt-8 flex items-center justify-between gap-4">
              <button
                onClick={showPreviousCard}
                disabled={activeCardIndex === 0}
                className="rounded-lg border-2 border-ink border-ink dark:border-white px-5 py-3 font-bold disabled:opacity-30"
              >
                Previous
              </button>

              <button
                onClick={showNextCard}
                disabled={activeCardIndex === cards.length - 1}
                className="rounded-lg bg-ink px-5 py-3 font-bold text-white disabled:opacity-30"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
