import '../Home.css'
import bar from '../../../assets/Progress bar.svg'
import milk from '../../../assets/milk.svg'
import egg from '../../../assets/egg.svg'
import onion from '../../../assets/onion.svg'
import fish from '../../../assets/fish.svg'
import wine from '../../../assets/wine.svg'
import beaf from '../../../assets/beaf.svg'
export default function RecipeConstructor() {
  return (
    <>
     <div className="container">
      <div className="constructor">
        <h1 className='constructor-heading'>Конструктор рецептов</h1>
        <p className='constructor-p'>Выберите продукты, которые есть в вашем холодильнике. "Конструктор рецептов" подберёт рецепты на основе ваших ингредиентов. Максимальное количество продуктов 7.</p>
        <div className="sides">
        <div className="constructor-left">
          <h4>Введите имеющиеся продукты:</h4>
          <input type="text" placeholder='+ Ингредиент' />
          <h4>Включить в рецепт дополнительные <span className="question">?</span> ингредиенты?</h4>
          <div className="five">
            <span className="num">1</span>
            <span className="num">2</span>
            <span className="num">3</span>
            <span className="num">4</span>
            <span className="num">5</span>
          </div>
          <div className="keep">
            <b className='red'>!</b>
            <p className="green"> Специи, соусы, сиропы и зелень не <br />являются <b>основными</b> ингредиентами</p>
          </div>
        </div>
        <div className="constructor-right">
          <h4>Время приготовления:</h4>
          <img src={bar} alt="" className='smaller'/>
          <h4>Исключить из рецепта:</h4>
          <div className="imgs-name">
            <div className="img-name">
              <img src={milk} alt="milk" />
              <p>молоко</p>
            </div>
            <div className="img-name">
              <img src={egg} alt="egg" />
              <p>яйца</p>
            </div>
            <div className="img-name">
              <img src={onion} alt="onion" />
              <p>лук</p>
            </div>
            <div className="img-name">
              <img src={beaf} alt="beaf" />
              <p>свинина</p>
            </div>
            <div className="img-name">
              <img src={fish} alt="fish" />
              <p>рыба</p>
            </div>
            <div className="img-name">
              <img src={wine} alt="wine" />
              <p>алкоголь</p>
            </div>
          </div>
          <div className="buttons">
            <button>Применить</button>
            <button>Очистить всё</button>
          </div>
        </div>
        </div>
      </div>
      <p className='text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
     </div> 
    </>
  )
}
