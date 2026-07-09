import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function LoginScreen(): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>登录</Text>
      <Text style={styles.subtitle}>登录页面 — 待实现</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f7fa',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
  },
});

export default LoginScreen;
