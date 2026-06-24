import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Provider as PaperProvider, TextInput, Button, Card, Title, Snackbar } from 'react-native-paper';

// Import đúng từ file config, không khởi tạo lại ở đây
import { auth, db } from './src/firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');

  // Hàm lưu thông tin cá nhân (SĐT, Địa chỉ)
  const handleSaveProfile = async (uid, phone, address) => {
    try {
      await setDoc(doc(db, "users", uid), {
        phoneNumber: phone,
        address: address,
      }, { merge: true });
      alert("Cập nhật thông tin thành công!");
    } catch (err) {
      console.error("Lỗi lưu dữ liệu:", err);
    }
  };

  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("Đăng nhập thành công, UID:", userCredential.user.uid);
      // Bạn có thể gọi handleSaveProfile ở đây sau khi đăng nhập thành công nếu cần
    } catch (err) {
      console.error("Lỗi đăng nhập:", err.message);
      setError(err.message);
      setVisible(true);
    }
  };

  return (
    <PaperProvider>
      <View style={styles.container}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>Đăng nhập hệ thống</Title>
            <TextInput label="Email" value={email} onChangeText={setEmail} mode="outlined" style={styles.input} keyboardType="email-address" />
            <TextInput label="Mật khẩu" value={password} onChangeText={setPassword} secureTextEntry mode="outlined" style={styles.input} />
            <Button mode="contained" onPress={handleLogin} style={styles.button}>Đăng nhập</Button>
          </Card.Content>
        </Card>
        <Snackbar visible={visible} onDismiss={() => setVisible(false)} duration={3000}>{error}</Snackbar>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  card: { padding: 10 },
  title: { textAlign: 'center', marginBottom: 20 },
  input: { marginBottom: 15 },
  button: { marginTop: 10, padding: 5 }
});