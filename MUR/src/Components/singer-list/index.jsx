import React from "react";
import Singer from "../singers";
export const singers = [
  {
    id: 0,
    name: "Олександр Хоменко",
    img: "/singer/Khomenko.jpg",
    images:["/singer/Alexandr.jpg", ],
    story: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    years: 24,
    city: "Київ",
    discription:
      "«Саша Хоменко спромігся на те, що не вдавалося МОН протягом 33 років – зробити українську літературу модною»,  — Євген Янович, актор і сценарист, один із виконавців альбому «Ти [Романтика]». У нього є прекрасна дружина Софія",
    href: "https://www.instagram.com/drake_the_useless/",
  },
  {
    id: 1,
    name: "Віктор Ткаченко",
    img: "/singer/Viktor.jpg",
    images:["/singer/Alexandr.jpg", ],
    story: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    years: 29,
    city: "Київ",
    discription:
      "Вітя звукорежисер мур і просто булочка з корицею. Саме він пише музику для треків. Його підтримка та батьківські поради допомагають дітям позбутися комплексів і стати більш відкритими",
    href: "https://www.instagram.com/shchyro/",
  },
  {
    id: 2,
    name: "Микола Шмундир",
    img: "/singer/Shmundr.jpg",
    images:["/singer/Alexandr.jpg", ],
    story: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    years: 22,
    city: "Донецьк",
    discription:
      "Микола оператор постановщик та власник прекрасної собачки Санса, а також просто латексний чекіст. Він блудний тато який пішов за хлібом і покидосі його шукає. Коли він повернувся додому востнній раз ми почули дивовижні слова, які змусилинас жити",
    href: "https://www.instagram.com/schmundyr_lifestyle/",
  },
  {
    id: 3,
    name: "Олександр Заїка",
    img: "/singer/Zaika.jpg",
    images:["/singer/Alexandr.jpg", ],
        story: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    years: 26,
    city: "Чернігів",
    discription:
      "Саша грає Нерона та Сосюру також він є учасником 3 гуртів і ще почав сольну кар'єру. Як він вивозить це? Ніхто не знає.",
    href: "https://www.instagram.com/lex.dayt/",
  },
];
export function Singerlist() {
  return (
    <>
      {singers.map((el) => (
        <Singer
          id={el.id}
          name={el.name}
          img={el.img}
          years={el.years}
          city={el.city}
          discription={el.discription}
          href={el.href}
        />
      ))}
    </>
  );
}
