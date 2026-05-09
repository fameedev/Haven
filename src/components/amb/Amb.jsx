import React, { useState, useRef } from 'react';
import './amb.css';
import { CloudHail, Coffee, Wind, CloudLightning, Plus, FlameKindling, Train, Cloud, Footprints, Clock } from 'lucide-react';
import { GiCampfire } from 'react-icons/gi';

const Amb = ({ setVisible }) => {
    const [activeIndex, setActiveIndex] = useState(null);
    const [volumes, setVolumes] = useState([1, 1, 1, 1, 1]);
    const soundRef = useRef([]);

    const sounds = [
        { name: 'Rain', icon: <Cloud />, audio: '/sounds/rain.mp3' },
        { name: 'Thunder', icon: <CloudLightning size={18} />, audio: '/sounds/genthun.mp3' },
        { name: 'Cafe', icon: <Coffee size={18} />, audio: '/sounds/cafe.mp3' },
        { name: 'Fire', icon: <GiCampfire size={18} />, audio: '/sounds/fry.mp3' },
        { name: 'Train', icon: <Train size={18} />, audio: '/sounds/train.mp3' },
    ];

    const toggleCard = (index) => {
        setActiveIndex(prev => (prev === index ? null : index));
    };

    const handleVol = (e) => {
        const newVol = e.target.value;

        if (activeIndex === null) return;

        const updated = [...volumes];
        updated[activeIndex] = newVol;
        setVolumes(updated);

        const activeAudio = soundRef.current[activeIndex];
        if (activeAudio) activeAudio.volume = newVol;
    };

    return (
        <div className='amb'>
            <div className="top">
                <div className="head-amb">Ambience</div>
                <div className="add">
                    <div className="add-btn" onClick={() => setVisible(true)}>
                        <Plus size={17} />
                    </div>
                </div>
            </div>
            <div className="cards-cont">
                {sounds.map((item, i) => (
                    <div
                        key={item.name}
                        className='card-atmo'
                        onClick={() => toggleCard(i)}
                    >
                        <div className={`card-a ${activeIndex === i ? 'select' : ''}`}>
                            {item.icon}
                        </div>

                        <span>{item.name}</span>

                        <audio
                            ref={(el) => {
                                if (el) {
                                    soundRef.current[i] = el;
                                    el.volume = volumes[i];
                                }
                            }}
                            src={item.audio}
                            loop
                            playsInline
                            autoPlay
                        />
                    </div>
                ))}
            </div>

            <div className="volume-container">
                <input
                    type="range"
                    className="vol-input"
                    min="0"
                    max="1"
                    step={0.01}
                    value={activeIndex !== null ? volumes[activeIndex] : 0}
                    onChange={handleVol}
                    style={{
                        '--value': `${(activeIndex !== null ? volumes[activeIndex] : 0) * 100
                            }%`,
                    }}
                />
            </div>
        </div>
    );
};

export default Amb;