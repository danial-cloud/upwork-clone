import React from 'react'
import ProfileSidebar from './ProfileSidebar'
import RightContainer from './RightContainer'

const MainArea = () => {
  return (
    <div className='flex'>
      <div className='left-sidebar'>
        <ProfileSidebar />
      </div>
      <div className='right-main-area '>
        <RightContainer/>
      </div>
    </div>
  )
}

export default MainArea