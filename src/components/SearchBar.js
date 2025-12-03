import React, {useState} from 'react';
import {View, TextInput, StyleSheet, Pressable} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {IconOutline} from '@ant-design/icons-react-native';
import {
  fetchAutocompleteSuggestions,
  selectPlace,
} from '../reducers/placesSlice';
import SearchResults from './SearchResults';

const SearchBar = () => {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();
  const suggestions = useSelector(state => state.places.suggestions);
  const loading = useSelector(state => state.places.loading);

  const handleInputChange = text => {
    setInput(text);
    dispatch(fetchAutocompleteSuggestions(text));
  };

  const handleSelectPlace = place => {
    setInput(place.description);
    dispatch(selectPlace(place));
  };

  const handleClear = () => {
    setInput('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <IconOutline name="search" size={18} color="#999" />
        <TextInput
          style={styles.input}
          placeholder="Search location..."
          value={input}
          onChangeText={handleInputChange}
          placeholderTextColor="#999"
        />
        {input.length > 0 && (
          <Pressable style={styles.clearButton} onPress={handleClear}>
            <IconOutline name="close" size={16} color="#999" />
          </Pressable>
        )}
      </View>
      {suggestions.length > 0 && (
        <SearchResults
          suggestions={suggestions}
          loading={loading}
          onSelectPlace={handleSelectPlace}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: 'white',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 50,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: 'black',
  },
  clearButton: {
    padding: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SearchBar;
