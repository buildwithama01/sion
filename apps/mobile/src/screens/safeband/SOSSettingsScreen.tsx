import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import {
  ArrowLeft,
  ShieldAlert,
  Volume2,
  VolumeX,
  Mic,
  Radio,
  Timer,
  Users,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react-native';
import ScreenContainer from '../../components/common/ScreenContainer';
import { colors } from '../../constants/colors';
import { spacing, borderRadius } from '../../constants/spacing';
import { fontFamilies, urbanistFontFamily } from '../../constants/typography';

export interface SOSSettingsScreenProps {
  onBack?: () => void;
  onNavigateToContacts?: () => void;
}

export const SOSSettingsScreen: React.FC<SOSSettingsScreenProps> = ({
  onBack,
  onNavigateToContacts,
}) => {
  const [triggerMode, setTriggerMode] = useState<'triple' | 'longpress' | 'fivepress'>('triple');
  const [gracePeriod, setGracePeriod] = useState<number>(5);
  const [audibleSiren, setAudibleSiren] = useState(true);
  const [silentPanic, setSilentPanic] = useState(false);
  const [autoRecordAudio, setAutoRecordAudio] = useState(true);
  const [autoDispatchResponders, setAutoDispatchResponders] = useState(true);
  const [notifyContacts, setNotifyContacts] = useState(true);

  return (
    <ScreenContainer
      backgroundColor={colors.background}
      statusBarStyle="dark"
      scrollable
      edges={['top', 'left', 'right']}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={onBack}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={styles.backButton}
        >
          <ArrowLeft size={22} color={colors.primaryText} />
        </Pressable>

        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>SOS Settings</Text>
        </View>

        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>


        {/* Primary Trigger Method */}
        <Text style={styles.sectionTitle}>Physical Trigger Method</Text>
        <View style={styles.cardGroup}>
          {[
            {
              key: 'triple',
              title: 'Triple-Press Side Button',
              desc: 'Press the SOS button 3 times in quick succession (Recommended)',
            },
            {
              key: 'longpress',
              title: 'Long-Press for 3 Seconds',
              desc: 'Press and hold down the side button continuously',
            },
            {
              key: 'fivepress',
              title: 'Five-Press Rapid Distress',
              desc: 'Fast five-click sequence for extreme panic protection',
            },
          ].map((mode, index, arr) => {
            const isSelected = triggerMode === mode.key;
            const isLast = index === arr.length - 1;

            return (
              <Pressable
                key={mode.key}
                accessibilityRole="button"
                onPress={() => setTriggerMode(mode.key as any)}
                style={({ pressed }) => [
                  styles.triggerOptionRow,
                  !isLast && styles.rowBorder,
                  pressed && styles.rowPressed,
                ]}
              >
                <View
                  style={[
                    styles.radioCircle,
                    isSelected && styles.radioCircleSelected,
                  ]}
                >
                  {isSelected && <View style={styles.radioInnerDot} />}
                </View>

                <View style={styles.triggerTextGroup}>
                  <Text style={styles.triggerTitle}>{mode.title}</Text>
                  <Text style={styles.triggerDesc}>{mode.desc}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Grace Period Countdown */}
        <Text style={styles.sectionTitle}>Cancellation Grace Period</Text>
        <View style={styles.cardGroup}>
          <View style={styles.paddedHeader}>
            <Timer size={18} color="#E83F5D" />
            <Text style={styles.paddedHeaderText}>Countdown Window to Abort</Text>
          </View>
          <Text style={styles.paddedHeaderDesc}>
            SafeBand vibrates intensely during this window so you can cancel false alarms before dispatches fire.
          </Text>

          <View style={styles.timerPillsRow}>
            {[
              { sec: 5, label: '5 Seconds' },
              { sec: 10, label: '10 Seconds' },
              { sec: 15, label: '15 Seconds' },
            ].map((timer) => {
              const isActive = gracePeriod === timer.sec;
              return (
                <Pressable
                  key={timer.sec}
                  accessibilityRole="button"
                  onPress={() => setGracePeriod(timer.sec)}
                  style={[
                    styles.timerPill,
                    isActive && styles.timerPillActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.timerPillText,
                      isActive && styles.timerPillTextActive,
                    ]}
                  >
                    {timer.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Emergency Response Actions */}
        <Text style={styles.sectionTitle}>Wearable Emergency Protocols</Text>
        <View style={styles.cardGroup}>
          {/* Siren */}
          <View style={styles.switchRow}>
            <View style={styles.switchIcon}>
              <Volume2 size={20} color="#E83F5D" />
            </View>
            <View style={styles.switchTextGroup}>
              <Text style={styles.switchLabel}>Audible 105dB Siren on Band</Text>
              <Text style={styles.switchDesc}>Sounds piercing acoustic alarm from band speaker</Text>
            </View>
            <Switch
              value={audibleSiren}
              onValueChange={setAudibleSiren}
              trackColor={{ false: '#E2E8F0', true: colors.primaryViolet }}
              thumbColor={audibleSiren ? colors.surface : '#94A3B8'}
            />
          </View>

          <View style={styles.specDivider} />

          {/* Silent Panic Mode */}
          <View style={styles.switchRow}>
            <View style={styles.switchIcon}>
              <VolumeX size={20} color="#E83F5D" />
            </View>
            <View style={styles.switchTextGroup}>
              <Text style={styles.switchLabel}>Silent SOS (Discreet Panic)</Text>
              <Text style={styles.switchDesc}>Mutes band display & siren; quietly transmits GPS to responders</Text>
            </View>
            <Switch
              value={silentPanic}
              onValueChange={setSilentPanic}
              trackColor={{ false: '#E2E8F0', true: colors.primaryViolet }}
              thumbColor={silentPanic ? colors.surface : '#94A3B8'}
            />
          </View>

          <View style={styles.specDivider} />

          {/* Auto-Record Audio */}
          <View style={styles.switchRow}>
            <View style={styles.switchIcon}>
              <Mic size={20} color="#E83F5D" />
            </View>
            <View style={styles.switchTextGroup}>
              <Text style={styles.switchLabel}>Auto-Record 30s Ambient Audio</Text>
              <Text style={styles.switchDesc}>Captures incident audio as evidence for emergency dispatch</Text>
            </View>
            <Switch
              value={autoRecordAudio}
              onValueChange={setAutoRecordAudio}
              trackColor={{ false: '#E2E8F0', true: colors.primaryViolet }}
              thumbColor={autoRecordAudio ? colors.surface : '#94A3B8'}
            />
          </View>

          <View style={styles.specDivider} />

          {/* Police / Ambulance Dispatch */}
          <View style={styles.switchRow}>
            <View style={styles.switchIcon}>
              <Radio size={20} color="#E83F5D" />
            </View>
            <View style={styles.switchTextGroup}>
              <Text style={styles.switchLabel}>SION Command Dispatch</Text>
              <Text style={styles.switchDesc}>Alerts nearest public safety emergency patrol unit</Text>
            </View>
            <Switch
              value={autoDispatchResponders}
              onValueChange={setAutoDispatchResponders}
              trackColor={{ false: '#E2E8F0', true: colors.primaryViolet }}
              thumbColor={autoDispatchResponders ? colors.surface : '#94A3B8'}
            />
          </View>

          <View style={styles.specDivider} />

          {/* Notify Contacts */}
          <View style={styles.switchRow}>
            <View style={styles.switchIcon}>
              <Users size={20} color="#E83F5D" />
            </View>
            <View style={styles.switchTextGroup}>
              <Text style={styles.switchLabel}>Broadcast to Trusted Contacts</Text>
              <Text style={styles.switchDesc}>Sends immediate SMS with live GPS link to your circle</Text>
            </View>
            <Switch
              value={notifyContacts}
              onValueChange={setNotifyContacts}
              trackColor={{ false: '#E2E8F0', true: colors.primaryViolet }}
              thumbColor={notifyContacts ? colors.surface : '#94A3B8'}
            />
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing.xxl + 20,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleWrap: {
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 17,
    color: colors.primaryText,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
  },
  
  sectionTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.primaryText,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
    marginLeft: 4,
  },
  cardGroup: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  triggerOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    gap: 12,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#F1F5F9',
  },
  rowPressed: {
    backgroundColor: '#F8FAFC',
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleSelected: {
    borderColor: colors.coral,
  },
  radioInnerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.coral,
  },
  triggerTextGroup: {
    flex: 1,
  },
  triggerTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 15,
    color: colors.primaryText,
  },
  triggerDesc: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: colors.secondaryText,
    marginTop: 2,
  },

  /* Timer */
  paddedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  paddedHeaderText: {
    fontFamily: fontFamilies.bold,
    fontSize: 15,
    color: colors.primaryText,
  },
  paddedHeaderDesc: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    color: colors.secondaryText,
    paddingHorizontal: 16,
    marginTop: 4,
  },
  timerPillsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
  },
  timerPill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerPillActive: {
    backgroundColor: colors.coral,
    borderColor: colors.coral,
  },
  timerPillText: {
    fontFamily: urbanistFontFamily,
    fontWeight: '700',
    fontSize: 13,
    color: colors.secondaryText,
  },
  timerPillTextActive: {
    color: '#FFFFFF',
  },

  /* Switches */
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 16,
    gap: 12,
  },
  switchIcon: {
    width: 24,
    alignItems: 'center',
  },
  switchTextGroup: {
    flex: 1,
  },
  switchLabel: {
    fontFamily: fontFamilies.bold,
    fontSize: 14,
    color: colors.primaryText,
  },
  switchDesc: {
    fontFamily: urbanistFontFamily,
    fontSize: 12,
    color: colors.secondaryText,
    marginTop: 2,
  },
  specDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#F1F5F9',
  },
});

export default SOSSettingsScreen;
