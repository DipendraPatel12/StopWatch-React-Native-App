import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useRef, useState } from 'react';
import FontAwesome5 from '@react-native-vector-icons/fontawesome5';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import styles from './TimerStyle';
const ITEM_HEIGHT = 50;
const VISIBLE_ROWS = 3;

const Timer = ({ navigation }) => {
  const hoursData = Array.from({ length: 24 }, (_, i) => i);
  const minSecData = Array.from({ length: 60 }, (_, i) => i);

  const [hour, setHour] = useState(0);
  const [minute, setMinute] = useState(0);
  const [second, setSecond] = useState(0);
  const [timerName, setTimerName] = useState('');
  const [savedTimer, setSavedTimer] = useState({
    savedHour: hour,
    savedMinute: minute,
    savedSecond: second,
  });
  const [visible, setVisible] = useState(false);

  const [freqSavedTimers, setFreqSavedTimers] = useState([]);
  const hourRef = useRef(null);
  const minuteRef = useRef(null);
  const secondRef = useRef(null);

  useEffect(() => {
    setSavedTimer({
      savedHour: hour,
      savedMinute: minute,
      savedSecond: second,
    });
  }, [hour, minute, second]);

  useEffect(() => {
    const loadData = async () => {
      const data = await getFreqTimerFromStorage();
      setFreqSavedTimers(data);
    };

    loadData();
  }, []);

  const save = async () => {
    console.warn('nam', timerName);
    if (!timerName) {
      Alert.alert('Timer Name Required!');
      return;
    }
    setVisible(!visible);

    const data = [{ ...savedTimer, timerName }, ...freqSavedTimers];
    console.warn('data', data);
    setFreqSavedTimers(data);

    await AsyncStorage.setItem('savedTimers', JSON.stringify(data));
    setTimerName('');
  };

  const setFreqTimerToStorage = async () => {
    await AsyncStorage.setItem(
      'savedTimers',
      JSON.stringify(freqSavedTimers) || [],
    );
  };
  const getFreqTimerFromStorage = async () => {
    const timers = await AsyncStorage.getItem('savedTimers');
    return JSON.parse(timers) || [];
  };

  const renderWheel = (data, value, setValue, listRef) => (
    <FlatList
      ref={listRef}
      data={data}
      keyExtractor={(item, index) => index.toString()}
      showsVerticalScrollIndicator={false}
      snapToInterval={ITEM_HEIGHT}
      decelerationRate="fast"
      style={{ height: ITEM_HEIGHT * VISIBLE_ROWS }}
      contentContainerStyle={{ paddingVertical: ITEM_HEIGHT }}
      onMomentumScrollEnd={event => {
        const index = Math.round(
          event.nativeEvent.contentOffset.y / ITEM_HEIGHT,
        );
        setValue(data[index]);
      }}
      renderItem={({ item }) => (
        <View style={{ ...styles.item, height: ITEM_HEIGHT }}>
          <Text style={[styles.itemText]}>{String(item).padStart(2, '0')}</Text>
        </View>
      )}
    />
  );

  const setFrequentTimer = item => {
    setHour(item.savedHour);
    setMinute(item.savedMinute);
    setSecond(item.savedSecond);

    hourRef.current?.scrollToOffset({
      offset: item.savedHour * ITEM_HEIGHT,
      animated: true,
    });

    minuteRef.current?.scrollToOffset({
      offset: item.savedMinute * ITEM_HEIGHT,
      animated: true,
    });

    secondRef.current?.scrollToOffset({
      offset: item.savedSecond * ITEM_HEIGHT,
      animated: true,
    });
  };

  const checkTimerExist = async () => {
    if (
      savedTimer.savedHour === 0 &&
      savedTimer.savedMinute === 0 &&
      savedTimer.savedSecond === 0
    ) {
      Alert.alert('Set Valid Timer!');
      return;
    }
    const exits = freqSavedTimers.some(
      item =>
        item.savedHour === savedTimer.savedHour &&
        item.savedMinute === savedTimer.savedMinute &&
        item.savedSecond === savedTimer.savedSecond,
    );
    if (exits) {
      Alert.alert('Timer Already Exists!');
      return;
    }

    setVisible(!visible);
  };

  const playTimer = async () => {
    await AsyncStorage.removeItem('lapData');
    const totalMs = hour * 3600000 + minute * 60000 + second * 1000;

    navigation.navigate('Stopwatch', {
      initialTime: totalMs,
      lapHeading: false,
    });
  };
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.row}>
          {renderWheel(hoursData, hour, setHour, hourRef)}
          <Text style={styles.colon}>:</Text>
          {renderWheel(minSecData, minute, setMinute, minuteRef)}
          <Text style={styles.colon}>:</Text>
          {renderWheel(minSecData, second, setSecond, secondRef)}
        </View>

        <View style={styles.timerContainer}>
          <View style={styles.freqTimeHeader}>
            <Text style={{ color: 'white' }}>Frequently used timers</Text>
            <TouchableOpacity
              onPress={() => {
                checkTimerExist();
              }}
            >
              <Text style={{ color: '#E57373' }}>Add</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={freqSavedTimers}
            keyExtractor={(item, index) => index.toString()}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => {
                  setFrequentTimer(item);
                }}
              >
                <Text style={{ color: 'white' }}>
                  {' '}
                  {item.timerName || `Timer-${index}`}{' '}
                </Text>
                <Text style={{ color: 'white' }}>
                  {String(item.savedHour).padStart(2, '0')} :{' '}
                  {String(item.savedMinute).padStart(2, '0')} :{' '}
                  {String(item.savedSecond).padStart(2, '0')}
                </Text>
              </TouchableOpacity>
            )}
          ></FlatList>
        </View>

        <View>
          <TouchableOpacity style={styles.btn} onPress={() => playTimer()}>
            <FontAwesome5
              name="play"
              size={20}
              color="white"
              iconStyle="solid"
            />
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        visible={visible}
        animationType="fade"
        transparent={true}
        style={{ backgroundColor: 'black' }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.innerBox}>
            <Text style={{ color: 'white', fontSize: 40 }}>Timer</Text>
            <TextInput
              placeholderTextColor="white"
              placeholder="Enter Timer Name"
              value={timerName}
              onChangeText={text => {
                setTimerName(text);
              }}
              style={styles.input}
            ></TextInput>
            <View style={styles.modelBtnContainer}>
              <TouchableOpacity
                style={styles.modalBtn}
                onPress={() => {
                  setVisible(!visible);
                }}
              >
                <Text style={{ color: 'white' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalBtn}
                onPress={() => {
                  save();
                }}
              >
                <Text style={{ color: 'white' }}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Timer;
