
import React from "react"
import "./Main.css"
import { assets } from "../../assets/assets.js"

const Main = () => {
    return (
        <div className="main">


            <div className="nav">
                <p>Gemini</p>
                <img src={assets.user_icon} alt="" />

            </div>

            <div className="main-container">
                <div className="greet">
                    <p><span>Heloo ,Dev.</span></p>
                    <p>How can I help you today?</p>


                </div>

                <div className="cards">
                    <div className="card">
                        <p>Suggest place to visit in bhopal</p>
                        <img src={assets.compass_icon} alt="" />
                    </div>

                    <div className="card">
                        <p>Summarize the concepts</p>
                        <img src={assets.bulb_icon} alt="" />
                    </div>

                    <div className="card">
                        <p>Take the Interview</p>
                        <img src={assets.message_icon} alt="" />
                    </div>

                    <div className="card">
                        <p>paln the day </p>
                        <img src={assets.code_icon} alt="" />
                    </div>
                </div>


      
            <div className="main-bottom">
                <div className="search-box">
                    <input type="text" placeholder="Enter a propmt here" />
                    <div>
                        <img src={assets.gallery_icon} alt="" />
                        <img src={assets.mic_icon} alt="" />
                        <img src={assets.send_icon} alt="" />
                    </div>
                </div>

                <p className="bottom-info">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maiores veritatis doloribus ipsa. Excepturi repellendus eligendi saepe hic pariatur odio officia? Quis incidunt labore reprehenderit eligendi illum, quae laudantium tempore assumenda commodi deserunt, odio consequatur.
                    
                </p>
            </div>
            

            </div>

          


        </div>
    )
}

export default Main