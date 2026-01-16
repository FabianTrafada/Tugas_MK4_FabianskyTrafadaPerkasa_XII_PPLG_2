import { useState } from "react";
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const projects = [
  { 
    id: 1, 
    title: 'E-Commerce App', 
    desc: 'Full-stack mobile shopping app with cart, payment integration, and order tracking.',
    tech: 'React Native • Node.js • MongoDB',
    image: 'https://picsum.photos/seed/ecom/400/200',
    link: 'https://github.com/thoriq/ecommerce-app'
  },
  { 
    id: 2, 
    title: 'Task Manager', 
    desc: 'Productivity app with drag-drop tasks, reminders, and team collaboration features.',
    tech: 'React Native • Firebase • Redux',
    image: 'https://picsum.photos/seed/task/400/200',
    link: 'https://github.com/thoriq/task-manager'
  },
  { 
    id: 3, 
    title: 'Weather Dashboard', 
    desc: 'Real-time weather app with location-based forecasts and beautiful animations.',
    tech: 'React Native • OpenWeather API',
    image: 'https://picsum.photos/seed/weather/400/200',
    link: 'https://github.com/thoriq/weather-app'
  },
];

const App = () => {
  const [isDark, setIsDark] = useState(true);

  const theme = {
    bg: isDark ? '#000' : '#fff',
    card: isDark ? '#111' : '#f5f5f5',
    title: isDark ? '#fff' : '#000',
    subtitle: isDark ? '#888' : '#666',
    border: isDark ? '#333' : '#ddd',
    toggle: isDark ? '#222' : '#eee',
    toggleText: isDark ? '#fff' : '#000',
    button: isDark ? '#fff' : '#000',
    buttonText: isDark ? '#000' : '#fff',
  };

  const openLinkedIn = () => {
    Linking.openURL('https://linkedin.com/in/your-profile');
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Pressable
          style={[styles.toggle, { backgroundColor: theme.toggle }]}
          onPress={() => setIsDark(!isDark)}
        >
          <Text style={[styles.toggleText, { color: theme.toggleText }]}>
            {isDark ? '☀️' : '🌙'}
          </Text>
        </Pressable>
      </View>

      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Image
          source={{
            uri: 'https://cdn.discordapp.com/attachments/1430444870471782475/1461265838593015913/IMG_3561.jpg?ex=6969ed5c&is=69689bdc&hm=b230e0f2ea5c3db83421b56e4aaf7fa1e14ad84e744fd70738477c98ae48525d&animated=true'
          }}
          style={[styles.image, { borderColor: theme.border }]}
        />
        <Text style={[styles.title, { color: theme.title }]}>Thoriq</Text>
        <Text style={[styles.subtitle, { color: theme.subtitle }]}>Mobile Developer</Text>
        <Text style={[styles.bio, { color: theme.subtitle }]}>
          Passionate about building beautiful, performant mobile experiences. Currently exploring React Native and the mobile ecosystem.
        </Text>
        <Pressable
          style={[styles.button, { backgroundColor: theme.button }]}
          onPress={openLinkedIn}
        >
          <Text style={[styles.buttonText, { color: theme.buttonText }]}>Contact Me</Text>
        </Pressable>
      </View>

      <View style={styles.projectsSection}>
        <Text style={[styles.sectionTitle, { color: theme.title }]}>Projects</Text>
        {projects.map((project) => (
          <View key={project.id} style={[styles.projectCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Image source={{ uri: project.image }} style={styles.projectImage} />
            <Text style={[styles.projectTitle, { color: theme.title }]}>{project.title}</Text>
            <Text style={[styles.projectDesc, { color: theme.subtitle }]}>{project.desc}</Text>
            <Text style={[styles.projectTech, { color: theme.subtitle }]}>{project.tech}</Text>
            <Pressable
              style={[styles.previewButton, { borderColor: theme.border }]}
              onPress={() => Linking.openURL(project.link)}
            >
              <Text style={[styles.previewText, { color: theme.title }]}>View Project →</Text>
            </Pressable>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    width: '100%',
    alignItems: 'flex-end',
    marginBottom: 40,
    marginTop: 20,
  },
  toggle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleText: {
    fontSize: 20,
  },
  card: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
    alignSelf: 'center',
  },
  image: {
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: 20,
    borderWidth: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    letterSpacing: 0.5,
  },
  bio: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 20,
  },
  button: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 24,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  projectsSection: {
    marginTop: 40,
    width: '100%',
    maxWidth: 320,
    alignSelf: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  projectCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  projectImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 12,
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  projectDesc: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  projectTech: {
    fontSize: 11,
    fontWeight: '500',
    opacity: 0.7,
  },
  previewButton: {
    marginTop: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  previewText: {
    fontSize: 13,
    fontWeight: '600',
  },
});

export default App;
