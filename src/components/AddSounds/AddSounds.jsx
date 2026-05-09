import React from 'react'
import './addsounds.css'
import { useState } from 'react';
import { CloudHail, Train, X, Coffee, Wind, CloudLightning, Plus, FlameKindling, Heart, Search, Funnel, Trash, Volume2 } from 'lucide-react';

const AddSounds = ({ visible, setVisible }) => {


    const [masterVolume, setMasterVolume] = useState(50);


    const sounds = [
        {
            name: 'Rain',
            category: 'Nature',
            icon: <CloudHail size={21} color='lightblue' />,
            audio: '/sounds/rain.mp3'
        },
        {
            name: 'Thunder',
            category: 'Nature',
            icon: <CloudLightning size={21} color='yellow' />,
            audio: '/sounds/genthun.mp3'
        },
        {
            name: 'Cafe',
            category: 'Urban',
            icon: <Coffee size={21} color='#dfd808' />,
            audio: '/sounds/cafe.mp3'
        },
        {
            name: 'Wind',
            category: 'Nature',
            icon: <Wind size={21} color='#06f7ff' />,
            audio: '/sounds/wind.mp3'
        },
        {
            name: 'Camp',
            category: 'Nature',
            icon: <FlameKindling size={21} color='#fb8404' />,
            audio: '/sounds/fire.mp3'
        }
    ];
    const templates = [
        {
            id: 1,
            title: "Rainy Library Night",
            description: "Rain and distant thunder in a quiet library.",
            image: "/rooms/libnig.png",
            sounds: [
                { name: "Rain", file: "/sounds/rain.mp3", volume: 0.7, icon: <CloudHail size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Thunder", file: "/sounds/genthun.mp3", volume: 0.3, icon: <CloudLightning size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Cafe", file: "/sounds/cafe.mp3", volume: 0.2, icon: <Coffee size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Wind", file: "/sounds/wind.mp3", volume: 0.2, icon: <Wind size={18} color="rgba(255, 255, 255, 0.82)" /> }
            ]
        },
        {
            id: 2,
            title: "Autumn Library Evening",
            description: "Calm autumn winds and subtle indoor vibes.",
            image: "/rooms/autnight.png",
            sounds: [
                { name: "Wind", file: "/sounds/wind.mp3", volume: 0.5, icon: <Wind size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Cafe", file: "/sounds/cafe.mp3", volume: 0.3, icon: <Coffee size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Rain", file: "/sounds/rain.mp3", volume: 0.2, icon: <CloudHail size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Thunder", file: "/sounds/genthun.mp3", volume: 0.15, icon: <CloudLightning size={18} color="rgba(255, 255, 255, 0.82)" /> }
            ]
        },
        {
            id: 3,
            title: "Rainy Day Focus",
            description: "Focus-friendly daylight rain and ambience.",
            image: "/rooms/rainlight.png",
            sounds: [
                { name: "Rain", file: "/sounds/rain.mp3", volume: 0.8, icon: <CloudHail size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Cafe", file: "/sounds/cafe.mp3", volume: 0.3, icon: <Coffee size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Wind", file: "/sounds/wind.mp3", volume: 0.25, icon: <Wind size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Thunder", file: "/sounds/genthun.mp3", volume: 0.1, icon: <CloudLightning size={18} color="rgba(255, 255, 255, 0.82)" /> }
            ]
        },
        {
            id: 4,
            title: "Cozy Campfire",
            description: "Crackling wood fire and a soft night breeze.",
            image: "/rooms/campfire.png",
            sounds: [
                { name: "Camp", file: "/sounds/fire.mp3", volume: 0.7, icon: <FlameKindling size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Wind", file: "/sounds/wind.mp3", volume: 0.3, icon: <Wind size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Rain", file: "/sounds/rain.mp3", volume: 0.2, icon: <CloudHail size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Cafe", file: "/sounds/cafe.mp3", volume: 0.1, icon: <Coffee size={18} color="rgba(255, 255, 255, 0.82)" /> }
            ]
        },
        {
            id: 5,
            title: "Cafe Chill",
            description: "Light chatter and gentle cafe background noise.",
            image: "/rooms/cafe.jpg",
            sounds: [
                { name: "Cafe", file: "/sounds/cafe.mp3", volume: 0.7, icon: <Coffee size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Rain", file: "/sounds/rain.mp3", volume: 0.3, icon: <CloudHail size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Wind", file: "/sounds/wind.mp3", volume: 0.2, icon: <Wind size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Thunder", file: "/sounds/genthun.mp3", volume: 0.1, icon: <CloudLightning size={18} color="rgba(255, 255, 255, 0.82)" /> }
            ]
        },
        {
            id: 6,
            title: "Midnight Train Ride",
            description: "A peaceful train journey through a rainy night.",
            image: "/rooms/train.png",
            sounds: [
                { name: "Train", file: "/sounds/train.mp3", volume: 0.75, icon: <Train size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Rain", file: "/sounds/rain.mp3", volume: 0.45, icon: <CloudHail size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Wind", file: "/sounds/wind.mp3", volume: 0.2, icon: <Wind size={18} color="rgba(255, 255, 255, 0.82)" /> },
                { name: "Cafe", file: "/sounds/cafe.mp3", volume: 0.12, icon: <Coffee size={18} color="rgba(255, 255, 255, 0.82)" /> }
            ]
        }
    ];

    const [volumes, setVolumes] = useState(
        sounds.reduce((acc, sound) => ({ ...acc, [sound.name]: 50 }), {})
    );

    const handleVolumeChange = (name, value) => {
        setVolumes(prev => ({ ...prev, [name]: value }));
    };

    return (
        <>
            <div className={!visible? 'invis' : "overlay"} onClick={() => setVisible(false)}></div>

            <div className={!visible? 'invis' : "content-amb"}>

                <div className="all-content-tem">

                    <div className="sounds-cont">
                        <div className="head-contr">
                            Create Your <br /> Perfect Ambience
                        </div>
                        <div className="sub-cont">
                            Mix sounds. Match Moods. Stay In Flow.
                        </div>

                        <div className="master">
                            <div className="master-head">
                                MASTER VOLUME
                            </div>
                            <div className="master-vol">
                                <Volume2 size={19} />
                                <input
                                    type="range"
                                    className="vol-amb master-amb"
                                    min="0"
                                    max="100"
                                    value={masterVolume}
                                    onChange={(e) => setMasterVolume(e.target.value)}
                                    style={{ '--value': `${masterVolume}%` }}
                                />
                                {masterVolume}%
                            </div>
                        </div>
                        {
                            sounds.map((item) => (
                                <div className='sound-card'>
                                    <div className="icon-sound">
                                        {item.icon}
                                    </div>
                                    <div className="names-cat">
                                        <div className="name-sound">
                                            {item.name}
                                        </div>
                                        <div className="category">
                                            {item.category}
                                        </div>
                                    </div>
                                    <input
                                        type="range"
                                        className="vol-amb"
                                        min="0"
                                        max="100"
                                        value={volumes[item.name]}
                                        onChange={(e) => handleVolumeChange(item.name, e.target.value)}
                                        style={{ '--value': `${volumes[item.name]}%` }}
                                    />
                                    <div className="fav">
                                        <X size={16} />
                                    </div>
                                </div>
                            ))
                        }
                    </div>

                    <div className="templates">
                        <div className="top-create">
                            <div className="chat-bar search-temp">
                                <Search size={18} color='rgba(255, 255, 255, 0.394)' />
                                <input type="text" className="search-input" placeholder='Search for Templates.' />
                            </div>
                            <div className="create-sound">
                                Create your own
                            </div>
                        </div>
                        <div className="heads">
                            <div className="heads-sub">
                                <div className="temps-head">
                                    <div className="main-tem">
                                        Sound Templates
                                    </div>
                                    <div className="temps-sub">
                                        Start with a vibe. customize it your way.
                                    </div>
                                </div>
                            </div>
                            <div className="sort">
                                <div className="all card-fil">All</div>
                                <div className="focus-fil card-fil">Focus</div>
                                <div className="relax card-fil">Relax</div>
                                <div className="sleep card-fil">Sleep</div>
                                <div className="study card-fil">Study</div>
                                <div className="meditate card-fil">Meditate</div>
                                <div className="funnel card-fil"><Funnel size={18} /></div>
                            </div>

                        </div>
                        <div className="temps-in">
                            {templates.map((item) => (
                                <div className='temp-card'>
                                    <img src={item.image} alt="" className="temp-banner" />
                                    <div className="metadata">
                                        <div className="name-temp">
                                            {item.title}
                                        </div>
                                        <div className="des">
                                            {item.description}
                                        </div>
                                        <div className="sounds-icons">
                                            {item.sounds.map((icons) => (
                                                <div className='card-ic'>
                                                    {icons.icon}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))

                            }
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default AddSounds