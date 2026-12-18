export default function RevealWords({ text, isArabic, start = 0, total }) {
  const words = text.split(/(\s+)/);
  const units = (word) => isArabic ? [word] : Array.from(word);
  const count = total ?? words.reduce((sum, word) => sum + (/^\s*$/.test(word) ? 0 : units(word).length), 0);
  let index = start;

  return words.map((word, position) => /^\s*$/.test(word) ? word : (
    <span className="entry-word" key={position}>
      {units(word).map((unit, i) => (
        <span className="entry-unit" key={i} style={{ "--entry-progress": index++ / Math.max(count - 1, 1) }}>{unit}</span>
      ))}
    </span>
  ));
}
