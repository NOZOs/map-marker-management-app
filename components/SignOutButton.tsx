import { useAuthenticator } from '@aws-amplify/ui-react-native';
import { Pressable, StyleSheet, Text } from 'react-native';

type AuthenticatorContext = {
  user: {
    username: string;
  }
}

// retrieves only the current value of 'user' from 'useAuthenticator'
const userSelector = (context: AuthenticatorContext) => [context.user];

const SignOutButton = () => {
  const { user, signOut } = useAuthenticator(userSelector);
  return (
    <Pressable onPress={signOut} style={styles.buttonContainer}>
      <Text style={styles.buttonText}>
        Hello, {user?.username}! Click here to sign out!
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    backgroundColor: '#ff9900',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default SignOutButton; 