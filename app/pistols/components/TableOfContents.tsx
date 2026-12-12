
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
];

export default function TableOfContents() {
  return (
    <nav>
      <h2>Съдържание</h2>

      <ul>
        {theoryItems.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`}>{item.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
