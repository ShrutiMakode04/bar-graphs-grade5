import { useEffect, useState } from 'react';

export default function FloatingElements() {
  const [elements, setElements] = useState([]);

  useEffect(() => {
    const chars = ['📊', '📈', '📉', '📏', '📅', '🖍️', '📝'];
    const newElements = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      char: chars[Math.floor(Math.random() * chars.length)],
      left: `${Math.random() * 100}vw`,
      animationDuration: `${15 + Math.random() * 15}s`,
      animationDelay: `-${Math.random() * 15}s`,
      fontSize: `${1.5 + Math.random() * 2}rem`,
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="floating-numbers" aria-hidden="true">
      {elements.map((el) => (
        <span
          key={el.id}
          className="floating-number"
          style={{
            left: el.left,
            animationDuration: el.animationDuration,
            animationDelay: el.animationDelay,
            fontSize: el.fontSize,
          }}
        >
          {el.char}
        </span>
      ))}
    </div>
  );
}
