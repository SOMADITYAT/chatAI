import { useState } from "react";
import { assets } from '../../assets/assets';
import "./BottomSettingDropdown.css";

const BottomSettingDropdown = ({ extended }) => {
    const [open, setOpen] = useState(false);

    const toggleDropdown = () => {
        setOpen(prev => !prev);
    }

    return (
        <div className="bottom-item recent-entry" onClick={toggleDropdown}>
            <img src={assets.setting_icon} alt="Setting" />
            {extended && <p>Setting</p>}

            {open && (
                <div className="click-dropdown">
                    <p className="dropdown-item">Profile</p>
                    <p className="dropdown-item">Preferences</p>
                    <p className="dropdown-item">Account</p>
                    <p className="dropdown-item">Theme</p>
                    <p className="dropdown-item">Logout</p>
                </div>
            )}
        </div>
    );
}

export default BottomSettingDropdown;
