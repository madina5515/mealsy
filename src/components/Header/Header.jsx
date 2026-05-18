import { Link } from 'react-router-dom'
import logo from '../../assets/logo.svg'
import './Header.css'

export default function Header() {
    return (
        <>
            <header className='header'>
                <div className='container'>
                    <div className='header__wrapper'>
                        <div className='header__inner'>
                            <Link to={"/"}><img  src={logo} width={151} height={39} alt="logo" /></Link>
                                <Link to={'/allRecipe'} className='header__link'>Рецепты</Link>
                                <Link to={'/directory'} className='header__link'>Справочник</Link>
                            <input className='header__inp' type="search" placeholder='Поиск рецептов' />
                        </div>
                        <button className='header__btn' type='submit'>Выйти</button>
                    </div>
                </div>
            </header>
        </>
    )
}
