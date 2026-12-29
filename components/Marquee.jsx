export default function Marquee() {
  const words = ["DESIGN WITH INTENTION", "BUILD WITH CURIOSITY", "LEARN BY MAKING", "DETAILS MATTER"];
  return (
    <div className="marquee-band" aria-label="Design with intention. Build with curiosity. Learn by making. Details matter.">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
            {words.map((word) => <span key={word}>{word}<i>✳</i></span>)}
          </div>
        ))}
      </div>
    </div>
  );
}
