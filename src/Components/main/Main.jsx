import "./Main.css"
import { assets } from '../../assets/assets'
import ContextProvider from '../../context/contextProvider'
import { useContext } from "react"
import AppContext from "../../context/context"

const Main = () => {
    
   const { onSent, showResult, resultData, recentPrompt, loading, input, setInput} = useContext(AppContext);

  return (
    <div className='main'>
           <div className="nav main-container">
               <p >ChatAi </p>
               <img src={assets.user_icon} alt="" />
               {/* <img src={assets.user_icon} alt="" /> */}
           </div>
           <div className="main-container">
            {!showResult
              ?<>
                  <div className="greet">
                 <p><span>Hello Dev.</span></p>
<p>How can I assist you today?</p>

             </div>
           <div className="cards">
    <div className="card">
        <p>Suggest beautiful places to visit on an upcoming road trip.</p>
        <img src={assets.compass_icon} alt="" />
    </div>

    <div className="card">
        <p>Briefly summarize this concept: Urban Planning.</p>
        <img src={assets.bulb_icon} alt="" />
    </div>

    <div className="card">
        <p>Brainstorm team bonding activities for our work retreat.</p>
        <img src={assets.message_icon} alt="" />
    </div>

    <div className="card">
        <p>Improve the readability of the following code.</p>
        <img src={assets.code_icon} alt="" />
    </div>
</div>

            
             
              </>
                :
                <div className="result">
                       <div className="result-title">
                        <img src={assets.user_icon} alt="" />
                         <p> {recentPrompt}</p>
                       </div>
                       <div className="result-data">
                         <img src={assets.gemini_icon} alt="" />
                         {loading
                         ?
                          <div className="loader">
                              <hr />
                              <hr />
                              <hr />
                            </ div>
                          :
                         <p dangerouslySetInnerHTML={{__html:resultData}}></p>

                         }
                       </div>
                    </div>

            }
            

             <div className="main-bottom">
                   <div className="search-box">
                        <input type="text" onKeyDown={(e) => {if(e.key === "Enter"){onSent(); }}} onChange={(e) => setInput(e.target.value)} value={input} placeholder='Enter a prompt here' />
                        <div>
                        </div>
                             <img src={assets.gallery_icon} alt="" />
                             <img src={assets.mic_icon} alt="" />
                            {input? <img onClick={() => onSent()} src={assets.send_icon} alt="" />: null}
                   </div>

                   <p className="bottom-info">
                      Gemini may display inaccurate info , including about people , so double-check its responses . You privary and Gemini Apps
                   </p>
             </div>
           </div>
    </div>
  )
}

export default Main
