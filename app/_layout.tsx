// app/_layout.tsx
import { DrawerProvider } from '@/contexts/DrawerContext';
import { InspectionProvider } from '@/contexts/InspectionContext';
import { InspectionFormProvider } from '@/contexts/InspectionFormContext';
import { SortedQuestionsProvider } from '@/contexts/SortedQuestionsContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { UserProvider } from '@/contexts/UserContext';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';

import { ErrorBoundary } from '@/utils/ErrorBoundary';
import * as Sentry from '@sentry/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import React, { ReactNode, Suspense, useMemo } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DefaultTheme, PaperProvider } from 'react-native-paper';
import { en, registerTranslation } from 'react-native-paper-dates';
import CustomHeader from './Auth/CustomHeader';


Sentry.init({
  dsn: 'https://49dade63055f6484bd58634286c16197@o4510072561205248.ingest.de.sentry.io/4510072562647120',
  sendDefaultPii: true,
  enableLogs: true,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],
});

registerTranslation('en', en);

interface DBProviderProps {
  children: ReactNode;
}
export default Sentry.wrap(function Layout() {
  const queryClient = useMemo(() => new QueryClient(), []);
  const theme = {
    ...DefaultTheme,
    myOwnProperty: true,
    colors: {
      ...DefaultTheme.colors,
      myOwnColor: '#BADA55',
    },
  };

  function Loader() {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#3194a0" />
      </View>
    );
  }


  return (
    <ErrorBoundary>
      <PaperProvider theme={theme}>
        <ThemeProvider>
          {/* This provider owns the DB connection named "app.db" */}
          <SQLiteProvider databaseName="app.db" >


            <QueryClientProvider client={queryClient}>
              <UserProvider>
                <GestureHandlerRootView style={{ flex: 1 }}>
                  <BottomSheetModalProvider>
                    <InspectionProvider>
                      <InspectionFormProvider>

                        <SortedQuestionsProvider>
                          <DrawerProvider>
                            <View style={styles.container}>
                              <Suspense fallback={<Loader />}>

                                <Stack
                                  initialRouteName="Auth/Login"
                                  screenOptions={(props) => ({
                                    header: () => (
                                      <CustomHeader
                                        title={''}
                                      />
                                    ),
                                  })}
                                >
                                  <Stack.Screen name="Auth/Login" options={{ headerShown: false }} />
                                </Stack>

                              </Suspense>
                            </View>
                          </DrawerProvider>
                        </SortedQuestionsProvider>
                      </InspectionFormProvider>
                    </InspectionProvider>
                  </BottomSheetModalProvider>
                </GestureHandlerRootView>
              </UserProvider>
            </QueryClientProvider>


          </SQLiteProvider>
        </ThemeProvider>
      </PaperProvider>
    </ErrorBoundary>
  );
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  migrationWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 24,
    backgroundColor: '#fff',
  },
  migrationText: { color: '#334155' },
  migrationErr: { color: '#b91c1c', textAlign: 'center' },
  retryBtn: {
    marginTop: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#3194a0',
    borderRadius: 10,
  },
});