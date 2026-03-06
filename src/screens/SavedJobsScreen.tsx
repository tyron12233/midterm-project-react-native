import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useSavedJobs } from "../context/SavedJobsContext";
import { Job } from "../types/job";
import { theme } from "../styles/theme";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const SavedJobsScreen: React.FC = () => {
  const { savedJobs, removeJob } = useSavedJobs();
  const navigation = useNavigation<NavigationProp>();

  const handleApply = (job: Job) => {
    navigation.navigate("ApplicationForm", { job, from: "SavedJobs" });
  };

  const FadeInItem = ({
    index,
    children,
  }: {
    index: number;
    children: React.ReactNode;
  }) => {
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(20)).current;

    useEffect(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 400,
          delay: index * 80,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 400,
          delay: index * 80,
          useNativeDriver: true,
        }),
      ]).start();
    }, []);

    return (
      <Animated.View style={{ opacity, transform: [{ translateY }] }}>
        {children}
      </Animated.View>
    );
  };

  const renderItem = ({ item, index }: { item: Job; index: number }) => (
    <FadeInItem index={index}>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.titleContainer}>
            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.company}>{item.companyName}</Text>
          </View>
        </View>

        <View style={styles.detailRow}>
          <Ionicons
            name="location-outline"
            size={16}
            color={theme.colors.textSecondary}
          />
          <Text style={styles.detailText}>{item.location || "Remote"}</Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons
            name="cash-outline"
            size={16}
            color={theme.colors.textSecondary}
          />
          <Text style={styles.detailText}>
            {item.salary || "Salary not disclosed"}
          </Text>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => removeJob(item.id)}
          >
            <Text style={styles.removeText}>Remove</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.applyButton}
            onPress={() => handleApply(item)}
          >
            <Text style={styles.applyText}>Apply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </FadeInItem>
  );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.heroContainer}>
        <Text style={styles.heroTitle}>Saved Jobs</Text>
      </View>

      <View style={styles.content}>
        {savedJobs.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="bookmark-outline"
              size={48}
              color={theme.colors.textSecondary}
            />
            <Text style={styles.emptyTitle}>No saved jobs yet</Text>
            <Text style={styles.emptySubtitle}>
              Jobs you save will appear here
            </Text>
          </View>
        ) : (
          <FlatList
            data={savedJobs}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Your Collection</Text>
                <Text style={styles.resultCount}>{savedJobs.length}</Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  heroContainer: {
    paddingHorizontal: theme.spacing.m,
    paddingTop: theme.spacing.m,
    paddingBottom: theme.spacing.s,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: "800",
    color: "#000",
    letterSpacing: -0.8,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.m,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.m,
    marginTop: theme.spacing.s,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.text,
    marginRight: 8,
  },
  resultCount: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: "500",
  },
  listContent: {
    paddingBottom: theme.spacing.xl,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F2F2F7",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: theme.spacing.s,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.text,
    marginBottom: 4,
  },
  company: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: "500",
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.xs,
  },
  detailText: {
    marginLeft: theme.spacing.xs,
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  actionRow: {
    marginTop: theme.spacing.m,
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  removeButton: {
    paddingVertical: theme.spacing.s,
    paddingHorizontal: theme.spacing.l,
    borderRadius: theme.borderRadius.l,
    backgroundColor: "#F2F2F7",
  },
  removeText: {
    color: theme.colors.danger,
    fontWeight: "600",
    fontSize: 14,
  },
  applyButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.s,
    paddingHorizontal: theme.spacing.l,
    borderRadius: theme.borderRadius.l,
  },
  applyText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.text,
    marginTop: theme.spacing.m,
  },
  emptySubtitle: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
});

export default SavedJobsScreen;
