import React, { useState } from "react";
import data from "./data";
import { FaPlusCircle, FaMinusCircle } from "react-icons/fa";
import "./style.css";

const Accordian = () => {
  const [selected, setSelected] = useState(null);
  const [enableMulti, setEnableMulti] = useState(false);
  const [multiple, setMultiple] = useState([]);

  const singleSelection = (dataItem) => {
    setSelected(dataItem === selected ? null : dataItem);
  };

const multipleSelection = (id) => {
  if (multiple.includes(id)) {
    setMultiple(multiple.filter(item => item !== id));
  } else {
    setMultiple([...multiple, id]);
  }
};
  console.log(selected, multiple);
  return (
      <div className="container">
        <button
          className="acc-btn"
          onClick={() => setEnableMulti(!enableMulti)}
        >
          Selecte Multiple
        </button>
        <div className="accordian">
          {data && data.length > 0 ? (
            data.map((dataItem) => (
              <div className="item">
                <div
                  onClick={
                    enableMulti
                      ? () => multipleSelection(dataItem.id)
                      : () => singleSelection(dataItem.id)
                  }
                  className="title"
                >
                  <h3>{dataItem.title}</h3>
                  <span>
                    {" "}
                    {enableMulti
                      ? multiple.includes(dataItem.id)
                        ? <FaMinusCircle/>
                        : <FaPlusCircle/>
                      : selected === dataItem.id
                      ? <FaMinusCircle/>
                      : <FaPlusCircle/>}
                  </span>
                </div>
                {enableMulti
                  ? multiple.indexOf(dataItem.id) !== -1 && (
                      <div className="content">{dataItem.content}</div>
                    )
                  : selected === dataItem.id && (
                      <div className="content">{dataItem.content}</div>
                    )}
              </div>
            ))
          ) : (
            <div>No data found</div>
          )}
        </div>
      </div>
  );
};

export default Accordian;
