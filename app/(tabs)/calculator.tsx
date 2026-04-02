import { ScrollView, StyleSheet } from 'react-native';

import CostCalculator from '@/components/CostCalculator';

export default function CalculatorScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      <CostCalculator />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 48,
  },
});
