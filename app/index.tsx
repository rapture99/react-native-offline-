// app/index.tsx
import { Redirect } from 'expo-router';

export default function Index() {
  // const { user, loading } = useUser(); // loading while restoring token

  // if (loading) {
  //   return (
  //     <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
  //       <ActivityIndicator />
  //     </View>
  //   );
  // }

  // if (!user) {
  //   return <Redirect href="/Auth/Login" />;
  // }

  return <Redirect href="/Auth/Login" />
}
