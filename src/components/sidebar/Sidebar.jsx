import React from 'react'
import './sidebar.css'
import { Plus , Code, Home, Compass, MessageCircle, Users, ClipboardList, Bookmark } from 'lucide-react'
import { GrTask } from 'react-icons/gr'

const Sidebar = () => {
    return (
        <div className='sidebar'>
            <div className="main">
                <div className="name-room">
                    <Code size={18} color='lightblue'/>
                    RandomRoom
                </div>
                <div className="create">
                    <Plus size={17}/>
                    Create Room
                </div>

            </div>

            <div className="all-main">
                <div className="home card">
                    <Home size={21}/>
                    Home
                </div>
                <div className="explore card">
                    <Compass size={21}/>
                    Explore
                </div>
                <div className="messages card">
                    <MessageCircle size={21}/>
                    Messages
                </div>
                    <div className="friends card">
                        <Users size={21}/>
                        Friends
                    </div>
                    <div className="tasks card">
                        <ClipboardList size={21}/>
                        Tasks
                    </div>
                    <div className="bookmarks card">
                        <Bookmark size={21}/>
                        Bookmarks
                    </div>
            </div>
        </div>
    )
}

export default Sidebar
