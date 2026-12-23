export default function App() {
  return (
    <View>
      <Text>EDUAPP</Text>
      <Text>Menú principal</Text>
      <Button title="Mis cursos"
        onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')} />
      <Button title="Tareas"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')} />
      <Button title="Perfil"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')} />
      <Text>UETS</Text>
      <Text>Bienvenido a tu segunda casa</Text>
      <Button
        title="Oferta académica"
        onPress={() => Alert.alert('Oferta académica', 'Conoce nuestras áreas y programas de estudiode hasta 6 áreas incluyendo progra')}
      />
      <Button
        title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Revisa los horarios de clases extendidos hasta las 6 de la tarde :D')}
      />
      <Button
        title="Contacto"
        onPress={() => Alert.alert('Contacto', 'Comunícate con secretaría ol en nuestra web')}
      />
    </View>
  );
}
