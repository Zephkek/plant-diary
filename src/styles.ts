import { StyleSheet } from 'react-native';

export const colors = {
  ink: '#12261d',
  grey: '#56655d',
  soft: '#f0f4f1',
  green: '#176b45',
  blue: '#1464b3',
  red: '#b3261e',
  pink: '#fbe9e7',
  water: '#8ec5f7',
  tank: '#e3f1fd',
  dry: '#ffe1cf',
  orange: '#a83708',
};

export const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  screen: {
    flex: 1,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  page: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 24,
    gap: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  list: {
    paddingBottom: 4,
    gap: 14,
  },
  headline: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 6,
    color: colors.ink,
  },
  message: {
    padding: 24,
    fontSize: 17,
    textAlign: 'center',
    color: colors.grey,
  },
  emptyPicture: {
    width: 240,
    height: 240,
    marginTop: 40,
    alignSelf: 'center',
  },

  card: {
    flexDirection: 'row',
    height: 156,
    borderRadius: 26,
    overflow: 'hidden',
  },
  cardPhoto: {
    width: '46%',
    height: '100%',
    backgroundColor: colors.soft,
  },
  hero: {
    height: 300,
    flexGrow: 1,
    borderRadius: 30,
    overflow: 'hidden',
  },
  heroPhoto: {
    flex: 1.5,
    width: '100%',
    backgroundColor: colors.soft,
  },

  tank: {
    flex: 1,
    padding: 18,
    overflow: 'hidden',
    backgroundColor: colors.tank,
  },
  tankDry: {
    backgroundColor: colors.dry,
  },
  water: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -12,
    backgroundColor: colors.water,
  },
  wave: {
    position: 'absolute',
    top: -11,
    width: 700,
    height: 12,
  },
  name: {
    fontSize: 21,
    fontWeight: '800',
    color: colors.ink,
  },
  nameBig: {
    fontSize: 36,
    letterSpacing: -0.5,
  },
  place: {
    fontSize: 15,
    marginTop: 2,
    color: colors.ink,
  },
  placeBig: {
    fontSize: 18,
  },
  status: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 'auto',
    color: colors.ink,
  },
  statusBig: {
    fontSize: 22,
  },
  statusDry: {
    color: colors.orange,
  },

  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 18,
    borderRadius: 22,
    backgroundColor: colors.soft,
  },
  detailLabel: {
    fontSize: 14,
    color: colors.grey,
  },
  detailValue: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 2,
    color: colors.ink,
  },

  button: {
    minWidth: '48%',
    padding: 16,
    borderWidth: 2,
    borderRadius: 18,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '700',
  },
  warning: {
    padding: 18,
    gap: 14,
    borderRadius: 22,
    backgroundColor: colors.pink,
  },
  warningText: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.red,
  },

  formPhoto: {
    width: '100%',
    height: 110,
    maxHeight: 190,
    flexGrow: 1,
    borderRadius: 26,
  },
  input: {
    padding: 18,
    fontSize: 17,
    borderRadius: 18,
    color: colors.ink,
    backgroundColor: colors.soft,
  },
  stepper: {
    width: '48%',
    padding: 16,
    borderRadius: 22,
    alignItems: 'center',
    backgroundColor: colors.soft,
  },
  stepperText: {
    fontSize: 15,
    color: colors.grey,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 6,
  },
  stepperValue: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.ink,
  },
  stepperButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  stepperSign: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.green,
  },
  disabled: {
    opacity: 0.35,
  },
});
