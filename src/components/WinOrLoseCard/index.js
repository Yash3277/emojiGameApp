// Write your code here.
import './index.css'

const WinOrLoseCard = props => {
  const {gameResult, score, onRestartGame} = props
  const imageUrl =
    gameResult === 'Won'
      ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
  const imageAlt = 'win or lose'
  const paraText = gameResult === 'Won' ? 'Best Score' : 'Score'
  const playNewGame = () => {
    onRestartGame()
  }
  return (
    <div className="winorlose-container">
      <div className="img-container">
        <img src={`${imageUrl}`} alt={`${imageAlt}`} className="image-3" />
      </div>
      <div className="result-container">
        <h1 className="heading">You {gameResult}</h1>
        <p className="paragraph">{paraText}</p>
        <p className="score">{score}/12</p>
        <button className="button" onClick={playNewGame}>
          Play Again
        </button>
      </div>
    </div>
  )
}
export default WinOrLoseCard
