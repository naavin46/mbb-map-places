import React from 'react';
import {FlatList, StyleSheet, Alert, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {List, Button, Text, Card} from '@ant-design/react-native';
import {IconOutline} from '@ant-design/icons-react-native';
import {clearHistory} from '../reducers/placesSlice';

const SearchHistory = ({onSelectHistory}) => {
  const dispatch = useDispatch();
  const history = useSelector(state => state.places.searchHistory);

  const handleClearHistory = () => {
    Alert.alert(
      'Clear Search History',
      'Are you sure you want to clear all search history?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear',
          onPress: () => dispatch(clearHistory()),
          style: 'destructive',
        },
      ],
    );
  };

  if (history.length === 0) {
    return null;
  }

  const renderItem = ({item}) => (
    <List.Item
      key={item}
      style={styles.historyItem}
      onPress={() => onSelectHistory(item)}>
      <View style={styles.historyRow}>
        <IconOutline
          name="clock-circle"
          size={15}
          color="gray"
          style={styles.historyIcon}
        />
        <View style={styles.textContainer}>
          <Text style={styles.historyText}>{item}</Text>
        </View>
      </View>
    </List.Item>
  );

  return (
    <Card style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Recent Searches</Text>
        <Button
          size="small"
          type="ghost"
          onPress={handleClearHistory}>
          Clear
        </Button>
      </View>
      <FlatList
        data={history}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        scrollEnabled={false}
        nestedScrollEnabled={false}
      />
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 15,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerText: {
    fontSize: 15,
    fontWeight: '500',
    color: 'black',
    borderColor: 'red',
  },
  historyItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyIcon: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  historyText: {
    fontSize: 15,
  },
});

export default SearchHistory;
