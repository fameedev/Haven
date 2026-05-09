import React from 'react'
import './chat.css'
import ChatComp from '../ChatComp/ChatComp'
import { EllipsisVertical, Search, UserPlus } from 'lucide-react'
import { CgUserAdd } from 'react-icons/cg'


const Chat = () => {


    return (
        <div className='chat'>
            <div className="name-chat">
                <div className="pfp-chat">
                    <img src="/room-pfp/lib.png" alt="" className="pfp" />
                </div>
                <div className="names">
                    <div className="name">
                        Library Lounge
                    </div>
                    <div className="types">
                        deep focus , soft rain
                    </div>
                </div>
                <div className="icons">
                    <div className="search">
                        <Search size={18}/>
                    </div>
                    <div className="invite">
                        <UserPlus size={18}/>
                    </div>
                    <div className="more">
                        <EllipsisVertical size={18}/>
                    </div>
                </div>
            </div>
            <img playinline loop autoPlay src="/rooms/train.png" alt="" className="bg" />

            <div className="overlay"></div>

            <div className="content">
                <ChatComp />
            </div>
        </div>
    )
}

export default Chat