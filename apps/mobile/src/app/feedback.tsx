import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { z } from 'zod';

import { AppText } from '@/components/app-text';
import { GlassCard } from '@/components/glass-card';
import { Screen } from '@/components/screen';
import { fonts, radius, spacing, useTheme } from '@/lib/theme';
import { createFeedback, type CreateFeedbackInput } from '@/services/feedback.service';
import type { FeedbackReportType } from '@/types/database';

const reportTypes: { value: FeedbackReportType; label: string }[] = [
  { value: 'wrong_schedule', label: 'Sefer saati yanlış' },
  { value: 'wrong_phone', label: 'Telefon yanlış' },
  { value: 'wrong_route', label: 'Güzergâh yanlış' },
  { value: 'new_taxi_stand', label: 'Yeni taksi durağı' },
  { value: 'new_route', label: 'Yeni güzergâh' },
  { value: 'other', label: 'Diğer' },
];

const schema = z.object({
  report_type: z.enum(['wrong_schedule', 'wrong_phone', 'wrong_route', 'new_taxi_stand', 'new_route', 'other']),
  message: z.string().min(5, 'Lütfen en az birkaç kelime yaz.'),
  contact_info: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function FeedbackScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams<{ entityType?: string; entityId?: string }>();
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { control, handleSubmit, watch, setValue, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { report_type: 'other', message: '', contact_info: '' },
  });

  const selectedType = watch('report_type');

  const onSubmit = async (values: FormValues) => {
    setSubmitError(null);
    try {
      const payload: CreateFeedbackInput = {
        report_type: values.report_type,
        message: values.message,
        contact_info: values.contact_info || undefined,
      };
      if (params.entityType && params.entityId) {
        payload.related_entity_type = params.entityType as CreateFeedbackInput['related_entity_type'];
        payload.related_entity_id = params.entityId;
      }
      await createFeedback(payload);
      setSubmitted(true);
    } catch {
      setSubmitError('Bildirim gönderilemedi. İnterneti kontrol edip tekrar dene.');
    }
  };

  if (submitted) {
    return (
      <Screen scroll={false} contentStyle={styles.thanks}>
        <View style={[styles.thanksIcon, { backgroundColor: colors.mintDim }]}>
          <Ionicons name="checkmark" size={40} color={colors.mint} />
        </View>
        <AppText variant="title" style={styles.center}>
          Teşekkürler!
        </AppText>
        <AppText color="sage" style={styles.center}>
          Bildirimin bize ulaştı. İncelenip güncellenecek.
        </AppText>
        <Pressable onPress={() => router.back()} style={[styles.primaryBtn, { backgroundColor: colors.mint }]}>
          <AppText variant="bodyStrong" color="onMint">
            Geri dön
          </AppText>
        </Pressable>
      </Screen>
    );
  }

  return (
    <Screen>
      <AppText variant="title" style={{ paddingTop: spacing.md }}>
        Bir hata mı fark ettin?
      </AppText>
      <AppText color="sage">Bilgiyi güncel tutmamıza yardım et.</AppText>

      <AppText variant="heading" style={styles.section}>
        Konu
      </AppText>
      <View style={styles.chips}>
        {reportTypes.map((type) => {
          const active = type.value === selectedType;
          return (
            <Pressable
              key={type.value}
              onPress={() => setValue('report_type', type.value)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={[
                styles.chip,
                { borderColor: colors.glassBorder, backgroundColor: active ? colors.mint : colors.glassBg },
              ]}>
              <AppText variant="caption" color={active ? 'onMint' : 'sage'}>
                {type.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <AppText variant="heading" style={styles.section}>
        Mesajın
      </AppText>
      <Controller
        control={control}
        name="message"
        render={({ field: { value, onChange } }) => (
          <GlassCard style={styles.inputCard}>
            <TextInput
              value={value}
              onChangeText={onChange}
              placeholder="Ne yanlış görünüyor? Doğrusu ne olmalı?"
              placeholderTextColor={colors.sage}
              multiline
              numberOfLines={4}
              style={[styles.input, styles.multiline, { color: colors.foam }]}
            />
          </GlassCard>
        )}
      />
      {formState.errors.message ? (
        <AppText variant="caption" color="coral">
          {formState.errors.message.message}
        </AppText>
      ) : null}

      <AppText variant="heading" style={styles.section}>
        İletişim (isteğe bağlı)
      </AppText>
      <Controller
        control={control}
        name="contact_info"
        render={({ field: { value, onChange } }) => (
          <GlassCard style={styles.inputCard}>
            <TextInput
              value={value}
              onChangeText={onChange}
              placeholder="E-posta veya telefon"
              placeholderTextColor={colors.sage}
              autoCapitalize="none"
              style={[styles.input, { color: colors.foam }]}
            />
          </GlassCard>
        )}
      />

      {submitError ? (
        <AppText variant="caption" color="coral">
          {submitError}
        </AppText>
      ) : null}

      <Pressable
        onPress={handleSubmit(onSubmit)}
        disabled={formState.isSubmitting}
        accessibilityRole="button"
        style={[styles.primaryBtn, { backgroundColor: colors.mint, opacity: formState.isSubmitting ? 0.6 : 1 }]}>
        <Ionicons name="send" size={18} color={colors.onMint} />
        <AppText variant="bodyStrong" color="onMint">
          Bildir
        </AppText>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: spacing.lg,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    minHeight: 44,
    justifyContent: 'center',
  },
  inputCard: {
    paddingVertical: spacing.sm,
  },
  input: {
    fontFamily: fonts.body,
    fontSize: 16,
    paddingVertical: spacing.sm,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 56,
    borderRadius: radius.pill,
    marginTop: spacing.xl,
  },
  thanks: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    flexGrow: 1,
  },
  thanksIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    textAlign: 'center',
  },
});
