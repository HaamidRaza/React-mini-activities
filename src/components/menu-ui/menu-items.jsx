import { useState } from "react";
import { FaPlusCircle, FaMinusCircle } from "react-icons/fa";
import MenuList from "./menu-list";

const MenuItem = ({ item }) => {
  const [displayChildren, setDisplayChildren] = useState({});

  const toggleChild = (currLabel) => {
    setDisplayChildren({
      ...displayChildren,
      [currLabel]: !displayChildren[currLabel],
    });
  };

  return (
    <li>
      <div className="ItemsContainer">
        <p onClick={() => toggleChild(item.label)}>{item.label}</p>
        {item && item.children && item.children.length ? (
          <span onClick={() => toggleChild(item.label)}>
            {displayChildren[item.label] ? (
              <FaMinusCircle color="#fff" size={25} />
            ) : (
              <FaPlusCircle color="#fff" size={25} />
            )}
          </span>
        ) : null}
      </div>
      {item &&
      item.children &&
      item.children.length > 0 &&
      displayChildren[item.label] ? (
        <MenuList list={item.children} />
      ) : null}
    </li>
  );
};

export default MenuItem;
