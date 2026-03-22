// Write your code here.
import './index.css'
const NavBar = props => {
  const {score, topScore, gameResult} = props
  const showScore = (
    <>
      <p className="para">Score: {score}</p>
      <p className="para">Top Score: {topScore}</p>
    </>
  )
  const scoreBox = gameResult === 'Playing' ? showScore : ' '
  return (
    <nav className="nav-container">
      <div className="logo-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
          className="image-1"
        />
        <h1 className="logo-title">Emoji Game</h1>
      </div>
      <div className="scores-container">{scoreBox}</div>
    </nav>
  )
}
export default NavBar
