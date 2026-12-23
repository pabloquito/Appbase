export default function App() {
  return (
    <View>
      <Text>UETS</Text>
      <Text>Bienvenido a la mejor insitucion</Text>
      <Text>Mi agenda</Text>
      <Text>Pablo Quito</Text>
      <Button
        title="Oferta académica"
        onPress={() => Alert.alert('Oferta académica', 'Conoce nuestras áreas y programas de estudiode hasta 6 áreas incluyendo progra')}
        title="Clases"
        onPress={() => Alert.alert('Clases', 'Consulta tus próximas clases del día')}
      />
      <Button
        title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Revisa los horarios de clases extendidos hasta las 6 de la tarde :D')}
        title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Revisa tus tareas pednientes')}
      />
      <Button
        title="Contacto"
        onPress={() => Alert.alert('Contacto', 'Comunícate con secretaría ol en nuestra web')}
        title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'Mira fechas importantes')}
      />
    </View>
  );
