import { useState, useEffect } from "react";
import "./App.css";
import m from "/public/m.png";
import meme from "/public/meme.png";
import x10 from "/public/x10.png";
import h1 from "/public/h1.png";
import h2 from "/public/h2.png";
import h3 from "/public/h3.png";
import h4 from "/public/h4.png";
import h5 from "/public/h5.png";
import h6 from "/public/h6.png";

import { SiBinance } from "react-icons/si";
import { TbCoinFilled } from "react-icons/tb";
import { RiFlashlightFill } from "react-icons/ri";
import { GiWarPick } from "react-icons/gi";
import { FaUsers } from "react-icons/fa6";
import { PiCoinsFill } from "react-icons/pi";
import coin from "../public/coin.png";

function App() {
  const [count, setCount] = useState(0),
    [modal1, setModal1] = useState(false),
    [modal2, setModal2] = useState(false),
    [profit, setProfit] = useState(20),
    [tap, setTap] = useState(1),
    [level1Used, setLevel1Used] = useState(false),
    [level2Used, setLevel2Used] = useState(false),
    [level3Used, setLevel3Used] = useState(false),
    [limit, setLimit] = useState(6500),
    [hamsterImg, setHamsterImg] = useState(h1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev + profit);
    }, 1000 * 60);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setLimit((prev) => prev + 100);
    }, 1000 * 60);

    return () => clearInterval(interval);
  }, []);

  function levelTap1() {
    if (level1Used) return;
    if (count > 1000) {
      setCount((prev) => prev - 1000);
      setTap((prev) => prev + 2);
      alert("Muvafaqiyatli sotib olindi");
      setLevel1Used(true);
    } else {
      alert("coin yetarli emas");
    }
  }
  function levelTap2() {
    if (level2Used) return;
    if (count > 2500) {
      setCount((prev) => prev - 2500);
      setTap((prev) => prev + 3);
      setLevel2Used(true);
      alert("Muvafaqiyatli sotib olindi");
    } else {
      alert("coin yetarli emas");
    }
  }
  function levelTap3() {
    if (level3Used) return;
    if (count > 6000) {
      setCount((prev) => prev - 6000);
      setTap((prev) => prev + 4);
      setLevel3Used(true);
      alert("Muvafaqiyatli sotib olindi");
    } else {
      alert("coin yetarli emas");
    }
  }

  function mClick() {
    if (count >= 192) {
      setCount((prev) => prev - 192);
      setProfit((prev) => prev + 120);
      alert("successsfull");
    } else {
      alert("coin yetarli emas ");
    }
  }
  const h = document.getElementById("h");

  const memeClick = () => {};

  const xtenClick = () => {};

  return (
    <div className="hamster-combat">
      <header>
        <h3>Hamster Kombat</h3>
        <div className="controls">
          <button onClick={() => setModal1(!modal1)}>
            <h4>Earn per tap</h4>
            <span>
              <i className="coin">
                <TbCoinFilled />
              </i>
              {tap}
            </span>
          </button>
          <button>
            <h4>Coins to level up</h4>
            <span>10 M</span>
          </button>
          <button>
            <h4>Profit per minut</h4>
            <span>
              <i className="coin">
                <TbCoinFilled />
              </i>
              {profit}
            </span>
          </button>
        </div>
        {modal1 && (
          <div className="level-up">
            <span onClick={() => setModal1(false)} className="x">
              ⨉
            </span>
            <div className="up">
              <div
                style={{
                  opacity: level1Used ? 0.7 : 1,
                  cursor: level1Used ? "not-allowed" : "pointer",
                  pointerEvents: level1Used ? "none" : "auto",
                }}
                onClick={level1Used ? null : levelTap1}
                id="level1"
                className="lvl"
              >
                <p id="lvl">lvl 1</p>
                <span>
                  +2
                  <i className="coin">
                    <TbCoinFilled />
                  </i>
                </span>
                <span>
                  -1000
                  <i className="coin">
                    <TbCoinFilled />
                  </i>
                </span>
              </div>
              <div
                style={{
                  opacity: level2Used ? 0.7 : 1,
                  cursor: level2Used ? "not-allowed" : "pointer",
                  pointerEvents: level2Used ? "none" : "auto",
                }}
                onClick={level2Used ? null : levelTap2}
                id="level2"
                className="lvl"
              >
                <p id="lvl">lvl 2</p>
                <span>
                  +3
                  <i className="coin">
                    <TbCoinFilled />
                  </i>
                </span>
                <span>
                  -2500
                  <i className="coin">
                    <TbCoinFilled />
                  </i>
                </span>
              </div>
              <div
                className="lvl"
                style={{
                  opacity: level3Used ? 0.7 : 1,
                  cursor: level3Used ? "not-allowed" : "pointer",
                  pointerEvents: level3Used ? "none" : "auto",
                }}
                onClick={level3Used ? null : levelTap3}
                id="level3"
              >
                <p id="lvl">lvl 3</p>
                <span>
                  +4
                  <i className="coin">
                    <TbCoinFilled />
                  </i>
                </span>
                <span>
                  -6000
                  <i className="coin">
                    <TbCoinFilled />
                  </i>
                </span>
              </div>
            </div>
          </div>
        )}
      </header>
      <main>
        <div className="clicker">
          <h1>
            <i className="coin">
              <TbCoinFilled />
            </i>
            {count}
          </h1>
          <div className="btn">
            <button
              onClick={() => {
                setCount((count) => count + tap);
                setLimit((limit) => limit - tap);
              }}
            >
              {count >= 0 && count < 1000 ? (
                <img width={"220px"} height={"200px"} src={h1} alt="" />
              ) : null}
              {count >= 1000 && count < 5000 ? (
                <img width={"220px"} height={"200px"} src={h2} alt="" />
              ) : null}
              {count >= 5000 && count < 15000 ? (
                <img width={"220px"} height={"200px"} src={h3} alt="" />
              ) : null}
              {count >= 15000 && count < 30000 ? (
                <img width={"220px"} height={"200px"} src={h4} alt="" />
              ) : null}
              {count >= 30000 && count < 100000 ? (
                <img width={"220px"} height={"200px"} src={h5} alt="" />
              ) : null}
              {count >= 100000 && count < 50000 ? (
                <img width={"220px"} height={"200px"} src={h6} alt="" />
              ) : null}
            </button>
          </div>

          {modal2 && (
            <div className="booster-box">
              <span className="x" onClick={() => setModal2(false)}>
                ⨉
              </span>
              <div className="cards">
                <div class="card" onClick={mClick}>
                  <div class="card-top">
                    <img src={m} alt="" />
                    <div class="info">
                      <h3>Top 10 cmc pairs</h3>
                      <p class="profit-text">Profit per minute</p>
                      <span>
                        <i className="coin">
                          <TbCoinFilled />
                        </i>
                        120
                      </span>
                    </div>
                  </div>

                  <hr />
                  <div class="card-bottom">
                    <p>lvl 1</p>
                    <span>
                      <i className="coin">
                        <TbCoinFilled />
                      </i>
                      192
                    </span>
                  </div>
                </div>
                <div class="card" onClick={memeClick}>
                  <div class="card-top">
                    <img src={meme} alt="" />
                    <div class="info">
                      <h3>Mene coins</h3>
                      <p class="profit-text">Profit per minute</p>
                      <span>
                        <i className="coin">
                          <TbCoinFilled />
                        </i>
                        376
                      </span>
                    </div>
                  </div>

                  <hr />
                  <div class="card-bottom">
                    <p>lvl 1</p>
                    <span>
                      <i className="coin">
                        <TbCoinFilled />
                      </i>
                      238
                    </span>
                  </div>
                </div>
                <div class="card" onClick={xtenClick}>
                  <div class="card-top">
                    <img src={x10} alt="" />
                    <div class="info">
                      <h3>Margin trading x10</h3>
                      <p class="profit-text">Profit per minute</p>
                      <span>
                        <i className="coin">
                          <TbCoinFilled />
                        </i>
                        997
                      </span>
                    </div>
                  </div>
                  <hr />
                  <div class="card-bottom">
                    <p>lvl 1</p>
                    <span>
                      <i className="coin">
                        <TbCoinFilled />
                      </i>
                      1528
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="boost">
          <span>
            <i>
              <RiFlashlightFill />
            </i>
            <b>
              <span className="lim">{limit}</span>/6500
            </b>
          </span>
          <h3>Boost</h3>
        </div>
      </main>
      <footer>
        <button onClick={() => setModal2(false)}>
          <i>
            <SiBinance />
          </i>
          Exchange
        </button>
        <button onClick={() => setModal2(true)}>
          <i>
            <GiWarPick />
          </i>
          Mine
        </button>
        <button>
          <i>
            <FaUsers />
          </i>
          Friends
        </button>
        <button>
          <i>
            <PiCoinsFill />
          </i>
          Earn
        </button>
        <button>
          <img src={coin} alt="" />
          Airdrop
        </button>
      </footer>
    </div>
  );
}

export default App;
