import React from 'react'
import { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

function Button() {
    const [theme , setTheme] = useContext(ThemeDataContext)
    const changeTheme = () => {
        setTheme('Dark')
    }
    return (
        <div>
            <button onClick={changeTheme} className='btn'>change theme</button>
        </div>
    )
}

export default Button