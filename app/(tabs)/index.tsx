import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { home } from '@/constants/copy';
import { useColorScheme } from '@/components/useColorScheme';

export default function HomeScreen() {
  const scheme = useColorScheme() ?? 'light';
  const muted = scheme === 'dark' ? '#9ca3af' : '#6b7280';

  return (
    <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.hero} lightColor="transparent" darkColor="transparent">
        <Text style={styles.headline}>{home.headline}</Text>
        <Text style={[styles.sub, { color: muted }]}>{home.sub}</Text>
      </View>

      <View style={styles.card} lightColor="#f0fdfa" darkColor="#134e4a">
        {home.bullets.map((line) => (
          <Text key={line} style={[styles.bullet, { color: scheme === 'dark' ? '#ecfdf5' : '#115e59' }]}>
            • {line}
          </Text>
        ))}
      </View>

      <Link href="/calculator" asChild>
        <Pressable
          style={({ pressed }) => [
            styles.primaryBtn,
            { opacity: pressed ? 0.9 : 1, backgroundColor: Colors[scheme].tint },
          ]}>
          <Text lightColor="#fff" darkColor="#fff" style={styles.primaryBtnText}>
            {home.ctaCalculator}
          </Text>
        </Pressable>
      </Link>

      <Link href="/modal" asChild>
        <Pressable style={({ pressed }) => [styles.secondaryBtn, pressed && { opacity: 0.75 }]}>
          <Text style={[styles.secondaryBtnText, { color: Colors[scheme].tint }]}>
            {home.ctaDisclaimer}
          </Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
  hero: {
    gap: 10,
    marginBottom: 4,
  },
  headline: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  sub: {
    fontSize: 16,
    lineHeight: 24,
  },
  card: {
    borderRadius: 14,
    padding: 16,
    gap: 10,
  },
  bullet: {
    fontSize: 15,
    lineHeight: 22,
  },
  primaryBtn: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  secondaryBtn: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryBtnText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
