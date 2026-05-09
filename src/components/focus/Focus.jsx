import React from 'react'
import './focus.css'
import { Pause, SkipBack, SkipForward, Music } from 'lucide-react'

const Focus = () => {
  return (
    <div className='focus'>
      <div className="player-container">
        <div className="meta">
          <div className="audio-visualizer">
            <Music size={30} strokeWidth={1.5} color="#8f77e5" />
          </div>

          <div className="song-info">
            <div className="name-s">Billie Jean</div>
            <div className="artist">Michael Jackson</div>
          </div>

        </div>

        <div className="progress-section">
          <input type="range" className="seek-input" min="0" max="100" defaultValue="45" />
          <div className="time-stamps">
            <span>1:24</span>
            <span>3:45</span>
          </div>
        </div>

        <div className="ops">
          <button className="ctrl-btn"><SkipBack size={20} fill="currentColor" /></button>
          <button className="play-btn"><Pause size={24} fill="currentColor" /></button>
          <button className="ctrl-btn"><SkipForward size={20} fill="currentColor" /></button>
        </div>
      </div>
    </div>
  )
}

export default Focus