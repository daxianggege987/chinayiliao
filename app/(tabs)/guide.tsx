import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { guide } from '@/constants/copy';
import { useColorScheme } from '@/components/useColorScheme';

export default function GuideScreen() {
  const scheme = useColorScheme() ?? 'light';
  const muted = scheme === 'dark' ? '#9ca3af' : '#6b7280';

  return (
    <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      {guide.sections.map((section) => (
        <View key={section.heading} style={styles.block}>
          <Text style={styles.heading}>{section.heading}</Text>
          <Text style={[styles.body, { color: muted }]}>{section.body}</Text>
        </View>
      ))}

      <Link href="/modal" asChild>
        <Pressable
          style={({ pressed }) => [
            styles.linkBtn,
            { borderColor: Colors[scheme].tint, opacity: pressed ? 0.85 : 1 },
          ]}>
          <Text style={[styles.linkText, { color: Colors[scheme].tint }]}>
            {guide.linkDisclaimer}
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
    gap: 22,
  },
  block: {
    gap: 8,
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
  },
  body: {
    fontSize: 15,
    lineHeight: 24,
  },
  linkBtn: {
    marginTop: 8,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
  },
  linkText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
