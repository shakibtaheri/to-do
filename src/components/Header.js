import { useEffect, useState } from "react";

function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 60000);
    return () => clearInterval(id);
  }, []);

  const day = time.toLocaleDateString("en-us", { weekday: "long" });
  const hour = time.getHours();
  const minutes = time.getMinutes();

  return (
    <div className="header">
      <h1 className="heading">Todo App</h1>
      <span>{`${day} / ${hour}:${minutes < 10 ? "0" + minutes : minutes}`}</span>
    </div>
  );
}

export default Header;
