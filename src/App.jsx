import { useState } from "react";
import "./App.css";
import Crad from "./companites/Crad/Crad";
import Box from "./companites/Box/Box";
import img1 from "/public/img1.png";
import img2 from "/public/img2.png";
import img3 from "/public/img3.png";
import img4 from "/public/img4.png";
import img5 from "/public/img5.png";
import img6 from "/public/img6.png";
import img7 from "/public/img7.png";
import img8 from "/public/img8.png";
import inf1 from "/public/inf1.jpg";
import inf2 from "/public/inf2.jpg";
import inf3 from "/public/inf3.jpg";
function App() {
  return (
    <>
      <h1>User Card</h1>
      <div className="Boxs">
        <Crad
          imge={img1}
          name={"Emily Johnson"}
          ish={"Product Manager"}
          soxa={"Product Development"}
        />
        <Crad
          imge={img2}
          name={"Arjun Patel"}
          ish={"Software Engineer"}
          soxa={"Technology"}
        />
        <Crad
          imge={img3}
          name={"Carlos Hernández"}
          ish={"UI Designer"}
          soxa={"Design"}
        />
        <Crad
          imge={img4}
          name={"Amina Idris"}
          ish={"Marketing Specialist"}
          soxa={"Marketing"}
        />
      </div>
      <div className="Boxs">
        <Crad
          imge={img5}
          name={"Takumi Sato"}
          ish={" HR Specialist"}
          soxa={"Human Resources "}
        />
        <Crad
          imge={img6}
          name={"Chen Wei"}
          ish={"Data Analyst"}
          soxa={" Data Science"}
        />
        <Crad
          imge={img7}
          name={"Emma Dubois"}
          ish={"Sales Manager"}
          soxa={"Sales"}
        />
        <Crad
          imge={img8}
          name={"Quality Assurance  "}
          ish={"Quality"}
          soxa={"Quality Control"}
        />
      </div>

      <h1>Info Card</h1>
      <div className="info">
        <Box
          infoi={inf1}
          imfoh={"Unraveling the Mysteries of the Ocean"}
          infop={
            "From the mesmerizing marine life that inhabits the coral reefs to the vast and uncharted depths that hold untold secrets, we embark on a journey of discovery and exploration. "
          }
        />
        <Box
          infoi={inf2}
          imfoh={"Discovering the World of Mountains"}
          infop={
            "In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration.  "
          }
        />
        <Box
          infoi={inf2}
          imfoh={"Discovering the World of Mountains"}
          infop={
            "In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration.  "
          }
        />{" "}
        <Box
          infoi={inf2}
          imfoh={"Discovering the World of Mountains"}
          infop={
            "In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration.  "
          }
        />
        <Box
          infoi={inf3}
          imfoh={"Exploring the Secrets of the Forest"}
          infop={
            "Step into the mesmerizing realm of the forest, a sanctuary of life teeming with a symphony of sounds, scents, and vibrant green hues.  "
          }
        />
      </div>
    </>
  );
}

export default App;
