import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.schoolName}>EMSI MAARIF 3</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Reconnue par l'État</Text>
          </View>
        </View>

        <Image
          source={require('./assets/emsi.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>


      <View style={styles.card}>
        <Image
          source={require('./assets/avatar.png')} 
          style={styles.avatar}
        />

        <View style={styles.info}>
          <Text style={styles.label}>
            Nom : <Text style={styles.value}>MARZAK</Text>
          </Text>
          <Text style={styles.label}>
            Prénom : <Text style={styles.value}>ASSIA</Text>
          </Text>
          <Text style={styles.label}>
            Filière : <Text style={styles.value}>Génie Informatique — Cybersécurité</Text>
          </Text>
          <Text style={styles.label}>
            Année universitaire : <Text style={styles.value}>2025 / 2026</Text>
          </Text>
          <Text style={styles.label}>
            ID Étudiant : <Text style={styles.value}>C-32023-001264</Text>
          </Text>
        </View>
      </View>


      <Text style={styles.footer}>© EMSI Casablanca — Tous droits réservés</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2f7',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  header: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  headerLeft: {
    alignItems: 'flex-start',
  },
  logo: {
    width: 120,
    height: 120,
  },
  schoolName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
    letterSpacing: 1,
  },
  badge: {
    backgroundColor: '#00b341',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  // --- CARD ---
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 25,
    width: '90%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#00b341',
  },
  info: {
    alignItems: 'flex-start',
    width: '100%',
    gap: 8,
  },
  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  value: {
    fontSize: 17,
    color: '#111827',
    fontWeight: 'bold',
  },
  footer: {
    marginTop: 30,
    fontSize: 12,
    color: '#6b7280',
  },
});
