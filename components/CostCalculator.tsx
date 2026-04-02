import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
} from 'react-native';

import { Text, View } from '@/components/Themed';
import { calculator as copy } from '@/constants/copy';
import Colors from '@/constants/Colors';
import { computeTrip, parseUsd, SAMPLE_INPUTS, type TripInputs } from '@/lib/calc';
import { useColorScheme } from '@/components/useColorScheme';

function Field({
  label,
  value,
  onChangeText,
  placeholder,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder: string;
}) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={scheme === 'dark' ? '#888' : '#999'}
        keyboardType="decimal-pad"
        style={[
          styles.input,
          { color: c.text, borderColor: scheme === 'dark' ? '#444' : '#ddd' },
        ]}
      />
    </View>
  );
}

export default function CostCalculator() {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];

  const [homeCost, setHomeCost] = useState(SAMPLE_INPUTS.homeCost);
  const [destCost, setDestCost] = useState(SAMPLE_INPUTS.destCost);
  const [airfare, setAirfare] = useState(SAMPLE_INPUTS.airfare);
  const [hotelNights, setHotelNights] = useState(SAMPLE_INPUTS.hotelNights);
  const [hotelPerNight, setHotelPerNight] = useState(SAMPLE_INPUTS.hotelPerNight);
  const [misc, setMisc] = useState(SAMPLE_INPUTS.misc);

  const result = useMemo(() => {
    const inputs: TripInputs = {
      homeCost: parseUsd(homeCost),
      destCost: parseUsd(destCost),
      airfare: parseUsd(airfare),
      hotelNights: parseUsd(hotelNights),
      hotelPerNight: parseUsd(hotelPerNight),
      misc: parseUsd(misc),
    };
    return computeTrip(inputs);
  }, [homeCost, destCost, airfare, hotelNights, hotelPerNight, misc]);

  const savingsPositive = result.savingsVsHome >= 0;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.wrap}>
      <Text style={[styles.intro, { color: c.text }]}>{copy.intro}</Text>

      <Field
        label={copy.labels.homeCost}
        value={homeCost}
        onChangeText={setHomeCost}
        placeholder={copy.placeholders.homeCost}
      />
      <Field
        label={copy.labels.destCost}
        value={destCost}
        onChangeText={setDestCost}
        placeholder={copy.placeholders.destCost}
      />
      <Field
        label={copy.labels.airfare}
        value={airfare}
        onChangeText={setAirfare}
        placeholder={copy.placeholders.airfare}
      />
      <Field
        label={copy.labels.hotelNights}
        value={hotelNights}
        onChangeText={setHotelNights}
        placeholder={copy.placeholders.hotelNights}
      />
      <Field
        label={copy.labels.hotelPerNight}
        value={hotelPerNight}
        onChangeText={setHotelPerNight}
        placeholder={copy.placeholders.hotelPerNight}
      />
      <Field
        label={copy.labels.misc}
        value={misc}
        onChangeText={setMisc}
        placeholder={copy.placeholders.misc}
      />

      <View
        style={[styles.card, { borderColor: scheme === 'dark' ? '#333' : '#e5e7eb' }]}
        lightColor="#f8fafc"
        darkColor="#111827">
        <Text style={styles.cardTitle}>{copy.results.title}</Text>
        <Text style={styles.line}>
          {copy.results.totalTrip}:{' '}
          <Text style={styles.emph}>
            ${result.totalTrip.toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </Text>
        </Text>
        <Text style={[styles.savings, { color: savingsPositive ? '#059669' : '#dc2626' }]}>
          {savingsPositive ? copy.results.positive : copy.results.negative}:{' '}
          <Text style={styles.emph}>
            ${Math.abs(result.savingsVsHome).toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </Text>
          {' '}({copy.results.savings})
        </Text>
        <Text style={styles.note}>{copy.results.note}</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.resetBtn, pressed && { opacity: 0.8 }]}
        onPress={() => {
          setHomeCost(SAMPLE_INPUTS.homeCost);
          setDestCost(SAMPLE_INPUTS.destCost);
          setAirfare(SAMPLE_INPUTS.airfare);
          setHotelNights(SAMPLE_INPUTS.hotelNights);
          setHotelPerNight(SAMPLE_INPUTS.hotelPerNight);
          setMisc(SAMPLE_INPUTS.misc);
        }}>
        <Text style={styles.resetText}>{copy.reset}</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 14, paddingBottom: 32 },
  intro: { fontSize: 15, lineHeight: 22, marginBottom: 4, opacity: 0.9 },
  field: { gap: 6 },
  label: { fontSize: 14, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 17,
  },
  card: {
    marginTop: 8,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  cardTitle: { fontSize: 17, fontWeight: '700' },
  line: { fontSize: 15 },
  savings: { fontSize: 15, fontWeight: '600' },
  emph: { fontWeight: '800' },
  note: { fontSize: 12, opacity: 0.75, marginTop: 4 },
  resetBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  resetText: { fontSize: 15, fontWeight: '600', color: '#0d9488' },
});
