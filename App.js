import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, TouchableOpacity } from 'react-native';
import { auth, db } from './firebaseConfig';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "firebase/firestore";

export default function App() {
  const [screen, setScreen] = useState("login");

  // Auth
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Firestore
  const [taches, setTaches] = useState([]);
  const [nouvelleTache, setNouvelleTache] = useState("");

  // Créer un compte
  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      console.log("✅ Utilisateur créé !");
      setScreen("tasks");
    } catch (error) {
      console.error("❌ Erreur création:", error);
    }
  };

  // Se connecter
  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      console.log("✅ Connecté !");
      setScreen("tasks");
    } catch (error) {
      console.error("❌ Erreur login:", error);
    }
  };

  // Déconnexion
  const logout = async () => {
    await signOut(auth);
    setScreen("login");
  };

  // Ajouter une tâche personnalisée
  const ajouterTache = async () => {
    if (nouvelleTache.trim().length === 0) return;
    try {
      await addDoc(collection(db, "taches"), {
        titre: nouvelleTache,
        fait: false,
      });
      console.log("✅ Tâche ajoutée !");
      setNouvelleTache("");
      lireTaches();
    } catch (error) {
      console.error("❌ Erreur ajout:", error);
    }
  };

  // Supprimer une tâche
  const supprimerTache = async (id) => {
    try {
      await deleteDoc(doc(db, "taches", id));
      console.log("🗑️ Tâche supprimée !");
      lireTaches();
    } catch (error) {
      console.error("❌ Erreur suppression:", error);
    }
  };

  // Lire les tâches
  const lireTaches = async () => {
    const querySnapshot = await getDocs(collection(db, "taches"));
    const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setTaches(data);
  };

  useEffect(() => {
    if (screen === "tasks") {
      lireTaches();
    }
  }, [screen]);

  // Rendu des écrans
  if (screen === "login") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>🔑 Connexion</Text>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />
        <TextInput
          placeholder="Mot de passe"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />
        <Button title="Se connecter" onPress={login} />
        <Button title="Aller vers inscription" onPress={() => setScreen("register")} />
        <StatusBar style="auto" />
      </View>
    );
  }

  if (screen === "register") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>📝 Inscription</Text>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />
        <TextInput
          placeholder="Mot de passe"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />
        <Button title="Créer un compte" onPress={register} />
        <Button title="Retour vers login" onPress={() => setScreen("login")} />
      </View>
    );
  }

  if (screen === "tasks") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>📒 Liste des tâches</Text>

        <TextInput
          placeholder="Nouvelle tâche..."
          value={nouvelleTache}
          onChangeText={setNouvelleTache}
          style={styles.input}
        />
        <Button title="Ajouter" onPress={ajouterTache} />

        <FlatList
          data={taches}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.taskRow}>
              <Text style={styles.task}>{item.titre}</Text>
              <TouchableOpacity onPress={() => supprimerTache(item.id)}>
                <Text style={styles.delete}>❌</Text>
              </TouchableOpacity>
            </View>
          )}
        />

        <Button title="Déconnexion" onPress={logout} />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 20,
    marginTop: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginVertical: 5,
    borderRadius: 5,
  },
  taskRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#e6f0ff',
    padding: 8,
    marginVertical: 5,
    borderRadius: 5,
  },
  task: {
    fontSize: 18,
  },
  delete: {
    fontSize: 20,
    color: 'red',
  },
});
