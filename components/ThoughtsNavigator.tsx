import { createNativeStackNavigator } from "@react-navigation/native-stack"
import Thoughts from "./Thoughts"
import Thought from "./Thought"

const Stack = createNativeStackNavigator()
export type StackParamList = {
  Thoughts: undefined,
  Thought: {
    id: string
  }
}

export function ThoughtsNavigator() {
  return (
    <Stack.Navigator initialRouteName="Thoughts">
      <Stack.Screen name="Thoughts" component={Thoughts} options={{headerShown:false}}/>
      <Stack.Screen name="Thought" component={Thought}/>
    </Stack.Navigator>
  )
}