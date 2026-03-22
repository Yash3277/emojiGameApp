/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
import './index.css'
import EmojiCard from '../EmojiCard'
import NavBar from '../NavBar'
import WinOrLoseCard from '../WinOrLoseCard'
import {Component} from 'react'

class EmojiGame extends Component {
  constructor(props) {
    super(props)
    const {emojisList} = props

    this.state = {
      score: 0,
      topScore: 0,
      emojisList,
      gameResult: 'Playing',
      previousClicksList: [],
    }
  }
  shuffledEmojisList = () => {
    const {emojisList} = this.state
    const shuffeledList = emojisList.sort(() => Math.random() - 0.5)
    this.setState({emojisList: shuffeledList})
  }

  onRestartGame = () => {
    const {score, topScore} = this.state
    // const shuffeledList = shuffledEmojisList()
    // console.log(shuffeledList)
    if (score > topScore) {
      this.setState(prevState => ({
        score: 0,
        topScore: prevState.score,
        gameResult: 'Playing',
        previousClicksList: [],
      }))
    } else {
      this.setState({
        score: 0,
        gameResult: 'Playing',
        previousClicksList: [],
      })
    }
  }

  onChangeTheGameScore = id => {
    const {score, previousClicksList} = this.state

    const searchForpreviousClicks = previousClicksList.filter(
      eachitem => eachitem.itemId === id,
    )
    if (searchForpreviousClicks.length === 0) {
      const newClick = {itemId: id}
      this.setState(prevState => ({
        score: prevState.score + 1,
        previousClicksList: [...prevState.previousClicksList, newClick],
      }))
    } else {
      if (score === 12) {
        this.setState({gameResult: 'Won'})
      } else {
        this.setState({gameResult: 'Lose'})
      }
    }
  }

  render() {
    const {score, topScore, emojisList, gameResult} = this.state
    console.log(emojisList)
    let newGameResult = ''
    if (score === 12) {
      newGameResult = 'Won'
    } else {
      newGameResult = gameResult
    }
    const winorloseContainer = (
      <WinOrLoseCard
        gameResult={`${newGameResult}`}
        score={`${score}`}
        onRestartGame={this.onRestartGame}
      />
    )
    const playingContainer = (
      <ul className="emoji-cards-container">
        {emojisList.map(eachitem => (
          <button className="list-button" key={`${eachitem.id}`}>
            <EmojiCard
              cardDetails={eachitem}
              key={eachitem.id}
              onChangeTheGameScore={this.onChangeTheGameScore}
              shuffledEmojisList={this.shuffledEmojisList}
            />
          </button>
        ))}
      </ul>
    )
    const displayContainer =
      newGameResult === 'Playing' ? playingContainer : winorloseContainer
    return (
      <div className="bg-container">
        <NavBar
          score={`${score}`}
          topScore={`${topScore}`}
          gameResult={`${newGameResult}`}
          className="nav-container"
        />
        <div className="game-container">{displayContainer}</div>
      </div>
    )
  }
}
export default EmojiGame
