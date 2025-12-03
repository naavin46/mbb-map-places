import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { Provider } from 'react-redux';
import store from './src/store';
import { SearchBar, SearchHistory } from './src/components';

const App = () => {
  const handleSelectHistory = () => {
    // When user taps a history item, it will trigger the search
    // SearchBar will handle the rest through Redux
  };

  return (
    <Provider store={store}>
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <SearchBar />
          <SearchHistory onSelectHistory={handleSelectHistory} />
        </ScrollView>
      </SafeAreaView>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContent: {
    paddingBottom: 20,
  },
});

export default App;
