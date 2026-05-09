import React from 'react'
import Frame from './components/Frame/Frame'
import Sidebar from './components/sidebar/Sidebar'
import Chat from './components/chat/Chat'
import Members from './components/members/Members'
import Amb from './components/amb/Amb'
import Sticky from './components/sticky/Sticky'
import Bgm from './components/bgm/Bgm'
import Focus from './components/focus/Focus'
import Profile from './components/profile/Profile'
import AddSounds from './components/AddSounds/AddSounds'

import { useState } from 'react'

const App = () => {

  const [visible, setVisible] = useState(null)

  return (
    <div className='all'>
      <Frame />
      <Sidebar />
      <Chat />
      <Members />
      <Amb setVisible={setVisible}/>
      <Sticky />
      <Bgm />
      <Focus />
      <Profile />
      <AddSounds visible={visible} setVisible={setVisible}/>
    </div>
  )
}

export default App
