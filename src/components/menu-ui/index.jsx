import MenuList from "./menu-list";
import "./styles.css";

const MenuUI = ({ menus = [] }) => {
  return (
    <div className="Container">
      <MenuList list={menus} />
    </div>
  );
};

export default MenuUI;
