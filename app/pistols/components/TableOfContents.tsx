
const theoryItems = [
  {
    id: "pistol-definition",
    title: "Определение и основни характеристики на пистолета",
  },
  {
    id: "pistol-construction",
    title: "Конструкция и основни елементи на пистолетите",
  },
  {
    id: "pistol-trigger-mechanisms",
    title: "Основни видове ударно-спускови механизми (УСМ) при пистолетите",
  },
  {
    id: "pistol-automatic-systems",
    title: "Основни системи на автоматиката и заключване на затвора при пистолетите",
  },
  {
    id: "pistol-safety-mechanisms",
    title: "Основни видове предпазители при пистолетите",
  },
  {
    id: "pistol-exploded-diagram",
    title: "Аксонометричен чертеж на пистолет",
  },
  {
    id: "pistol-safety",
    title: "Безопасност при използване, носене и съхранение на пистолет",
  },
  {
    id: "borchardt-c93",
    title: "Borchardt C-93: Прародителят на модерния самозаряден пистолет",
  },
  {
  id: "mauser-c96",
  title: "Mauser C96 („Дръжката на метла“): Пистолетът, който се превърна в легенда",
},
];

export default function TableOfContents() {
  return (
    <nav>
      <h2>Съдържание</h2>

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
