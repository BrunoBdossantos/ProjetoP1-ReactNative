import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContainer: {
    padding: 20,
  },
  headerLogo: {
    width: 120,
    height: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#0A66C2',
    marginBottom: 20,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', 
    borderWidth: 1,
    borderColor: '#666666', 
    borderRadius: 25,
    paddingVertical: 12,
    marginBottom: 10,
    width: '100%', 
  },
  socialIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  socialButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#444444',
  },
  termsTextSmall: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  link: {
    color: '#0A66C2', 
    fontWeight: 'bold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  dividerText: {
    marginHorizontal: 10,
    color: '#666666',
    fontSize: 14,
  },
  label: {
    fontSize: 14,
    color: '#444444',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#666666',
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 15,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#666666',
    borderRadius: 4,
    marginBottom: 15,
  },
  inputPassword: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 12,
    fontSize: 16,
  },
  eyeText: {
    padding: 10,
    color: '#0A66C2',
    fontWeight: 'bold',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  checkbox: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  checkboxText: {
    fontSize: 14,
    color: '#333333',
  },
  forgotPassword: {
    color: '#0A66C2',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 20,
  },
  continueButton: {
    backgroundColor: '#0A66C2',
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#FFFFFF', 
    fontSize: 18,
    fontWeight: 'bold',
  },
});