import "../sidebar/Sidebar.css"
import { assets } from '../../assets/assets'
import {  useContext, useState } from "react";
import AppContext from "../../context/context";
import BottomSettingDropdown from "../bottomSettingDropdown/BottomSettingDropdown";

const Sidebar = () => {

    const [extended, setExtended] = useState(false);
    const {prevPrompts, setRecentPrompt , onSent, newChat} = useContext(AppContext);
    
    const loadPrompt = async (prompt) => {
        setRecentPrompt(prompt)
        await onSent(prompt)
    }



    return (
        <div className='slidebar'>
            <div className="top">
                <img className='menu' onClick={() => setExtended(prev =>! prev )} src={assets.menu_icon} alt="logo" />
                <div className="new-chat" onClick={newChat}>
                    <img className='' src={assets.plus_icon} alt="" />
                    {extended ? <p >New Chat</p> : null}
                </div>
                {extended
                    ?
                    <div className="recent">
                        <p className="recent-title"> Recent  </p>
                        {prevPrompts.map((item) => {
                            return(
                                 <div onClick={() => loadPrompt(item)}  className="recent-entry" >
                                      <img src={assets.message_icon} alt="" />
                                      <p >{item.slice(0,18)}...</p>
                                </div>
                            )
                        })

                        }
                       

                    </div>
                    :
                    null
                }
            </div>
            <div className="bottom">
                <div className="bottom-item recent-entry">
                    <img src={assets.question_icon} alt="" />
                     {extended ? <p>Help</p> : null } 
                </div>
                <div className="bottom-item recent-entry">
                    <img src={assets.history_icon} alt="" />
                     { extended ? <p>Activity</p> : null }
                </div>
                    <BottomSettingDropdown extended={extended} />
                </div>

        </div>
    )
}

export default Sidebar
