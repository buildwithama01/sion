import {
  ArrowLeft,
  PhoneCall,
  Plus,
  ShieldAlert,
  Star,
  Trash2,
  User,
  X,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import AppButton from "../../components/common/AppButton";
import AppInput from "../../components/common/AppInput";
import ConfirmationDialog from "../../components/common/ConfirmationDialog";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../constants/colors";
import { borderRadius, spacing } from "../../constants/spacing";
import { fontFamilies, urbanistFontFamily } from "../../constants/typography";

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
  isPrimary: boolean;
}

export interface EmergencyContactsScreenProps {
  onBack?: () => void;
}

const INITIAL_CONTACTS: EmergencyContact[] = [
  {
    id: "c-1",
    name: "Sarah McAnthony",
    phone: "+234 802 123 4567",
    relationship: "Family (Spouse)",
    isPrimary: true,
  },
  {
    id: "c-2",
    name: "Dr. Tunde Adeleke",
    phone: "+234 813 987 6543",
    relationship: "Physician / Medical",
    isPrimary: false,
  },
  {
    id: "c-3",
    name: "Jude Okonjo",
    phone: "+234 805 555 1212",
    relationship: "Neighbor / Emergency Lead",
    isPrimary: false,
  },
];

export const EmergencyContactsScreen: React.FC<
  EmergencyContactsScreenProps
> = ({ onBack }) => {
  const [contacts, setContacts] =
    useState<EmergencyContact[]>(INITIAL_CONTACTS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [relationship, setRelationship] = useState("Family");
  const [setAsPrimary, setSetAsPrimary] = useState(false);
  const [dialog, setDialog] = useState<{
    title: string;
    message: string;
    confirmLabel: string;
    cancelLabel?: string;
    onConfirm: () => void;
  } | null>(null);

  const handleSetPrimary = (id: string) => {
    setContacts((prev) =>
      prev.map((c) => ({
        ...c,
        isPrimary: c.id === id,
      })),
    );
  };

  const handleDelete = (id: string, contactName: string) => {
    setDialog({
      title: "Remove Contact?",
      message: `Remove ${contactName} from your SafeBand emergency alert circle?`,
      confirmLabel: "Remove",
      cancelLabel: "Cancel",
      onConfirm: () => {
        setContacts((prev) => prev.filter((c) => c.id !== id));
        setDialog(null);
      },
    });
  };

  const handleCall = (phoneNumber: string) => {
    Linking.openURL(`tel:${phoneNumber}`).catch(() => {
      setDialog({
        title: "Unable to Dial",
        message: `Please dial ${phoneNumber} directly from your phone.`,
        confirmLabel: "OK",
        onConfirm: () => setDialog(null),
      });
    });
  };

  const handleSaveContact = () => {
    if (!name.trim() || !phone.trim()) {
      setDialog({
        title: "Required Fields",
        message: "Please enter both a contact name and phone number.",
        confirmLabel: "OK",
        onConfirm: () => setDialog(null),
      });
      return;
    }

    const newContact: EmergencyContact = {
      id: `c-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      relationship,
      isPrimary: setAsPrimary || contacts.length === 0,
    };

    if (newContact.isPrimary) {
      setContacts((prev) => [
        newContact,
        ...prev.map((c) => ({ ...c, isPrimary: false })),
      ]);
    } else {
      setContacts((prev) => [...prev, newContact]);
    }

    setName("");
    setPhone("");
    setRelationship("Family");
    setSetAsPrimary(false);
    setIsAddModalOpen(false);
  };

  return (
    <ScreenContainer
      backgroundColor={colors.background}
      statusBarStyle="dark"
      scrollable
      edges={["top", "left", "right"]}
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
          <Text style={styles.headerTitle}>Emergency Contacts</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add contact"
          onPress={() => setIsAddModalOpen(true)}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={styles.iconButton}
        >
          <Plus size={20} color={colors.primaryViolet} />
        </Pressable>
      </View>

      <View style={styles.content}>
        {/* Contacts Count & Add Button */}
        <View style={styles.listHeaderRow}>
          <Text style={styles.sectionTitle}>
            Trusted Circle ({contacts.length}/5)
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => setIsAddModalOpen(true)}
            style={styles.addInlineBtn}
          ></Pressable>
        </View>

        {/* Contacts List */}
        <View style={styles.contactList}>
          {contacts.map((contact) => (
            <View key={contact.id} style={styles.contactCard}>
              <View style={styles.cardTopRow}>
                {/* Avatar Icon */}
                <View
                  style={[
                    styles.contactAvatar,
                    contact.isPrimary && styles.contactAvatarPrimary,
                  ]}
                >
                  <User
                    size={22}
                    color={contact.isPrimary ? "#FFFFFF" : colors.primaryViolet}
                  />
                </View>

                {/* Name & Relationship */}
                <View style={styles.contactInfo}>
                  <View style={styles.nameRow}>
                    <Text style={styles.contactName}>{contact.name}</Text>
                    {contact.isPrimary && (
                      <View style={styles.primaryBadge}>
                        <Star size={11} color="#D97706" fill="#D97706" />
                        <Text style={styles.primaryBadgeText}>PRIMARY</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.contactRelation}>
                    {contact.relationship}
                  </Text>
                  <Text style={styles.contactPhone}>{contact.phone}</Text>
                </View>
              </View>

              {/* Actions Bottom Bar */}
              <View style={styles.cardActionsRow}>

                {!contact.isPrimary && (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => handleSetPrimary(contact.id)}
                    style={styles.actionBtn}
                  >
                    <Star size={15} color={colors.primaryViolet} />
                    <Text
                      style={[
                        styles.actionBtnText,
                        { color: colors.primaryViolet },
                      ]}
                    >
                      Set as Primary
                    </Text>
                  </Pressable>
                )}

                <Pressable
                  accessibilityRole="button"
                  onPress={() => handleDelete(contact.id, contact.name)}
                  style={styles.actionBtn}
                >
                  <Trash2 size={15} color={colors.coral} />
                  <Text style={[styles.actionBtnText, { color: colors.coral }]}>
                    Remove
                  </Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Add Contact Modal */}
      <Modal
        visible={isAddModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsAddModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Emergency Contact</Text>
              <Pressable
                onPress={() => setIsAddModalOpen(false)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                style={styles.modalCloseBtn}
              >
                <X size={18} color={colors.primaryText} />
              </Pressable>
            </View>

            <View style={styles.modalBody}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <AppInput
                placeholder="e.g. Sarah McAnthony"
                value={name}
                onChangeText={setName}
              />

              <Text style={styles.inputLabel}>Phone Number</Text>
              <AppInput
                placeholder="e.g. +234 802 123 4567"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />

              <Text style={styles.inputLabel}>Relationship</Text>
              <View style={styles.relPillsRow}>
                {["Family", "Partner", "Doctor", "Neighbor", "Friend"].map(
                  (rel) => {
                    const isSel = relationship === rel;
                    return (
                      <Pressable
                        key={rel}
                        accessibilityRole="button"
                        onPress={() => setRelationship(rel)}
                        style={[styles.relPill, isSel && styles.relPillActive]}
                      >
                        <Text
                          style={[
                            styles.relPillText,
                            isSel && styles.relPillTextActive,
                          ]}
                        >
                          {rel}
                        </Text>
                      </Pressable>
                    );
                  },
                )}
              </View>

              <View style={styles.primarySwitchRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.switchTitle}>Set as Primary Contact</Text>
                  <Text style={styles.switchDesc}>
                    First contact called upon SafeBand SOS trigger
                  </Text>
                </View>
                <Switch
                  value={setAsPrimary}
                  onValueChange={setSetAsPrimary}
                  trackColor={{ false: "#E2E8F0", true: colors.primaryViolet }}
                  thumbColor={setAsPrimary ? colors.surface : "#94A3B8"}
                />
              </View>

              <AppButton
                label="Save Emergency Contact"
                variant="primary"
                size="lg"
                onPress={handleSaveContact}
                style={styles.modalSaveBtn}
              />
            </View>
          </View>
        </View>
      </Modal>
      <ConfirmationDialog
        visible={dialog !== null}
        title={dialog?.title ?? ""}
        message={dialog?.message ?? ""}
        confirmLabel={dialog?.confirmLabel ?? "OK"}
        cancelLabel={dialog?.cancelLabel}
        onCancel={dialog?.cancelLabel ? () => setDialog(null) : undefined}
        onConfirm={() => dialog?.onConfirm()}
        icon={<ShieldAlert size={26} color={colors.primaryViolet} />}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing.xxl + 20,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitleWrap: {
    alignItems: "center",
  },
  headerTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 17,
    color: colors.primaryText,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
  },

  listHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 16,
    color: colors.primaryText,
  },
  addInlineBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  contactList: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  contactCard: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: colors.border,
    overflow: "hidden",
  },
  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
  },
  contactAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(81, 67, 154, 0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  contactAvatarPrimary: {
    backgroundColor: colors.primaryViolet,
  },
  contactInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  contactName: {
    fontFamily: fontFamilies.bold,
    fontSize: 16,
    color: colors.primaryText,
  },
  primaryBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: "rgba(217, 119, 6, 0.12)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  primaryBadgeText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "800",
    fontSize: 9,
    color: "#D97706",
    letterSpacing: 0.5,
  },
  contactRelation: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    color: colors.secondaryText,
    marginTop: 1,
  },
  contactPhone: {
    fontFamily: fontFamilies.bold,
    fontSize: 13,
    color: colors.primaryViolet,
    marginTop: 2,
  },
  cardActionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    backgroundColor: "#F8FAFC",
    paddingVertical: 10,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  actionBtnText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 12,
  },

  /* Modal */
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(10, 15, 25, 0.65)",
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
  },
  modalCard: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: spacing.lg,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  modalTitle: {
    fontFamily: fontFamilies.bold,
    fontSize: 18,
    color: colors.primaryText,
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  modalBody: {
    gap: 8,
  },
  inputLabel: {
    fontFamily: urbanistFontFamily,
    fontWeight: "700",
    fontSize: 13,
    color: colors.primaryText,
    marginTop: 4,
  },
  relPillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginVertical: 4,
  },
  relPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: "#F8FAFC",
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  relPillActive: {
    backgroundColor: colors.primaryViolet,
    borderColor: colors.primaryViolet,
  },
  relPillText: {
    fontFamily: urbanistFontFamily,
    fontWeight: "600",
    fontSize: 12,
    color: colors.secondaryText,
  },
  relPillTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  primarySwitchRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.sm,
    marginTop: spacing.xs,
  },
  switchTitle: {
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
  modalSaveBtn: {
    marginTop: spacing.md,
    borderRadius: 30,
    minHeight: 54,
  },
});

export default EmergencyContactsScreen;
