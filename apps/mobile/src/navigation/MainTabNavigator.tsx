import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import BottomTabBar from "../components/navigation/BottomTabBar";
import AlertDetailsScreen, {
  AlertData,
} from "../screens/alerts/AlertDetailsScreen";
import AlertsScreen, { INITIAL_ALERTS } from "../screens/alerts/AlertsScreen";
import HomeScreen from "../screens/home/HomeScreen";
import NotificationsScreen from "../screens/notifications/NotificationsScreen";
import AboutScreen from "../screens/profile/AboutScreen";
import AccessibilitySettingsScreen from "../screens/profile/AccessibilitySettingsScreen";
import HelpSupportScreen from "../screens/profile/HelpSupportScreen";
import NotificationSettingsScreen from "../screens/profile/NotificationSettingsScreen";
import PrivacySettingsScreen from "../screens/profile/PrivacySettingsScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";
import ReportSuccessScreen from "../screens/reporting/ReportSuccessScreen";
import type { SubmittedReportData } from "../screens/reporting/UploadReportScreen";
import UploadReportScreen from "../screens/reporting/UploadReportScreen";
import MyReportsScreen, {
  INITIAL_REPORTS,
  ReportItemData,
} from "../screens/reports/MyReportsScreen";
import ReportDetailsScreen from "../screens/reports/ReportDetailsScreen";
import DeviceSettingsScreen from "../screens/safeband/DeviceSettingsScreen";
import EmergencyContactsScreen from "../screens/safeband/EmergencyContactsScreen";
import PairSafeBandScreen from "../screens/safeband/PairSafeBandScreen";
import SafeBandOverviewScreen from "../screens/safeband/SafeBandOverviewScreen";
import SOSSettingsScreen from "../screens/safeband/SOSSettingsScreen";
import { MainTab } from "./types";

type ReportsView = "list" | "details" | "upload" | "success";
type ProfileSettingsView =
  | "safebandOverview"
  | "pairSafeBand"
  | "deviceSettings"
  | "sosSettings"
  | "emergencyContacts"
  | "notifications"
  | "privacy"
  | "accessibility"
  | "help"
  | "about";

export interface MainTabNavigatorProps {
  onLogout?: () => void;
}

export const MainTabNavigator: React.FC<MainTabNavigatorProps> = ({
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<MainTab>("home");
  const [profileSettingsView, setProfileSettingsView] =
    useState<ProfileSettingsView | null>(null);
  const [reportsView, setReportsView] = useState<ReportsView>("list");
  const [selectedReport, setSelectedReport] = useState<ReportItemData | null>(
    null,
  );
  const [selectedAlert, setSelectedAlert] = useState<AlertData | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [submittedReport, setSubmittedReport] =
    useState<SubmittedReportData | null>(null);
  const [uploadInitialCategory, setUploadInitialCategory] = useState<
    string | undefined
  >(undefined);

  const handleTabPress = (tab: MainTab) => {
    setShowNotifications(false);
    if (tab !== activeTab) {
      setReportsView("list");
      setSelectedReport(null);
      setSelectedAlert(null);
      setProfileSettingsView(null);
    }
    setActiveTab(tab);
  };

  const handleSelectReport = (report: ReportItemData) => {
    setSelectedReport(report);
    setReportsView("details");
  };

  const handleBackFromDetails = () => {
    setSelectedReport(null);
    setReportsView("list");
  };

  const handleAlertPress = (alertId: string) => {
    const alert = INITIAL_ALERTS.find((a) => a.id === alertId);
    if (alert) {
      setSelectedAlert(alert);
      setActiveTab("alerts");
    } else {
      setActiveTab("alerts");
    }
  };

  /** Navigate to upload, optionally with a pre-selected category */
  const handleUploadReport = (category?: string) => {
    setUploadInitialCategory(category);
    setActiveTab("reports");
    setReportsView("upload");
  };

  const handleBackFromUpload = () => {
    setUploadInitialCategory(undefined);
    setReportsView("list");
  };

  const handleSubmitSuccess = (report: SubmittedReportData) => {
    setUploadInitialCategory(undefined);
    setSubmittedReport(report);
    setReportsView("success");
  };

  const handleSuccessDone = () => {
    setSubmittedReport(null);
    setReportsView("list");
  };

  /** Open report details from home screen by ID */
  const handleHomeReportPress = (reportId: string) => {
    const report = INITIAL_REPORTS.find((r) => r.id === reportId);
    if (report) {
      setSelectedReport(report);
      setActiveTab("reports");
      setReportsView("details");
    } else {
      handleTabPress("reports");
    }
  };

  const renderReportsTab = () => {
    if (reportsView === "details" && selectedReport) {
      return (
        <ReportDetailsScreen
          report={selectedReport}
          onBack={handleBackFromDetails}
          onAddEvidence={() => setReportsView("upload")}
        />
      );
    }
    if (reportsView === "upload") {
      return (
        <UploadReportScreen
          initialCategory={uploadInitialCategory}
          onBack={handleBackFromUpload}
          onSubmitSuccess={handleSubmitSuccess}
        />
      );
    }
    if (reportsView === "success" && submittedReport) {
      return (
        <ReportSuccessScreen
          referenceNumber={submittedReport.trackingId}
          category={submittedReport.category}
          onDone={handleSuccessDone}
        />
      );
    }
    return (
      <MyReportsScreen
        onSelectReport={handleSelectReport}
        onUploadReport={() => handleUploadReport()}
      />
    );
  };

  const renderProfileTab = () => {
    const onBack = () => setProfileSettingsView(null);
    switch (profileSettingsView) {
      case "safebandOverview":
        return (
          <SafeBandOverviewScreen
            onBack={onBack}
            onNavigateToPair={() => setProfileSettingsView("pairSafeBand")}
            onNavigateToDeviceSettings={() =>
              setProfileSettingsView("deviceSettings")
            }
            onNavigateToSOSSettings={() =>
              setProfileSettingsView("sosSettings")
            }
            onNavigateToEmergencyContacts={() =>
              setProfileSettingsView("emergencyContacts")
            }
          />
        );
      case "pairSafeBand":
        return (
          <PairSafeBandScreen
            onBack={onBack}
            onPairSuccess={() => setProfileSettingsView("safebandOverview")}
          />
        );
      case "deviceSettings":
        return (
          <DeviceSettingsScreen
            onBack={onBack}
            onUnpair={() => setProfileSettingsView("safebandOverview")}
          />
        );
      case "sosSettings":
        return (
          <SOSSettingsScreen
            onBack={onBack}
            onNavigateToContacts={() =>
              setProfileSettingsView("emergencyContacts")
            }
          />
        );
      case "emergencyContacts":
        return <EmergencyContactsScreen onBack={onBack} />;
      case "notifications":
        return <NotificationSettingsScreen onBack={onBack} />;
      case "privacy":
        return <PrivacySettingsScreen onBack={onBack} />;
      case "accessibility":
        return <AccessibilitySettingsScreen onBack={onBack} />;
      case "help":
        return <HelpSupportScreen onBack={onBack} />;
      case "about":
        return <AboutScreen onBack={onBack} />;
      default:
        return (
          <ProfileScreen
            onNavigateToSafeBandOverview={() =>
              setProfileSettingsView("safebandOverview")
            }
            onNavigateToPairSafeBand={() =>
              setProfileSettingsView("pairSafeBand")
            }
            onNavigateToDeviceSettings={() =>
              setProfileSettingsView("deviceSettings")
            }
            onNavigateToSOSSettings={() =>
              setProfileSettingsView("sosSettings")
            }
            onNavigateToEmergencyContacts={() =>
              setProfileSettingsView("emergencyContacts")
            }
            onNavigateToNotifications={() =>
              setProfileSettingsView("notifications")
            }
            onNavigateToPrivacySettings={() =>
              setProfileSettingsView("privacy")
            }
            onNavigateToAccessibilitySettings={() =>
              setProfileSettingsView("accessibility")
            }
            onNavigateToHelpSupport={() => setProfileSettingsView("help")}
            onNavigateToAbout={() => setProfileSettingsView("about")}
            onLogout={onLogout}
          />
        );
    }
  };

  return (
    <View style={styles.container}>
      {/* KeyboardAvoidingView wraps only the screen content so the tab bar
          stays fixed at the bottom even when the keyboard opens */}
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={0}
      >
        {showNotifications ? (
          <NotificationsScreen
            onBack={() => setShowNotifications(false)}
            onSelectAlert={(alertId) => {
              setShowNotifications(false);
              handleAlertPress(alertId);
            }}
            onSelectReport={(reportId) => {
              setShowNotifications(false);
              handleHomeReportPress(reportId);
            }}
          />
        ) : (
          <>
            {activeTab === "home" && (
              <HomeScreen
                onEmergencyPress={() => handleUploadReport()}
                onNotificationsPress={() => setShowNotifications(true)}
                onProfilePress={() => handleTabPress("user")}
                onViewAllAlerts={() => {
                  setSelectedAlert(null);
                  handleTabPress("alerts");
                }}
                onViewAllReports={() => handleTabPress("reports")}
                onAlertPress={handleAlertPress}
                onReportPress={handleHomeReportPress}
                onUploadReport={handleUploadReport}
              />
            )}
            {activeTab === "reports" && renderReportsTab()}
            {activeTab === "alerts" &&
              (selectedAlert ? (
                <AlertDetailsScreen
                  alert={selectedAlert}
                  onBack={() => setSelectedAlert(null)}
                />
              ) : (
                <AlertsScreen onSelectAlert={setSelectedAlert} />
              ))}
            {activeTab === "user" && renderProfileTab()}
          </>
        )}
      </KeyboardAvoidingView>
      <BottomTabBar activeTab={activeTab} onTabPress={handleTabPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
  },
  screen: {
    flex: 1,
  },
});

export default MainTabNavigator;
