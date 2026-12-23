/** Starts each sentence of a headline on its own line. */
export function Sentences({ text }: { text: string }) {
  return text.split(/(?<=\.) /).map((sentence) => (
    <span key={sentence} style={{ display: "block" }}>
      {sentence}{" "}
    </span>
  ));
}
