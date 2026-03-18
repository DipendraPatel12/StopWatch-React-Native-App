import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import FontAwesome5 from '@react-native-vector-icons/fontawesome5';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './StopWatchStyle';

const StopWatch = ({ route, navigation }) => {
  const { initialTime = 0, initialLapHeading = false } = route?.params || {};
  const [time, setTime] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);
  const [timerMode, setTimerMode] = useState(true);
  const [activeResetAndFlag, setActiveResetAndFlag] = useState(false);
  const [lapData, setLapData] = useState([]);
  const previousLapRef = useRef(0);
  const [lapHeading, setLapHeading] = useState(initialLapHeading);

  useEffect(() => {
    setTime(initialTime);
    setTimerMode(initialTime > 0);
    setIsRunning(false);
    setLapHeading(initialLapHeading);
    setLapData([]);
    previousLapRef.current = 0;
  }, [initialTime]);

  useEffect(() => {
    if (!isRunning) {
      clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setTime(prev => {
        if (timerMode) {
          if (prev <= 10) {
            clearInterval(intervalRef.current);
            return 0;
          }
          return prev - 10;
        } else {
          return prev + 10;
        }
      });
    }, 10);

    return () => clearInterval(intervalRef.current);
  }, [isRunning, timerMode]);

  useEffect(() => {
    const loadLapData = async () => {
      const d = await AsyncStorage.getItem('lapData');
      if (d) {
        setLapData(JSON.parse(d));
      }
    };

    loadLapData();
  }, []);
  const formatTime = ms => {
    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms % 3600000) / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);

    return (
      `${hours.toString().padStart(2, '0')}:` +
      `${minutes.toString().padStart(2, '0')}:` +
      `${seconds.toString().padStart(2, '0')}.` +
      `${milliseconds.toString().padStart(2, '0')}`
    );
  };

  const saveLapToStorage = async () => {
    const currentTime = time;

    const lapDuration = currentTime - previousLapRef.current;

    if (currentTime == 0 && lapDuration == 0) return;
    setLapHeading(true);
    const newLap = {
      id: Date.now().toString(),
      totalTime: currentTime,
      lapTime: lapDuration,
    };

    const updatedData = [newLap, ...lapData];

    setLapData(updatedData);
    await AsyncStorage.setItem('lapData', JSON.stringify(updatedData));

    previousLapRef.current = currentTime;
  };
  return (
    <>
      <View style={styles.container}>
        <View style={styles.innerContainer}>
          <View style={styles.stopWatchContainer}>
            <Text style={styles.timerText}>{formatTime(time)}</Text>
          </View>

          <View style={styles.lapContainer}>
            {lapHeading ? (
              <View style={styles.lapRow}>
                <Text style={styles.lapText}>Lap</Text>
                <Text style={styles.lapText}>Lap time</Text>
                <Text style={styles.lapText}>Total</Text>
              </View>
            ) : null}
            <FlatList
              data={lapData}
              keyExtractor={item => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <View style={styles.lapRowStyle}>
                  <Text style={styles.lapRowTextColor}>
                    Lap {(lapData.length - index).toString().padStart(2, '0')}
                  </Text>

                  <Text style={styles.lapRowTextColor}>
                    {formatTime(item.lapTime)}
                  </Text>

                  <Text style={styles.lapRowTextColor}>
                    {formatTime(item.totalTime)}
                  </Text>
                </View>
              )}
            />
          </View>

          <View style={styles.btnContainer}>
            {activeResetAndFlag && !timerMode ? (
              <TouchableOpacity
                style={{
                  backgroundColor: 'grey',
                  ...styles.btn,
                }}
                onPress={() => {
                  setIsRunning(false);
                  setTime(0);
                  previousLapRef.current = 0;
                  setLapData([]);
                  setLapHeading(false);
                  AsyncStorage.removeItem('lapData');
                }}
              >
                <FontAwesome5
                  name="redo-alt"
                  size={20}
                  color="white"
                  iconStyle="solid"
                />
              </TouchableOpacity>
            ) : null}

            <TouchableOpacity
              style={{
                backgroundColor: 'red',
                ...styles.btn,
              }}
              onPress={() => {
                setIsRunning(!isRunning);
                setActiveResetAndFlag(true);
              }}
            >
              <FontAwesome5
                name={isRunning ? 'pause' : 'play'}
                size={20}
                color="white"
                iconStyle="solid"
              />
            </TouchableOpacity>
            {activeResetAndFlag && !timerMode ? (
              <TouchableOpacity
                style={{
                  backgroundColor: 'grey',
                  ...styles.btn,
                }}
                onPress={() => saveLapToStorage()}
              >
                <FontAwesome5
                  name="flag"
                  size={20}
                  color="white"
                  iconStyle="solid"
                />
              </TouchableOpacity>
            ) : null}

            {timerMode ? (
              <TouchableOpacity
                style={{
                  backgroundColor: 'grey',
                  ...styles.btn,
                }}
                onPress={() => {
                  navigation.navigate('Timer');
                  setTime(0);
                  setTimerMode(false);
                  setIsRunning(false);
                }}
              >
                <Text>Cancel</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </View>
    </>
  );
};

export default StopWatch;
