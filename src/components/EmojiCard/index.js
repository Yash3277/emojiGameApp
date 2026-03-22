// Write your code here.
import './index.css'

const EmojiCard = props => {
  const {cardDetails, onChangeTheGameScore, shuffledEmojisList} = props
  const {id, emojiName, emojiUrl} = cardDetails
  const triggerChange = () => {
    onChangeTheGameScore(id)
    shuffledEmojisList()
  }
  return (
    <li className="emoji-card">
      <button className="list-button">
        <img
          src={`${emojiUrl}`}
          alt={`${emojiName}`}
          className="image-2"
          onClick={triggerChange}
        />
      </button>
    </li>
  )
}
export default EmojiCard
