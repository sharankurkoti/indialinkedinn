import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import axios from 'axios';

export default function FeedScreen() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    axios.get('http://10.0.2.2:4000/api/posts') // Android emulator
      .then(res => setPosts(res.data))
      .catch(err => console.error(err));
  }, []);
  return (
    <View style={{flex: 1, padding: 16}}>
      <FlatList
        data={posts}
        keyExtractor={p => p.id}
        renderItem={({item}) => <Text style={{marginBottom: 8}}>{item.content}</Text>}
      />
    </View>
  );
}
