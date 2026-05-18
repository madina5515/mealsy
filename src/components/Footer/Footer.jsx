import './Footer.css'
import logo from '../../assets/logo.svg'
import telegram from '../../assets/telegram.svg'
import fram from '../../assets/Frame.svg'
import { Link } from 'react-router-dom'


export default function Footer() {
  return (
    <>
      <footer className='footer'>
        <div className='container'>
            <div className='footer__wrapper'>
                <img src={logo} width={151} height={39} alt="logo" />
                <ul className='footer__list'>
                    <li className="footer__item">
                        <h3 className='footer__title'>Присоединяйтесь</h3>
                        <div>
                            <p className='footer__desc2'>Наши социальные сети:</p>
                            <ol className='footer__list2'>
                                <li><img src={telegram} alt="logo" /></li>
                                <li><img src={fram} alt="" /></li>
                            </ol>
                            <div>
                                <p className='footer__desc'>Подпишитесь на рассылку:</p>
                                <input className='footer__inp' type="email" placeholder='Ваш Email' />
                                <button className='footer__btn' type='submit'>Подписаться</button>
                            </div>
                        </div>
                    </li>
                    <li className="footer__item">
                        <h3 className='footer__title'>Находите</h3>
                        <div className='footer__list3'>
                            <Link to={'/'} className='footer__desc'>Главная</Link>
                            <Link to={'/allRecipe'} className='footer__desc'>Рецепты</Link>
                            <Link to={'/directory'} className='footer__desc'>Справочник</Link>
                            <Link to={'/profile'} className='footer__desc'>Мой профиль</Link>
                        </div>
                    </li>
                    <li className="footer__item">
                        <h3 className='footer__title'>Обратная связь</h3>
                        <p className='footer__desc'>Помогите нам стать лучше! Оставьте свои пожелания по улучшению сервиса. Мы стараемся для вас!</p>
                        <span className='footer__span'>Напишите нам</span>
                    </li>
                </ul>
            </div>
        </div>
      </footer>
    </>
  )
}
