export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>EDUAPP</Text>
      <Text style={styles.message}>Menú principal</Text>
      <Button title="Mis cursos"
        onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')} />
      <Button title="Tareas"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')} />
      <Button title="Perfil"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')} />
      <Text style={styles.message}>Toca el botón para ver el mensaje de bienvenida</Text>
      <Button
        title="ENTRAR"
        onPress={() => Alert.alert('¡Qué tal!', 'Listo para practicar React Native')}
      />
    </View>
  );
}
@@ -22,13 +19,11 @@ const styles = StyleSheet.create({
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    padding: 20,
  },
  message: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
});
