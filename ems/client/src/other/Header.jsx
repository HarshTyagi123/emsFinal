// src/components/Dashboard/Header.jsx
import React from 'react';
import { toast } from 'react-toastify';

const Header = (props) => {
    // Use the data prop to get the username
    const username = props.data ? props.data.firstname : 'User'; // Fallback to 'User' if data is not available yet

    const logOutUser = () => {
        localStorage.removeItem('token'); // Clear token
        localStorage.removeItem('user');  // Clear user data
        props.changeUser(''); // Notify parent (App.js) about logout
        toast.success("Logout Successfully")
    }

    return(
        <div className='flex items-end justify-between'>
            <h1 className='text-2xl font-medium'>
                Hello  <br/>
                <span className='text-3xl font-semibold'>{username} 👋</span>
            </h1>
            <button onClick={logOutUser} className='bg-red-700 text-lg font-medium rounded-sm text-white py-2 px-5'>Log out</button>
        </div>
    )
}

export default Header;