import { LogIn } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const CustomButton = ({ text, color, link, islogin }) => {

    const navigate = useNavigate();

    const handleClick = () => {
        if(link){
            navigate(link);
        }
    }

    return (
        <button onClick={handleClick} className="bg-blue-700 px-5 py-1.5 rounded-sm text-white flex items-center gap-2 hover:bg-blue-800">
            {text}
            {islogin && <LogIn size={18} />}
        </button>
    )
}

export default CustomButton;