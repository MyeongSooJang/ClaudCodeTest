import { useAnimation } from '../hooks/useAnimation'
import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

function DancingCat() {
  const { isDancing, animationCount, toggleDancing } = useAnimation()

  const handleKeyDown = (event) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      toggleDancing()
    }
  }

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${isDancing ? 'dancing' : ''}`}>
        <img src={catSvg} alt="Dancing Cat" className="cat-image" />
        {isDancing && (
          <div className="dance-effects">
            <span className="music-note">🎵</span>
            <span className="music-note">🎶</span>
            <span className="music-note">💫</span>
          </div>
        )}
      </div>

      <div className="control-panel">
        <button
          className={`dance-button ${isDancing ? 'stop' : 'start'}`}
          onClick={toggleDancing}
          onKeyDown={handleKeyDown}
          aria-label={isDancing ? '춤 멈추기' : '춤 시작하기'}
          tabIndex={0}
        >
          {isDancing ? '🛑 춤 멈추기' : '💃 춤 시작하기'}
        </button>

        <div className="dance-status">
          {isDancing ? (
            <div>
              <div>🎵 고양이가 신나게 춤추고 있어요!</div>
              <div className="dance-counter">춤춘 횟수: {animationCount}회</div>
            </div>
          ) : (
            '😴 고양이가 쉬고 있어요'
          )}
        </div>

        <div className="instructions">
          <p>💡 스페이스바 또는 엔터키로도 조작 가능합니다!</p>
        </div>
      </div>
    </div>
  )
}

export default DancingCat