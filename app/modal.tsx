import { Platform, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { Text, View } from '@/components/Themed';
import { disclaimer } from '@/constants/copy';

export default function ModalScreen() {
  return (
    <>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.inner} lightColor="transparent" darkColor="transparent">
          {disclaimer.paragraphs.map((p, i) => (
            <Text key={i} style={styles.para}>
              {p}
            </Text>
          ))}
        </View>
      </ScrollView>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  inner: {
    gap: 16,
  },
  para: {
    fontSize: 15,
    lineHeight: 24,
  },
});
