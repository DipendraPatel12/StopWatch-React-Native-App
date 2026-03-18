
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';

import HomeTab from './src/navigations/HomeTab'
const App = () => {
  return (
    <>
    <NavigationContainer>
     <HomeTab></HomeTab>
    </NavigationContainer>
    </>
  )
}

export default App