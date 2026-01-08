import React from "react";

const Card = ({ info }) => {

  return (
    <div className="card-container">
      {
        info.map((curItem) => {
          
          // Skip items that have no image
          if (!curItem.urlToImage) {
            return null;
          }

          return (
            <div className="card" key={curItem.url}>
              <img src={curItem.urlToImage} alt="news" />

              <div className="content">
                <a
                  className="title"
                  onClick={() => window.open(curItem.url, "_blank")}
                  style={{ cursor: "pointer" }}
                >
                  {curItem.title}
                </a>

                <p>{curItem.description}</p>

                <button className="btn" onClick={() => window.open(curItem.url, "_blank")}>
                  Read More
                </button>
              </div>
            </div>
          );
        })
      }
    </div>
  );
};

export default Card;
