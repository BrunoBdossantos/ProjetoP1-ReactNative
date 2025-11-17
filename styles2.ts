import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', 
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between', 
    padding: 20,
  },
  mainContent: {
    alignItems: 'center', 
    paddingTop: 40, 
  },
  logo: {
    width: width * 0.8, 
    height: 370,
    marginBottom: 30,
  },
  headline: {
    fontSize: 20, 
    fontWeight: '300',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 60,
    paddingHorizontal: 20, 
  },
  buttonPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A66C2',
    borderRadius: 25,
    paddingVertical: 12,
    marginBottom: 15,
    width: '100%',
  },
  buttonPrimaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 25,
    paddingVertical: 12,
    marginBottom: 15,
    width: '100%',
  },
  buttonSecondaryText: {
    color: '#333333',
    fontSize: 16,
    fontWeight: 'bold',
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  footerContent: {
    alignItems: 'center',
    paddingBottom: 60, 
  },
  dividerText: {
    color: '#666666',
    fontSize: 14,
    marginBottom: 20,
  },
  signupText: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 20,
  },
  link: {
    color: '#0A66C2',
    fontWeight: 'bold',
  },
  termsText: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
  },
});