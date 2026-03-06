import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Job } from "../types/job";
import { useNavigation } from "../context/NavigationContext";
import { theme } from "../styles/theme";

interface ApplicationFormScreenProps {
  job: Job;
  from?: "JobFinder" | "SavedJobs";
  onClose: () => void;
}

const ApplicationFormScreen: React.FC<ApplicationFormScreenProps> = ({
  job,
  from,
  onClose,
}) => {
  const { setCurrentTab } = useNavigation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [reason, setReason] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!contactNumber.trim()) {
      newErrors.contactNumber = "Contact number is required";
    } else if (!/^[\d\s\-+()]{7,}$/.test(contactNumber.trim())) {
      newErrors.contactNumber = "Enter a valid phone number";
    }

    if (!reason.trim()) {
      newErrors.reason = "This field is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setShowSuccess(true);
  };

  const handleDismissSuccess = () => {
    setName("");
    setEmail("");
    setContactNumber("");
    setReason("");
    setErrors({});
    setShowSuccess(false);

    if (from === "SavedJobs") {
      setCurrentTab("JobFinder");
    }
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  const updateField = (
    field: string,
    setter: (v: string) => void,
    value: string,
  ) => {
    setter(value);
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={theme.colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Apply</Text>
          <View style={styles.closeButton} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Job Info */}
          <View style={styles.jobInfo}>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <Text style={styles.jobCompany}>{job.companyName}</Text>
          </View>

          {/* Form */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={[styles.input, errors.name && styles.inputError]}
              value={name}
              onChangeText={(v) => updateField("name", setName, v)}
              placeholder="Your full name"
              placeholderTextColor={theme.colors.textSecondary}
              autoCapitalize="words"
            />
            {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              value={email}
              onChangeText={(v) => updateField("email", setEmail, v)}
              placeholder="your@email.com"
              placeholderTextColor={theme.colors.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Contact Number</Text>
            <TextInput
              style={[styles.input, errors.contactNumber && styles.inputError]}
              value={contactNumber}
              onChangeText={(v) => updateField("contactNumber", setContactNumber, v)}
              placeholder="Your contact number"
              placeholderTextColor={theme.colors.textSecondary}
              keyboardType="phone-pad"
            />
            {errors.contactNumber && (
              <Text style={styles.errorText}>{errors.contactNumber}</Text>
            )}
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Why should we hire you?</Text>
            <TextInput
              style={[styles.input, styles.textArea, errors.reason && styles.inputError]}
              value={reason}
              onChangeText={(v) => updateField("reason", setReason, v)}
              placeholder="Tell us why you're a great fit..."
              placeholderTextColor={theme.colors.textSecondary}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
            {errors.reason && (
              <Text style={styles.errorText}>{errors.reason}</Text>
            )}
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitText}>Submit Application</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Success Modal */}
      <Modal visible={showSuccess} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.successIcon}>
              <Ionicons
                name="checkmark-circle"
                size={56}
                color={theme.colors.success}
              />
            </View>
            <Text style={styles.successTitle}>Application Submitted!</Text>
            <Text style={styles.successMessage}>
              Your application for {job.title} at {job.companyName} has been
              submitted successfully.
            </Text>
            <TouchableOpacity
              style={styles.okayButton}
              onPress={handleDismissSuccess}
            >
              <Text style={styles.okayText}>Okay</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.s,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5E5EA",
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: theme.colors.text,
  },
  scrollContent: {
    padding: theme.spacing.m,
    paddingBottom: theme.spacing.xl * 2,
  },
  jobInfo: {
    marginBottom: theme.spacing.l,
    paddingBottom: theme.spacing.m,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5E5EA",
  },
  jobTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: 4,
  },
  jobCompany: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    fontWeight: "500",
  },
  formGroup: {
    marginBottom: theme.spacing.m,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.text,
    marginBottom: theme.spacing.xs + 2,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: theme.spacing.m,
    paddingVertical: 14,
    fontSize: 16,
    color: theme.colors.text,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  inputError: {
    borderColor: theme.colors.danger,
  },
  errorText: {
    color: theme.colors.danger,
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  textArea: {
    minHeight: 120,
    paddingTop: 14,
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: theme.spacing.m,
  },
  submitText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: theme.spacing.l,
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: theme.spacing.l,
    alignItems: "center",
    width: "100%",
    maxWidth: 340,
  },
  successIcon: {
    marginBottom: theme.spacing.m,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: theme.spacing.s,
  },
  successMessage: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: theme.spacing.l,
  },
  okayButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: theme.spacing.xl * 2,
    alignItems: "center",
  },
  okayText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
});

export default ApplicationFormScreen;
