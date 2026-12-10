import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { HORIZON } from './ScreenStates';

interface State {
  error: Error | null;
}

/**
 * Filet de sécurité : toute exception de rendu affiche un écran d'erreur lisible
 * (au lieu d'un écran blanc / fermeture silencieuse en build release).
 */
export class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  override state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  override componentDidCatch(error: Error, info: { componentStack?: string | null }) {
    console.error('[BOOT] Render error:', error.message, info.componentStack ?? '');
  }

  override render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <View style={{ flex: 1, backgroundColor: '#FFFFFF', padding: 24, justifyContent: 'center' }}>
        <ScrollView contentContainerStyle={{ gap: 12 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: HORIZON.danger }}>
            Erreur au démarrage de l'application
          </Text>
          <Text selectable style={{ color: HORIZON.ink }}>
            {error.message}
          </Text>
          <TouchableOpacity
            onPress={() => this.setState({ error: null })}
            accessibilityRole="button"
            style={{ backgroundColor: HORIZON.primary, padding: 12, borderRadius: 8 }}
          >
            <Text style={{ color: '#FFFFFF', textAlign: 'center', fontWeight: '600' }}>Réessayer</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }
}
