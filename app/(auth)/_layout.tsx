

import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Slot } from 'expo-router'
import { Text } from 'react-native'

const Layout = () => {
  return (
   <SafeAreaView>
    <Text> Auth Layout</Text>
    <Slot />
   </SafeAreaView>
  )
}

export default Layout