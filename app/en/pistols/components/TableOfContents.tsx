const theoryItems = [
  {
    id: "pistol-definition",
    title: "Definition and Main Characteristics of Pistols",
  },
  {
    id: "pistol-construction",
    title: "Construction and Main Components of Pistols",
  },
  {
    id: "pistol-trigger-mechanisms",
    title: "Main Types of Pistol Trigger Mechanisms",
  },
  {
    id: "pistol-automatic-systems",
    title: "Main Types of Pistol Operating Systems and Slide Locking Mechanisms",
  },
  {
    id: "pistol-safety-mechanisms",
    title: "Main Types of Safety Mechanisms in Pistols",
  },
  {
    id: "pistol-exploded-diagram",
    title: "Exploded Isometric Diagram of a Pistol",
  },
  {
    id: "pistol-safety",
    title: "Safety in the Use, Carrying, and Storage of Pistols",
  },
  {
    id: "borchardt-c93",
    title: "Borchardt C-93: The Predecessor of the Modern Semi-Automatic Pistol",
  },
  {
  id: "mauser-c96",
  title: "Mauser C96 (\"Broomhandle\"): The Pistol That Became a Legend",
},
];

export default function TableOfContents() {
  return (
    <nav>
      <h2>Contents</h2>

      <ul>
        {theoryItems.map((item) => (
          <li
            key={item.id}
            style={
              item.id === "borchardt-c93"
                ? {
                    marginTop: "22px",
                    paddingTop: "18px",
                    borderTop: "1px solid #6b5a2e",
                  }
                : undefined
            }
          >
            <a href={`#${item.id}`}>{item.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}