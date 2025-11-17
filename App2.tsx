import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { styles } from './styles2';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {}
        <View style={styles.mainContent}>
          {}
          <Image
            source={require('./assets/linkedin-logo-blue.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={styles.headline}>
            Faça parte de uma comunidade de confiança com 1 bi de profissionais
          </Text>

          {}
          <TouchableOpacity style={styles.buttonPrimary}>
            <Image
              source={require('./assets/google-logo.png')}
              style={styles.icon}
            />
            <Text style={styles.buttonPrimaryText}>Prosseguir com o Google</Text>
          </TouchableOpacity>

          {}
          <TouchableOpacity style={styles.buttonSecondary}>
            <Image
              source={require('./assets/email-icon.png')} 
              style={styles.icon}
            />
            <Text style={styles.buttonSecondaryText}>Entrar com e-mail</Text>
          </TouchableOpacity>
        </View>

        {}
        <View style={styles.footerContent}>
          <Text style={styles.dividerText}>ou</Text>

          <Text style={styles.signupText}>
            Ainda não faz parte do LinkedIn? <Text style={styles.link}>Cadastre-se agora</Text>
          </Text>

          <Text style={styles.termsText}>
            Ao clicar em Aceite e Cadastre-se ou Continue, você aceita o{' '}
            <Text style={styles.link}>Contrato do Usuário</Text>, a{' '}
            <Text style={styles.link}>Política de Privacidade</Text> e a{' '}
            <Text style={styles.link}>Política de Cookies</Text> do LinkedIn.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default App;