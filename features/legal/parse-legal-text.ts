export type LegalBlock = {
  /** "1.1", "12)", "a)": exactly as written in the document. */
  marker?: string;
  /** 0 for paragraphs and main clauses, 1 and 2 for lists inside them. */
  level: 0 | 1 | 2;
  /** The word a "Word – meaning" line explains. */
  term?: string;
  text: string;
};

export type LegalSection = { id: string; number?: string; title?: string; blocks: LegalBlock[] };

const NUMBERED_TITLE = /^(\d+)\.\s+(.+)$/;
const SUB_CLAUSE = /^(\d+(?:\.\d+)+(?:\s*\))?)\s*(.*)$/;
const CLAUSE = /^(\d+\))\s*(.*)$/;
const LETTER = /^(\p{L}\)|\p{Lu}\.(?=\s*\p{L}))\s*(.*)$/u;
const LIST_NUMBER = /^(\d+\.)\s*(\D.*)$/;
const DEFINITION = /^([^–.,;:]{2,40}?)\s*(?:–|\s-\s)\s*(.+)$/;
const LABEL = /^[^.,;:]{2,25}:\s/;

/** A title in capitals reads badly in a list of contents. */
const toSentenceCase = (title: string, language?: string) => {
  if (title !== title.toLocaleUpperCase(language)) return title;
  const lower = title.toLocaleLowerCase(language);
  return lower.charAt(0).toLocaleUpperCase(language) + lower.slice(1);
};

const toBlock = (line: string): LegalBlock | null => {
  const sub = line.match(SUB_CLAUSE);
  if (sub) return { marker: sub[1], level: sub[1].split(".").length > 2 ? 1 : 0, text: sub[2] };
  const clause = line.match(CLAUSE);
  if (clause) return { marker: clause[1], level: 0, text: clause[2] };
  const letter = line.match(LETTER);
  if (letter) return { marker: letter[1], level: 1, text: letter[2] };
  const number = line.match(LIST_NUMBER);
  if (number) return { marker: number[1], level: 2, text: number[2] };
  return null;
};

/**
 * The legal documents are stored as plain text. Finds their titles, clauses and lists;
 * the words themselves are never changed.
 */
export const parseLegalText = (content: string): LegalSection[] => {
  const lines = content.split(/\r?\n/).map((line) => line.trim().replace(/\s+/g, " "));
  // The terms are sometimes served in Azerbaijani on the other languages' pages too.
  const language = /ə/i.test(content) ? "az" : undefined;
  // A document with numbered titles (privacy) has its long lines cut by hand; the other has one line per paragraph.
  const isNumbered = lines.some((line, index) => !lines[index - 1] && NUMBERED_TITLE.test(line));

  const sections: LegalSection[] = [{ id: "section-0", blocks: [] }];
  let previous: LegalBlock | null = null;

  lines.forEach((line, index) => {
    if (!line) {
      previous = null;
      return;
    }
    const startsParagraph = !lines[index - 1];
    const numbered = isNumbered && startsParagraph ? line.match(NUMBERED_TITLE) : null;
    const isPlainTitle =
      !isNumbered && !lines[index + 1] && line.length <= 100 && !/[.;,]$/.test(line) && !toBlock(line);

    // The first line repeats the page's own title.
    if (index === 0 && !lines[1] && !numbered && !/[.;:!?]$/.test(line)) return;

    if (numbered || isPlainTitle) {
      sections.push({
        id: `section-${sections.length}`,
        number: numbered?.[1],
        title: toSentenceCase(numbered?.[2] ?? line, language).replace(/:$/, ""),
        blocks: [],
      });
      previous = null;
      return;
    }

    const { blocks } = sections[sections.length - 1];
    const block = toBlock(line);
    if (!block && isNumbered && previous && !LABEL.test(line)) {
      previous.text += ` ${line}`;
      return;
    }
    const definition = !block && !isNumbered ? line.match(DEFINITION) : null;
    previous =
      block ?? (definition ? { level: 0, term: definition[1], text: definition[2] } : { level: 0, text: line });
    blocks.push(previous);
  });

  return sections.filter((section) => section.title || section.blocks.length > 0);
};
