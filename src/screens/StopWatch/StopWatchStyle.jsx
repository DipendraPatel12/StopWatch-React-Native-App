import { StyleSheet } from 'react-native';

export default styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stopWatchContainer: {
    height: 250,
    width: 250,
    backgroundColor: '#263238',
    margin: 20,
    borderRadius: 200,
    elevation: 50,
    shadowColor: 'red',
    elevation: 30,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 2,
  },
  lapContainer: { width: 300, height: 300, gap: 15 },
  lapRow: { flexDirection: 'row', justifyContent: 'space-around', gap: 60 },
  lapText: { color: 'grey', fontWeight: '500' },
  lapRowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  lapRowTextColor: { color: 'white' },
  btnContainer: { flexDirection: 'row', gap: 25 },
  btn: {
    borderRadius: 50,
    marginBottom: 20,
    height: 65,
    width: 65,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerText: {
    fontSize: 30,
    color: 'white',
    fontWeight: 'bold',
  },
});
