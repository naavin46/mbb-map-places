import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  List,
  Text,
  Card,
  ActivityIndicator,
} from '@ant-design/react-native';
import {IconOutline} from '@ant-design/icons-react-native';

const SearchResults = ({suggestions, loading, onSelectPlace}) => {
  if (loading) {
    return (
      <Card style={styles.loadingCard}>
        <ActivityIndicator size="small" color="#1890ff" />
      </Card>
    );
  }

  const renderItem = ({item}) => (
    <List.Item
      key={item.place_id}
      style={styles.listItem}
      onPress={() => onSelectPlace(item)}>
      <View style={styles.resultRow}>
        <IconOutline
          name="environment"
          size={16}
          color="#1890ff"
          style={styles.itemIcon}
        />
        <View style={styles.textContainer}>
          <Text style={styles.mainText}>{item.main_text}</Text>
          <Text style={styles.secondaryText}>{item.secondary_text}</Text>
        </View>
      </View>
    </List.Item>
  );

  return (
    <Card style={styles.container}>
      <FlatList
        data={suggestions}
        renderItem={renderItem}
        keyExtractor={item => item.place_id}
        scrollEnabled={false}
        nestedScrollEnabled={false}
      />
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    maxHeight: 300,
  },
  loadingCard: {
    marginTop: 8,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 6,
  },
  listItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  itemIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  textContainer: {
    flex: 1,
  },
  mainText: {
    fontSize: 15,
    color: '#000',
    marginBottom: 4,
  },
  secondaryText: {
    fontSize: 13,
    color: '#999',
  },
});

export default SearchResults;
