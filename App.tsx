import React from 'react';
import { 
  SafeAreaView, 
  View, 
  Text, 
  TextInput, 
  Image, 
  TouchableOpacity, 
  ScrollView,
} from 'react-native';
import { styles } from './styles';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {}
        <Image
          source={require('./assets/linkedin-logo.png')}
          style={styles.headerLogo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Entrar</Text>
        <Text style={styles.subtitle}>ou cadastre-se no LinkedIn</Text>

        {}
        <TouchableOpacity style={styles.socialButton}>
          <Image
            source={require('./assets/google-logo.png')} 
            style={styles.socialIcon}
          />
          <Text style={styles.socialButtonText}>Entrar com o Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton}>
          <Image
            source={require('./assets/apple-logo.png')}
            style={styles.socialIcon}
          />
          <Text style={styles.socialButtonText}>Entrar com Apple</Text>
        </TouchableOpacity>

        {}
        <Text style={styles.termsTextSmall}>
          Ao clicar em Continuar, você aceita o <Text style={styles.link}>Contrato do Usuário</Text>,
          a <Text style={styles.link}>Política de Privacidade</Text>, e a{' '}
          <Text style={styles.link}>Política de Cookies</Text> do LinkedIn.
        </Text>

        {}
        <View style={styles.dividerContainer}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>ou</Text>
          <View style={styles.dividerLine} />
        </View>

        {}
        <Text style={styles.label}>E-mail ou telefone</Text>
        <TextInput
          style={styles.input}
          placeholder="E-mail ou telefone"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Senha</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.inputPassword}
            placeholder="Senha"
            secureTextEntry={true} 
          />
          <TouchableOpacity>
            {}
            <Text style={styles.eyeText}>Ver</Text>
          </TouchableOpacity>
        </View>

        {}
        <View style={styles.checkboxContainer}>
          <Image
            source={require('./assets/checkbox-checked.png')}
            style={styles.checkbox}
          />
          <Text style={styles.checkboxText}>Lembrar dos meus dados. <Text style={styles.link}>Saiba mais</Text></Text>
        </View>


        <TouchableOpacity>
          <Text style={styles.forgotPassword}>Esqueceu a senha?</Text>
        </TouchableOpacity>

        {}
        <TouchableOpacity style={styles.continueButton}>
          <Text style={styles.continueButtonText}>Continuar</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

export default App;